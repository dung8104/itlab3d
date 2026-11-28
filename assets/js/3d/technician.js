'use strict';
/* Device Lab | MIT License | Educational use only. See DISCLAIMER.md */
/* =================== GROUNDING STRAP =================== */
let TECH=null, GROUND_STRAP=null;
function buildTech(){
  TECH=null;
  const g=new THREE.Group();scene.add(g);g.visible=false;
  // Snap connector on the mat's GND stud + coiled cord resting neatly off the back-right edge of the mat
  const cap=cyl(.95,.32,MAT.black,g);cap.position.set(83.5,.55,-5.2);
  const a0=V3(83.5,.6,-5.2),mid=V3(87,1.4,-10.5),end=V3(91,1.1,-16.5);
  const curve=new THREE.QuadraticBezierCurve3(a0,mid,end);
  const pts=[];const N=140;
  for(let k=0;k<=N;k++){const q=k/N,c=curve.getPoint(q),an=q*Math.PI*2*14;pts.push(V3(c.x+Math.cos(an)*.42,Math.max(.35,c.y+Math.sin(an)*.42),c.z+Math.cos(an)*.24))}
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),220,.1,6,false),MAT.cable,g,{cast:false});
  const band=new THREE.Group();g.add(band);band.position.set(93.2,1.25,-18.8);band.rotation.y=-.5;
  const bt=mesh(new THREE.TorusGeometry(3.2,.75,12,28),MAT.strap,band);bt.rotation.x=Math.PI/2;
  bx(-1.2,-.9,2.8,1.2,.9,4.2,MAT.chrome,band,.35);
  GROUND_STRAP=g;
}
function reachTo(){}
function wearVest(){}
function updateTech(){
  if(GROUND_STRAP) GROUND_STRAP.visible=!!S.grounded&&!(OBJ.workstationG&&OBJ.workstationG.visible);
}
