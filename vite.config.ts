import { defineConfig } from 'vitest/config';
import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import pdfPackage from 'pdfjs-dist/package.json' with { type: 'json' };
import { INITIAL_DEMO_STORE } from './src/lib/demoData';
import { buildDemoCatalog } from './src/lib/demoCatalog';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'local-pdf-resources',
      apply: 'build',
      writeBundle(options) {
        for (const folder of ['cmaps', 'iccs', 'standard_fonts', 'wasm']) {
          cpSync(resolve('node_modules/pdfjs-dist', folder),
            resolve(options.dir!, 'assets', 'pdfjs-' + pdfPackage.version, folder), { recursive: true });
        }
      },
    },
    {
      name: 'study-catalog',
      resolveId(id) {
        if (id === 'virtual:study-catalog') return '\0' + id;
      },
      load(id) {
        if (id === '\0virtual:study-catalog')
          return 'export default ' + JSON.stringify(buildDemoCatalog(INITIAL_DEMO_STORE));
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('pdfjs-dist/build/pdf.mjs')) return 'pdf-engine';
            if (id.includes('@supabase')) return 'vendor-supabase';
            if (id.includes('motion') || id.includes('@radix-ui') || id.includes('cmdk'))
              return 'vendor-ui';
            if (id.includes('@xyflow')) return 'vendor-xyflow';
            if (id.includes('mermaid')) return 'vendor-mermaid';
            if (
              id.includes('katex') ||
              id.includes('react-markdown') ||
              id.includes('remark') ||
              id.includes('rehype')
            ) {
              return 'vendor-markdown-math';
            }
          }
          if (id.includes('/src/lib/data/') || id.includes('\\src\\lib\\data\\')) {
            return 'demo-dataset';
          }
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
