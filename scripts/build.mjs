/**
 * Build entry point (`pnpm build`), used locally and on Cloudflare Workers Builds.
 *
 * With TINA_CLIENT_ID and TINA_TOKEN set, the admin is built against Tina Cloud.
 * Without them (local machines, preview builds before Tina Cloud is set up),
 * content is indexed locally from content/ instead.
 */
import { spawnSync } from 'node:child_process';

const hasTinaCloud = Boolean(process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN);

const steps = hasTinaCloud
  ? [
      ['tinacms', ['build']],
      ['astro', ['build']],
    ]
  : [['tinacms', ['build', '--local', '--skip-cloud-checks', '-c', 'astro build']]];

console.log(
  hasTinaCloud
    ? 'Build mit Tina Cloud'
    : 'Build ohne Tina Cloud (TINA_CLIENT_ID/TINA_TOKEN nicht gesetzt): Inhalte lokal aus content/',
);

// On Windows pnpm is a .cmd shim and needs a shell; quote arguments with spaces for it.
const useShell = process.platform === 'win32';
const quote = (arg) => (useShell && arg.includes(' ') ? `"${arg}"` : arg);

for (const [command, args] of steps) {
  const result = spawnSync('pnpm', ['exec', command, ...args].map(quote), {
    stdio: 'inherit',
    shell: useShell,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
