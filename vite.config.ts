import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const STATIC_ROOT_FILES = [
  'index.html',
  'laptop.html',
  'phone.html',
  'tablet.html',
  'favicon.svg',
  'apple-touch-icon.png',
  'robots.txt',
  'sitemap.xml',
  'googlebed041bb2d1789ce.html',
  'f401438a97a60f483a17c685eeae560b.txt',
  'DISCLAIMER.md',
  'README.md',
];

const STATIC_DIRS = ['2d', 'guides', 'assets', 'docs'];

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'serve-static-device-lab-html',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const rawUrl = (req.url || '/').split('?')[0];
            let targetPath: string | null = null;
            if (rawUrl === '/' || rawUrl === '/index.html') {
              targetPath = path.resolve(__dirname, 'index.html');
            } else if (rawUrl === '/2d' || rawUrl === '/2d/') {
              targetPath = path.resolve(__dirname, '2d/index.html');
            } else if (rawUrl.endsWith('.html')) {
              const candidate = path.resolve(__dirname, '.' + rawUrl);
              if (candidate.startsWith(__dirname) && fs.existsSync(candidate)) {
                targetPath = candidate;
              }
            }
            if (targetPath && fs.existsSync(targetPath)) {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              fs.createReadStream(targetPath).pipe(res);
              return;
            }
            next();
          });
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets and static Device Lab MPA files into dist/ for production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          for (const file of STATIC_ROOT_FILES) {
            const srcFile = path.resolve(__dirname, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, file));
            }
          }
          for (const dir of STATIC_DIRS) {
            const srcDir = path.resolve(__dirname, dir);
            if (fs.existsSync(srcDir)) {
              fs.cpSync(srcDir, path.resolve(distDir, dir), {recursive: true, force: true});
            }
          }
        },
      },
    ],
    build: {
      target: 'esnext',
      rollupOptions: {
        external: [/^three($|\/)/],
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
