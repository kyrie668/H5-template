import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          modifyVars: {
            '@primary-color': '#1677FF', // 这里可以定义全局变量
          },
        },
      },
    },
    server: {
      port: parseInt(env.VITE_DEV_PORT) || 8888,
      cors: true, // 允许跨域
      hmr: true, // 开启热更新
      // 只在启用代理时配置代理
      proxy: {
        // HTTP API代理
        '/api': {
          target: env.VITE_API_BASE_URL || 'https://apiv2.goviralt.ai',
          // target:"https://api-uat.goviralt.ai",
          changeOrigin: true,
          // rewrite: (path) => path.replace(/^\/api/, ''), // 去掉 /api 前缀
        },
        // WebSocket代理
        '/ws': {
          target: env.VITE_WS_BASE_URL || 'wss://api.goviralt.ai',
          changeOrigin: true,
          ws: true, // 启用WebSocket代理
          // rewrite: (path) => path.replace(/^\/ws/, ''), // 可选：去掉 /ws 前缀
        },
        // SSE代理
        '/sse': {
          target: env.VITE_SSE_BASE_URL || 'http://localhost:3008',
          changeOrigin: true,
          // rewrite: (path) => path.replace(/^\/sse/, ''), // 可选：去掉 /sse 前缀
        },
      },
      // ...(env.VITE_USE_PROXY === 'true' && {
      //   proxy: {
      //     // HTTP API代理
      //     "/api": {
      //       target: env.VITE_API_BASE_URL || "https://apiv2.goviralt.ai",
      //       changeOrigin: true,
      //       // rewrite: (path) => path.replace(/^\/api/, ''), // 去掉 /api 前缀
      //     },
      //     // WebSocket代理
      //     "/ws": {
      //       target: env.VITE_WS_BASE_URL || "wss://api.goviralt.ai",
      //       changeOrigin: true,
      //       ws: true, // 启用WebSocket代理
      //       // rewrite: (path) => path.replace(/^\/ws/, ''), // 可选：去掉 /ws 前缀
      //     },
      //     // SSE代理
      //     "/sse": {
      //       target: env.VITE_SSE_BASE_URL || "http://localhost:3008",
      //       changeOrigin: true,
      //       // rewrite: (path) => path.replace(/^\/sse/, ''), // 可选：去掉 /sse 前缀
      //     },
      //   }
      // }),
    },
    base: '/',
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
  };
});
