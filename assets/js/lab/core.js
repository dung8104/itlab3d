'use strict';
/* Device Lab | MIT License | Educational use only. See DISCLAIMER.md */
/* Shared lab engine: step flow, drag & drop, clicks and hints.
   Each lab defines VIEWS, S, PARTS, PART_VIEW, PART_START, STEPS and a LAB object of hooks before this file loads:
   LAB.esd (items that need grounding), LAB.orderMsg(id,step) (special out-of-order message), LAB.bestKey, LAB.figs, LAB.tick(dt), LAB.start(). */
let curView='overview';
function goView(name,dur=900){
  if(!VIEWS[name]) return; curView=name;
  const [p,t]=VIEWS[name](); const p0=camera.position.clone(),t0=controls.target.clone();
  tween(dur,k=>{camera.position.lerpVectors(p0,p,k);controls.target.lerpVectors(t0,t,k)},null,'cam');
}

function zoomToZone(z,dur=600){
  if(!z) return;
  const t=z.world(), p0=camera.position.clone(), t0=controls.target.clone();
  const dir=p0.clone().sub(t);
  const d=Math.min(Math.max(dir.length(),8),16);
  const p=t.clone().add(V3(0,d*.75,d*.65));
  tween(dur,k=>{camera.position.lerpVectors(p0,p,k);controls.target.lerpVectors(t0,t,k)},null,'cam');
}
function zoomToStep(id,z){
  const st=cur();
  if(z) return zoomToZone(z,600);
  if(st&&st.item===id&&st.view&&VIEWS[st.view]) return goView(st.view,650);
  const tgt=STEPS.find((s,k)=>k>=S.i&&s.item===id);
  if(tgt&&tgt.view&&VIEWS[tgt.view]) return goView(tgt.view,650);
  if(tgt&&tgt.zones){const tz=ZONES.find(x=>tgt.zones.includes(x.dataset.zone)&&!x.dataset.full&&isShown(x.mesh));if(tz)return zoomToZone(tz,650)}
}

const val=v=>typeof v==='function'?v():v;
const cur=()=>STEPS[S.i];
const curPart=()=>cur()?cur().p:PARTS.length;
function unlock(id){ITEMS[id].locked=false}
const FLASH={until:0};

/* =================== STEP ENTRY =================== */
function enterStep(){
  const st=cur(); if(!st) return;
  S.picked=null;
  st.clicked=new Set();
  if(st.tgt) st.targets=st.tgt();
  if(st.type==='screws'){
    st.targets=[];st.objs=[];
    val(st.pts).forEach((p,k)=>{const id=`scr${S.i}_${k}`;st.targets.push(id);{const o=makeScrew(p[0],p[1],p[2]||st.kind||'screw',id);if(LAB.screwScale)o.scale.setScalar(LAB.screwScale);st.objs.push(o)}});
  }
  st.onStart&&st.onStart();
  goView(st.view||PART_VIEW[st.p]);
}

