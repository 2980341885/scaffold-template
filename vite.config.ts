import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import compression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    react(),
    compression({ algorithm: 'gzip', threshold: 10240 })
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Vite 8 / Rolldown 仅支持 manualChunks 函数，不支持 Rollup 的对象映射写法
        manualChunks(id) {
          if (
            /node_modules[\\/](?:react-dom|react|antd|axios)(?:[\\/]|$)/.test(
              id
            )
          ) {
            return 'vendor';
          }
        }
      }
    },
    minify: 'terser',
    terserOptions: { compress: { drop_console: true, drop_debugger: true } }
  },
  server: {
    proxy: {
      '/api': {
        target: 'https://test.api.xxx.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, '')
      }
    }
  }
});