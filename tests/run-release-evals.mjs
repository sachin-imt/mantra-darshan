/**
 * Single-command Pre-Release Eval Runner (run-release-evals.mjs)
 *
 * Usage:
 *   node tests/run-release-evals.mjs          # offline/local full eval gate
 *   node tests/run-release-evals.mjs --live   # also smoke-tests live Cloudflare proxy
 */

import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runMatcherEvals } from './ai-matcher-evals.mjs';
import { runCatalogAndReleaseEvals } from './catalog-and-release-evals.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LIVE = process.argv.includes('--live');
const PROXY_HEALTH_URL = 'https://mantra-darshan-proxy.sachin-mantra-darshan.workers.dev/health';

async function main() {
  let ok = true;

  // 1. Catalog, prayers, i18n, version sync, assets, secret scan
  const gate = runCatalogAndReleaseEvals();
  if (!gate.ok) ok = false;

  // 2. AI Chant Matcher Golden Eval Set (50+ chants)
  const evals = runMatcherEvals();
  if (!evals.ok) ok = false;

  // 3. Unit tests (Japa telemetry, diagnostic telemetry, remote gallery & speech capability)
  console.log('\n=== Unit Tests (Japa Telemetry, Diagnostics, Remote Gallery & Speech Capability) ===');
  const ut = spawnSync(
    process.execPath,
    ['--test', 'tests/japa-telemetry.test.mjs', 'tests/telemetry.test.mjs', 'tests/remote-gallery.test.mjs', 'tests/speech-capability.test.mjs'],
    { cwd: ROOT, stdio: 'inherit' }
  );
  if (ut.status !== 0) ok = false;

  // 4. Optional live proxy health check
  if (LIVE) {
    console.log('\n=== Live Cloudflare Proxy Smoke Check ===');
    try {
      const res = await fetch(PROXY_HEALTH_URL);
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.hasKey) {
        console.error('  ✗ Proxy health check failed:', res.status, data);
        ok = false;
      } else {
        console.log(`  ✓ Proxy healthy (${data.defaultModel}, hasKey=${data.hasKey})`);
      }
    } catch (err) {
      console.error('  ✗ Proxy unreachable:', err.message);
      ok = false;
    }
  }

  console.log(ok ? '\n✅ RELEASE EVAL SUITE PASSED — safe to publish!' : '\n❌ RELEASE EVAL SUITE FAILED — fix issues before publishing.');
  if (!ok) process.exit(1);
}

main();
