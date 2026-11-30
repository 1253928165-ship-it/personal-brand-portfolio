import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

// 本地开发时模拟 /api/likes 与 /api/visits（线上由 api/*.ts 处理）
function apiDev(): Plugin {
  const counters: Record<string, number> = {'/api/likes': 0, '/api/visits': 0};
  return {
    name: 'dev-api',
    configureServer(server) {
      const handler = (route: string) => (req: any, res: any) => {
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
            counters[route] += Math.max(1, Math.min(100, Math.floor(amount)));
            res.end(JSON.stringify({count: counters[route]}));
          });
          return;
        }
        if (route === '/api/visits') counters[route] += 1;
        res.end(JSON.stringify({count: counters[route]}));
      };
      server.middlewares.use('/api/likes', handler('/api/likes'));
      server.middlewares.use('/api/visits', handler('/api/visits'));
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), apiDev()],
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
