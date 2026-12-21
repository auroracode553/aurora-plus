import { fileURLToPath, URL } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { asyncIcons } from './icons-plugin.js';

const libraryEntries = {
  'aurora-plus': fileURLToPath(new URL('./src/index.js', import.meta.url)),
  icons: fileURLToPath(new URL('./src/icons.js', import.meta.url)),
  electron: fileURLToPath(new URL('./src/electron/index.js', import.meta.url)),
};

export default defineConfig({
  plugins: [vue(), asyncIcons()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    lib: {
      entry: libraryEntries,
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
      cssFileName: 'aurora-plus',
    },
    cssCodeSplit: false,
    rolldownOptions: {
      // Vue 由业务项目提供；图标共用动态实现块，不将各图标设为独立入口。
      external: ['vue', 'electron'],
      output: [
        { format: 'es', exports: 'named', chunkFileNames: 'chunks/[name]-[hash].js' },
        { format: 'cjs', exports: 'named', chunkFileNames: 'chunks/[name]-[hash].cjs' },
      ],
    },
  },
});
