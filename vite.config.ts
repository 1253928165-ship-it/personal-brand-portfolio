import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

// 本地开发时模拟 /api/likes（Vercel 上由 api/likes.ts 处理）
function likesApiDev(): Plugin {
  let count = 0;
  return {
    name: 'dev-likes-api',
    configureServer(server) {
      server.middlewares.use('/api/likes', (req: any, res: any) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: any) => {
            body += chunk;
          });
          req.on('end', () => {
            let amount = 1;
            try {
              amount = Number(JSON.parse(body || '{}').amount) || 1;
            } catch {
              amount = 1;
            }
            count += Math.max(1, Math.min(100, Math.floor(amount)));
            res.end(JSON.stringify({count}));
          });
          return;
        }
        res.end(JSON.stringify({count}));
      });
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), likesApiDev()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
