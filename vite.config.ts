import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@supabase')) return 'vendor-supabase';
            if (id.includes('motion') || id.includes('@radix-ui') || id.includes('cmdk')) return 'vendor-ui';
            if (id.includes('@xyflow')) return 'vendor-xyflow';
            if (id.includes('mermaid')) return 'vendor-mermaid';
            if (id.includes('katex') || id.includes('react-markdown') || id.includes('remark') || id.includes('rehype')) {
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
