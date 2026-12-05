/**
 * Build entry point (`pnpm build`), used locally and on Cloudflare Workers Builds.
 *
 * Tina Cloud is only used for production builds of the content branch (main):
 * - TINA_CLIENT_ID and TINA_TOKEN must be set, and
 * - the build must not be a preview of another branch (WORKERS_CI_BRANCH is set
 *   by Cloudflare). Tina Cloud only indexes main, so previews of other branches
 *   build from their own content/ files instead.
 * Everywhere else (local machines, previews) content is indexed locally.
 */
import { spawnSync } from 'node:child_process';

const contentBranch = process.env.TINA_BRANCH || 'main';
const buildBranch = process.env.WORKERS_CI_BRANCH;
const hasCredentials = Boolean(process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN);
const isContentBranch = !buildBranch || buildBranch === contentBranch;
const hasTinaCloud = hasCredentials && isContentBranch;

const steps = hasTinaCloud
  ? [
      ['tinacms', ['build']],
      ['astro', ['build']],
    ]
  : [['tinacms', ['build', '--local', '--skip-cloud-checks', '-c', 'astro build']]];

const reason = !hasCredentials
  ? 'TINA_CLIENT_ID/TINA_TOKEN nicht gesetzt'
  : `Vorschau von Branch „${buildBranch}“`;
console.log(
  hasTinaCloud
    ? `Build mit Tina Cloud (Branch ${contentBranch})`
    : `Build ohne Tina Cloud (${reason}): Inhalte lokal aus content/`,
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
