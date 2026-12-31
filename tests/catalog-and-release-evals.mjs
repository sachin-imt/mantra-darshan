/**
 * Catalog, Prayers, Localization, Version Sync, Assets & Security Release Gate
 * (catalog-and-release-evals.mjs)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUILTIN_DEITIES, CATEGORIES } from '../deities.js';
import { getMantrasForDeity } from '../mantra-library.js';
import { getPrayersListForDeity } from '../prayer-library.js';
import { STRINGS } from '../i18n.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function fail(errors, msg) {
  errors.push(msg);
  console.error(`  ✗ ${msg}`);
}

function pass(msg) {
  console.log(`  ✓ ${msg}`);
}

export function runCatalogAndReleaseEvals() {
  const errors = [];
  console.log('\n=== Release Gate Checks (Catalog, Prayers, i18n, Assets, Versions, Security) ===');

  // 1. Tradition taxonomy rules
  const catIds = CATEGORIES.map((c) => c.id);
  const expectedCats = ['all', 'hindu', 'navagraha', 'saints', 'sikh', 'buddhist'];
  if (JSON.stringify(catIds) !== JSON.stringify(expectedCats)) {
    fail(errors, `Categories mismatch: got ${JSON.stringify(catIds)}, expected ${JSON.stringify(expectedCats)}`);
  } else {
    pass(`Tradition tabs & order clean: ${expectedCats.join(' → ')}`);
  }

  const sikhCat = CATEGORIES.find((c) => c.id === 'sikh');
  if (sikhCat?.label !== 'Sikh') fail(errors, `Sikh tab must be named "Sikh", got "${sikhCat?.label}"`);
  else pass('Sikh tab labeled "Sikh"');

  const buddhist = BUILTIN_DEITIES.filter((d) => d.category === 'buddhist');
  if (buddhist.length > 8) fail(errors, `Buddhist count ${buddhist.length} exceeds max 8`);
  else pass(`Buddhist count within cap (${buddhist.length}/8)`);

  const bhairavs = BUILTIN_DEITIES.filter((d) => d.id.includes('bhairav')).map((d) => `${d.id}:${d.category}`).sort();
  if (JSON.stringify(bhairavs) !== JSON.stringify(['batuk_bhairav:hindu', 'kaal_bhairav:hindu'])) {
    fail(errors, `Bhairav entries mismatch: ${JSON.stringify(bhairavs)}`);
  } else {
    pass('Only Kaal Bhairav & Batuk Bhairav kept, folded under Hindu');
  }

  // 2. Prayers completeness & limits
  let prayerIssues = 0;
  const minLinesChecks = [
    ['hanuman', 'hanuman_chalisa', 85],
    ['hanuman', 'bajrang_baan', 60],
    ['hanuman', 'sankat_mochan', 33],
    ['shiva', 'rudrashtakam', 33],
    ['shiva', 'shiv_tandava', 58],
    ['ganesha', 'ganesh_chalisa', 80],
    ['kaal_bhairav', 'kalabhairavashtakam', 35],
    ['krishna', 'madhurashtakam', 32],
    ['adi_shankaracharya', 'nirvana_shatakam', 24],
    ['lakshmi', 'mahalakshmi_ashtakam', 17],
    ['surya', 'surya_ashtakam', 16]
  ];
  for (const d of BUILTIN_DEITIES) {
    const list = getPrayersListForDeity(d, getMantrasForDeity(d.id));
    if (list.length < 1 || list.length > 5) {
      fail(errors, `Deity "${d.id}" prayer count ${list.length} outside 1..5`);
      prayerIssues++;
    }
    for (const p of list) {
      if (!p.en?.trim() || !p.native?.trim()) {
        fail(errors, `Empty prayer text on ${d.id}/${p.id}`);
        prayerIssues++;
      }
      if (String(p.tabLabel || '').includes('…')) {
        fail(errors, `Truncated prayer tab label on ${d.id}: "${p.tabLabel}"`);
        prayerIssues++;
      }
    }
    for (const [did, pid, minLines] of minLinesChecks) {
      if (d.id === did) {
        const found = list.find((p) => p.id === pid);
        if (!found) {
          fail(errors, `Missing full prayer ${did}/${pid}`);
          prayerIssues++;
        } else {
          const lines = found.en.trim().split('\n').filter((l) => l.trim()).length;
          if (lines < minLines) {
            fail(errors, `Prayer ${did}/${pid} looks incomplete (${lines} lines < ${minLines})`);
            prayerIssues++;
          }
        }
      }
    }
  }
  if (prayerIssues === 0) pass(`All ${BUILTIN_DEITIES.length} entries pass prayer count (1–5) & full-verse completeness checks`);

  // 3. i18n parity
  const enKeys = Object.keys(STRINGS.en);
  const hiKeys = Object.keys(STRINGS.hi);
  const missingHi = enKeys.filter((k) => !STRINGS.hi[k]?.trim());
  const extraHi = hiKeys.filter((k) => !STRINGS.en[k]);
  if (missingHi.length || extraHi.length) {
    fail(errors, `i18n mismatch: missingHi=${JSON.stringify(missingHi)} extraHi=${JSON.stringify(extraHi)}`);
  } else {
    pass(`i18n EN/HI parity verified (${enKeys.length} keys)`);
  }

  // 4. Version synchronization across version.json, app.js, sw.js, index.html
  const verJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
  const appJs = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  const vNum = verJson.version;
  const vLbl = verJson.label;
  if (!appJs.includes(`const APP_VERSION = ${vNum};`)) fail(errors, `app.js APP_VERSION out of sync with version.json (${vNum})`);
  if (!swJs.includes(`const CACHE_NAME = 'mantra-darshan-${vLbl}';`)) fail(errors, `sw.js CACHE_NAME out of sync with ${vLbl}`);
  if (!indexHtml.includes(`./app.js?v=${vNum}`)) fail(errors, `index.html app.js query out of sync with v=${vNum}`);
  if (!indexHtml.includes(`Current version: ${vLbl}`)) fail(errors, `index.html Settings version label out of sync with ${vLbl}`);
  if (errors.every((e) => !e.includes('out of sync'))) {
    pass(`Version synced across version.json, app.js, sw.js, index.html (${vLbl})`);
  }

  // 5. Asset integrity (sw.js ASSETS + deity images exist on disk)
  const assetMatches = [...swJs.matchAll(/'\.\/([^'?]+)(?:\?[^']*)?'/g)].map((m) => m[1]);
  const missingAssets = assetMatches.filter((rel) => rel && !fs.existsSync(path.join(ROOT, rel)));
  if (missingAssets.length) {
    fail(errors, `Missing sw.js assets: ${JSON.stringify(missingAssets)}`);
  } else {
    pass(`All ${assetMatches.length} service worker cached assets exist on disk`);
  }

  let missingImgs = 0;
  for (const d of BUILTIN_DEITIES) {
    for (const img of d.images || []) {
      const src = String(img.src || '').replace(/^\.\//, '').split('?')[0];
      if (src && !fs.existsSync(path.join(ROOT, src))) {
        fail(errors, `Missing image for ${d.id}: ${src}`);
        missingImgs++;
      }
    }
  }
  if (missingImgs === 0) pass('All bundled deity image paths exist on disk');

  // 6. Secret & banned-jargon leak scan
  const scanFiles = ['app.js', 'index.html', 'i18n.js', 'browser-whisper-worker.js', 'prayer-library.js'];
  const bannedPatterns = [
    { re: /AIzaSy[0-9A-Za-z_-]{20,}/, label: 'Hardcoded Google/Gemini API key' },
    { re: /AQ\.Ab[0-9A-Za-z_-]{20,}/, label: 'Hardcoded AQ Gemini API key' },
    { re: /mantra bias:/i, label: 'Technical "mantra bias" user string' },
    { re: /Zero future downloads/i, label: 'Technical "Zero future downloads" toast' }
  ];
  let leaks = 0;
  for (const f of scanFiles) {
    const content = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const { re, label } of bannedPatterns) {
      if (re.test(content)) {
        fail(errors, `${label} found in ${f}`);
        leaks++;
      }
    }
  }
  if (leaks === 0) pass('Zero leaked secrets or banned technical toast strings');

  return { ok: errors.length === 0, errors };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const res = runCatalogAndReleaseEvals();
  if (!res.ok) process.exit(1);
  console.log('\nALL RELEASE GATE CHECKS PASSED ✓');
}
