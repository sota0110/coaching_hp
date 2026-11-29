import { loadEnv } from 'vite';
import { spawnSync } from 'node:child_process';
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
if (!env.VITE_TURNSTILE_SITE_KEY || env.VITE_TURNSTILE_SITE_KEY.includes('replace-') || env.VITE_TURNSTILE_SITE_KEY.startsWith('1x0000')) throw new Error('本番用の公開Turnstile site keyを設定してください。');
Object.assign(env, { VITE_APPLICATION_MODE: 'production', BASE_PATH: '/' });
for (const args of [['node_modules/vite/bin/vite.js', 'build'], ['scripts/export-routes.mjs']]) {
  const result = spawnSync(process.execPath, args, { env, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);
}
