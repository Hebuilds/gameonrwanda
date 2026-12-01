import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { WORDMARK_VIEWBOX, WORDMARK_D } from './src/components/brand/logoPaths.js';

/*
  Preload the two fonts the first screen needs (the Anton headline and DM Sans body), so
  they arrive with the page instead of after it. Without this the headline swaps in late
  on phones and pushes everything below it down (a layout shift), and the loader's big
  number would change shape mid-count.
  Build only: the file names carry a hash that only exists in the bundle.
*/
const PRELOAD = [/anton-latin-400-normal.*\.woff2$/, /dm-sans-latin-wght-normal.*\.woff2$/];

function preloadFonts() {
  return {
    name: 'gor-preload-fonts',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const files = Object.keys(ctx.bundle).filter((f) => PRELOAD.some((re) => re.test(f)));
      return {
        html,
        tags: files.map((f) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' },
          injectTo: 'head',
        })),
      };
    },
  };
}

/*
  The loader in index.html shows the real wordmark before any script has loaded. The path
  lives in one place (components/brand/logoPaths.js) and is written into the page here.
*/
function inlineWordmark() {
  const svg = `<svg class="ld-logo" viewBox="${WORDMARK_VIEWBOX}" fill="currentColor" role="img" aria-label="Game On Rwanda"><path fill-rule="evenodd" d="${WORDMARK_D}" /></svg>`;
  return {
    name: 'gor-inline-wordmark',
    transformIndexHtml: (html) => html.replace('<!--gor:wordmark-->', svg),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts(), inlineWordmark()],
  server: { port: 5180, strictPort: true },
});