/* =================== FLOW =================== */
function complete(z,it){
  S.advancing=false;
  S.picked=null;
  const st=cur();
  if(z&&z.world) reachTo(z.world());
  st.done&&st.done(z,it);
  st.onEnd&&st.onEnd();
  if(st.item&&ITEMS[st.item]) ITEMS[st.item].used=true;
  (st.alsoUse||[]).forEach(i=>ITEMS[i].used=true);
  sfx('ok'); toast('✓ '+val(st.title),'good');
  const prevPart=st.p; S.i++;
  if(!cur()) return finish();
  if(cur().p!==prevPart){PART_START[cur().p]&&PART_START[cur().p]();banner(`Part ${cur().p}`,PARTS[cur().p-1])}
  enterStep(); render();
}
function mistake(msg){S.mistakes++;sfx('bad');toast('✗ '+msg,'bad',4200);render()}
function info(msg){sfx('tick');toast(msg,'',2600)}
function handleDrop(id,z){
  if(!z||S.advancing) return; flushTweens();
  const zn=z.dataset.zone, st=cur(), it=ITEMS[id];
  if((LAB.esd||[]).includes(id)&&!S.grounded) return mistake(LAB.esdMsg||'⚡ ESD risk! Put on the antistatic wrist strap before handling static-sensitive parts.');
  if(st.type==='drag'&&st.wrongItems&&st.wrongItems[id]&&st.zones.includes(zn)) return mistake(st.wrongItems[id]);
  if(st.type==='drag'&&st.item===id){
    if(st.zones.includes(zn)){const r=st.check&&st.check(z);if(r){if(r.soft)return info(r.msg);return mistake(r)}return complete(z,it)}
    const w=st.wrong&&st.wrong[zn];
    return w?mistake(w):info(`That's not where the ${it.name.toLowerCase()} goes.`);
  }
  const fut=STEPS.find((s,k)=>k>S.i&&s.item===id);
  if(fut&&fut.zones.includes(zn)){
    const om=LAB.orderMsg&&LAB.orderMsg(id,st); if(om) return mistake(om);
    return mistake(`Out of order! The lab procedure says to do this first: “${val(st.title)}”.`);
  }
  info(`That's not where the ${it.name.toLowerCase()} goes.`);
}
function handleClick(id,o){
  if(S.advancing) return;
  flushTweens(); const st=cur();
  if(st&&(st.type==='click'||st.type==='screws')&&st.targets.includes(id)){
    if(st.clicked.has(id)) return;
    if(st.type==='screws'||st.batchAll){
      const rest=st.targets.filter(t=>!st.clicked.has(t));
      const seq=st.order?rest:[id,...rest.filter(t=>t!==id)];
      seq.forEach(t=>st.clicked.add(t));
      S.advancing=true;
      const gap=seq.length>1?Math.min(80,Math.floor(260/(seq.length-1))):0;
      seq.forEach((tid,k)=>{
        const obj=OBJ[tid];
        const run=()=>{
          if(st.type==='screws'){tightenScrew(obj);sfx('tick')}
          else{st.onEach&&st.onEach(tid,obj);sfx('tick')}
        };
        if(k===0) run();
        else setTimeout(run,k*gap);
      });
      render();
      return setTimeout(()=>complete(),(seq.length-1)*gap+440);
    }
    st.clicked.add(id);
    st.onEach&&st.onEach(id,o);
    if(st.clicked.size===st.targets.length) return complete();
    if(st.onEach) sfx('tick');
    render(); return;
  }
  if(id.startsWith('scr')) return;
  info(`Not now. Current step: “${val(st.title)}”.`);
}

