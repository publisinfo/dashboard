import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Inlines built CSS & JS into dist/index.html as classic tags so opening
      // dist/index.html directly (file:// or standalone HTML preview) works
      // without CORS module blocking or blank white screens.
      {
        name: 'inline-standalone-html',
        apply: 'build',
        enforce: 'post',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const htmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(htmlPath)) {
            return;
          }

          let html = fs.readFileSync(htmlPath, 'utf-8');

          // Inline stylesheets referenced with ./assets/...
          html = html.replace(
            /<link\s+[^>]*rel=["']stylesheet["'][^>]*href=["'](\.\/assets\/[^"']+\.css)["'][^>]*>/gi,
            (match, relPath: string) => {
              const cssPath = path.resolve(distDir, relPath.replace(/^\.\//, ''));
              if (!fs.existsSync(cssPath)) {
                return match;
              }
              const cssContent = fs
                .readFileSync(cssPath, 'utf-8')
                .replace(/<\/style/gi, '<\\/style');
              return `<style>${cssContent}</style>`;
            }
          );

          // Inline module scripts as classic script before </body> so file:// previews work
          const inlinedScripts: string[] = [];
          html = html.replace(
            /<script\s+[^>]*src=["'](\.\/assets\/[^"']+\.js)["'][^>]*><\/script>/gi,
            (match, relPath: string) => {
              const jsPath = path.resolve(distDir, relPath.replace(/^\.\//, ''));
              if (!fs.existsSync(jsPath)) {
                return match;
              }
              const jsContent = fs
                .readFileSync(jsPath, 'utf-8')
                .replace(/<\/script/gi, '<\\/script');
              // Only wrap as classic script if bundle has no top-level ESM export/import
              const hasTopLevelEsm =
                /(^|[\n;])\s*(export\s|import\s)/.test(jsContent.slice(0, 500)) ||
                /(^|[\n;])\s*export\s*\{/.test(jsContent.slice(-500));
              if (hasTopLevelEsm) {
                return match;
              }
              inlinedScripts.push(`<script>(function(){${jsContent}})();</script>`);
              return '';
            }
          );

          if (inlinedScripts.length > 0) {
            html = html.replace(/<\/body>/i, () => `${inlinedScripts.join('\n')}\n  </body>`);
          }

          fs.writeFileSync(htmlPath, html, 'utf-8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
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
