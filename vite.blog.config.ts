import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  publicDir: false,
  base: '/blog-ui/',
  build: {
    outDir: 'dist/blog-ui',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, './src/blogChrome.tsx'),
      formats: ['es'],
      fileName: () => 'chrome.js',
    },
    rollupOptions: {
      output: { assetFileNames: (asset) => asset.name?.endsWith('.css') ? 'chrome.css' : '[name]-[hash][extname]' },
    },
  },
});