/* =================== POINTER: drag, drop, click =================== */
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
function setRay(cx,cy){const r=renderer.domElement.getBoundingClientRect();if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom)return false;ndc.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera);return true}
function isStepZone(z,st){
  if(!st||st.type!=='drag') return false;
  const zn=z.dataset.zone;
  return st.zones.includes(zn)||Boolean(st.wrong&&st.wrong[zn]);
}
function zoneAtRaw(cx,cy){
  if(!setRay(cx,cy))return null;
  const list=ZONES.filter(z=>isShown(z.mesh)).map(z=>z.mesh);
  const h=ray.intersectObjects(list,false);
  if(!h.length) return null;
  const st=cur();
  if(st&&st.type==='drag'){
    const rel=h.find(x=>isStepZone(x.object.userData.zone,st));
    if(rel) return rel.object.userData.zone;
  }
  return h[0].object.userData.zone;
}
function zoneAt(cx,cy,magnet=false){
  const direct=zoneAtRaw(cx,cy);
  const st=cur();
  if(direct&&(!magnet||isStepZone(direct,st))) return direct;
  if(!magnet) return direct;
  for(const rad of [12,24]){
    for(const [dx,dy] of [[rad,0],[-rad,0],[0,rad],[0,-rad],[rad*.7,rad*.7],[-rad*.7,rad*.7],[rad*.7,-rad*.7],[-rad*.7,-rad*.7]]){
      const z=zoneAtRaw(cx+dx,cy+dy);
      if(z&&!z.dataset.full&&isStepZone(z,st)) return z;
    }
  }
  return direct;
}
function clickAt(cx,cy){if(!setRay(cx,cy))return null;const h=ray.intersectObjects(CLICK.filter(o=>isShown(o)),true);for(const x of h){let o=x.object;while(o&&!o.userData.click)o=o.parent;if(o)return o}return null}
let D=null, overZone=null;
function dragPt(e,ghost){if(!ghost)return [e.clientX,e.clientY];const r=ghost.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}
function startDrag(e,id,src){
  e.preventDefault();
  D={id,src,x0:e.clientX,y0:e.clientY,moved:false,ghost:null};
  window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp,{once:true});window.addEventListener('pointercancel',onCancel,{once:true});
}
function onCancel(){window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);const d=D;D=null;controls.enabled=true;if(d&&d.ghost)d.ghost.remove();setOver(null)}
function setOver(z){if(overZone===z)return;overZone=z;applyHints()}
function onMove(e){
  if(!D) return;
  if(!D.moved){if(Math.hypot(e.clientX-D.x0,e.clientY-D.y0)<6)return;D.moved=true;const it=ITEMS[D.id];
    D.ghost=document.createElement('div');D.ghost.className='ghost';D.ghost.innerHTML=icon(it)+`<span>${tr(it.name)}</span>`;document.body.appendChild(D.ghost);sfx('tick')}
  D.ghost.style.left=e.clientX+'px';D.ghost.style.top=e.clientY+'px';
  const [px,py]=dragPt(e,D.ghost);
  setOver(zoneAt(px,py,true));
}
function onUp(e){
  window.removeEventListener('pointermove',onMove);window.removeEventListener('pointercancel',onCancel);const d=D;D=null;controls.enabled=true;if(!d)return;setOver(null);
  if(d.moved){const [px,py]=dragPt(e,d.ghost);d.ghost.remove();handleDrop(d.id,zoneAt(px,py,true))}
  else if(d.src==='tray'){
    const it=ITEMS[d.id];
    if(it.rot){it.o=(it.o+1)%it.rot;S.picked=d.id;sfx('tick');zoomToStep(d.id);renderTray();applyHints()}
    else{
      S.picked=d.id;
      zoomToStep(d.id);
      renderTray(); applyHints();
      info(`Zoomed in: click or drag the ${it.name.toLowerCase()} onto the glowing connector.`);
    }
  }
}
let down=null;
const active=new Set(); let multi=false;
renderer.domElement.addEventListener('pointerdown',e=>{active.add(e.pointerId);if(active.size>1){multi=true;return}if(S.done)return;down={x:e.clientX,y:e.clientY}},{capture:true});
renderer.domElement.addEventListener('pointercancel',e=>{active.delete(e.pointerId);if(!active.size){multi=false;down=null}});
renderer.domElement.addEventListener('pointerup',e=>{
  active.delete(e.pointerId); if(multi){if(!active.size){multi=false;down=null}return}
  if(!down||S.done) return; const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y); down=null;
  if(moved>(e.pointerType==='touch'?12:5)||D) return;
  const o=clickAt(e.clientX,e.clientY); if(o) return handleClick(o.userData.click,o);
  const st=cur();
  if(st&&st.type==='drag'){
    const z=zoneAt(e.clientX,e.clientY,true);
    if(z){
      const id=S.picked||st.item;
      const dist=camera.position.distanceTo(z.world());
      if(dist>28&&!S.picked){
        S.picked=id;
        zoomToZone(z,600);
        renderTray(); applyHints();
        return info('Zoomed in — click the connector again to attach.');
      }
      return handleDrop(id,z);
    }
  }
});
renderer.domElement.addEventListener('pointermove',e=>{
  if(D||down) return;
  const o=clickAt(e.clientX,e.clientY);
  if(o){setOver(null);renderer.domElement.style.cursor='pointer';return}
  const st=cur();
  if(st&&st.type==='drag'){
    const z=zoneAt(e.clientX,e.clientY,true);
    if(z&&!z.dataset.full&&(S.picked||S.mode==='practice')){setOver(z);renderer.domElement.style.cursor='pointer';return}
  }
  setOver(null);
  renderer.domElement.style.cursor='';
});

/* =================== HINTS =================== */
let hintSet=new Set(), hintUntil=0;
function hintTargets(){
  const st=cur();if(!st)return{zones:[],objs:[],tray:null};
  const r={zones:[],objs:[],tray:null};
  if(st.type==='drag'){r.zones=ZONES.filter(z=>st.zones.includes(z.dataset.zone)&&!z.dataset.full&&isShown(z.mesh));r.tray=st.item}
  else if(st.type==='click'||st.type==='screws'){r.objs=st.targets.filter(t=>!st.clicked.has(t)).map(t=>OBJ[t]).filter(Boolean)}
  if(st.hintEls) r.objs.push(...st.hintEls().filter(Boolean));
  return r;
}
function applyHints(force){
  $$('.hint').forEach(e=>e.classList.remove('hint'));
  ZONES.forEach(z=>z.mesh.material.opacity=0);hintSet=new Set();
  const on=S.mode==='practice'||force||performance.now()<hintUntil;
  if(on){const h=hintTargets();h.zones.forEach(z=>{z.mesh.material.color.set(0x4fc3f7);z.mesh.material.opacity=.2});h.objs.forEach(o=>hintSet.add(o));
    if(h.tray){const ti=$(`.titem[data-id="${h.tray}"]`);ti&&ti.classList.add('hint')}
    if(h.tool){const ti=$('.titem.tool');ti&&ti.classList.add('hint')}
    const b=$('#stepBtn');if(b&&cur()&&cur().type==='button')b.classList.add('hint')}
  if(overZone){overZone.mesh.material.color.set(0x66bb6a);overZone.mesh.material.opacity=.38}
}

