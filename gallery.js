/**
 * Free-to-Use / Public-Domain Artwork Fetcher & Procedural Sacred Art Generator
 *
 * 1. Queries Wikimedia Commons open CORS API for public-domain & CC-licensed
 *    devotional paintings, Raja Ravi Varma prints, museum sculptures & Tibetan thangkas.
 * 2. Caches fetched URLs + attribution metadata in localStorage for speed.
 * 3. Generates bespoke SVG Sacred Geometry / Yantra / Mandala visualizations as
 *    an offline-proof companion so all 44 deities always display beautifully.
 */

const CACHE_PREFIX = 'md_wiki_v1_';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const REJECT_WORDS = /\b(map|diagram|flag|logo|coat of arms|coin|stamp|signature|chart|graph|table|page \d+|manuscript text|plan|floorplan|icon|banner|screenshot)\b/i;

function stripHtml(str) {
  return (str || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export async function fetchPublicDomainImages(deity, maxImages = 6) {
  const query = deity.wikiQuery || `${deity.name} painting art`;
  const cacheKey = CACHE_PREFIX + deity.id;

  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS && Array.isArray(cached.items)) {
      return cached.items;
    }
  } catch {
    // ignore storage errors
  }

  const endpoint =
    'https://commons.wikimedia.org/w/api.php?action=query' +
    '&generator=search' +
    '&gsrnamespace=6' +
    '&gsrlimit=18' +
    '&gsrsearch=' + encodeURIComponent(`filetype:bitmap ${query}`) +
    '&prop=imageinfo' +
    '&iiprop=url|size|mime|extmetadata' +
    '&iiurlwidth=1280' +
    '&format=json' +
    '&origin=*';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {});

    const candidates = pages
      .map((p) => {
        const info = p.imageinfo?.[0];
        if (!info) return null;
        if (!/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) return null;
        if ((info.width || 0) < 420 || (info.height || 0) < 420) return null;

        const title = (p.title || '').replace(/^File:/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ');
        const desc = stripHtml(info.extmetadata?.ImageDescription?.value || '');
        if (REJECT_WORDS.test(title)) return null;

        // Favor portrait/vertical artwork slightly for mobile Darshan
        const ratio = info.height / Math.max(1, info.width);
        let score = 0;
        if (ratio >= 0.85 && ratio <= 2.1) score += 20;
        if (/painting|thangka|oleograph|lithograph|miniature|ravi varma|rubin|museum|met /i.test(title + ' ' + desc)) score += 25;
        if (info.width >= 900) score += 10;

        const license = stripHtml(info.extmetadata?.LicenseShortName?.value || 'Public Domain');
        const artist = stripHtml(info.extmetadata?.Artist?.value || '').slice(0, 60);
        const attribution = artist ? `${artist} · ${license}` : `Wikimedia Commons · ${license}`;

        return {
          src: info.thumburl || info.url,
          caption: title.length > 58 ? title.slice(0, 55) + '…' : title,
          attribution,
          sourcePage: info.descriptionurl || '',
          isExternal: true,
          score
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxImages)
      .map(({ score, ...item }) => item);

    if (candidates.length > 0) {
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), items: candidates }));
      } catch {
        // ignore quota
      }
    }
    return candidates;
  } catch {
    return [];
  }
}

/**
 * Generates an intricate procedural SVG sacred geometry / yantra image data URI
 * tailored to each deity's tradition and color palette (used immediately offline
 * or while free-to-use museum artwork loads).
 */
export function generateSacredYantraDataUri(deity, variant = 0) {
  const accent = deity.accent || '#e7a84a';
  const yantra = deity.yantra || 'lotus';
  const bgDeep = variant % 2 === 0 ? '#0c0806' : '#090910';
  const glowOpacity = variant % 2 === 0 ? 0.38 : 0.3;
  const rotOffset = variant * 15;
  const sanskrit = (deity.sanskritName || '').split('·')[0].trim();

  // Build radial lotus petals
  let motif = '';
  const petalCount = yantra === 'lotus' ? 12 : yantra === 'sun' ? 16 : 8;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i * 360) / petalCount + rotOffset;
    if (yantra === 'sun') {
      motif += `<path d="M450 280 L466 370 L434 370 Z" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.55" transform="rotate(${angle} 450 680)"/>`;
    } else {
      motif += `<path d="M450 430 C495 500 495 590 450 650 C405 590 405 500 450 430 Z" fill="${accent}" fill-opacity="0.09" stroke="${accent}" stroke-width="2" stroke-opacity="0.55" transform="rotate(${angle} 450 680)"/>`;
    }
  }

  let centerSymbol = '';
  if (deity.category === 'sikh' || deity.isNonIdol || deity.id === 'harmandir_gurbani') {
    centerSymbol = `
      <g fill="none" stroke="${accent}" stroke-width="2.5" opacity="0.9">
        <circle cx="450" cy="680" r="105" stroke-opacity="0.7"/>
        <circle cx="450" cy="680" r="68" fill="${accent}" fill-opacity="0.14"/>
      </g>
      <text x="450" y="706" text-anchor="middle" font-family="Georgia, 'Noto Serif Gurmukhi', serif" font-size="84" fill="${accent}" opacity="0.95">ੴ</text>`;
  } else if (yantra === 'trishul') {
    centerSymbol = `
      <g stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
        <line x1="450" y1="530" x2="450" y2="830"/>
        <path d="M395 595 C395 660 450 675 450 675 C450 675 505 660 505 595"/>
        <path d="M395 595 L385 568 M450 530 L450 510 M505 595 L515 568"/>
        <circle cx="450" cy="675" r="10" fill="${accent}"/>
      </g>`;
  } else if (yantra === 'moon') {
    centerSymbol = `
      <path d="M475 570 A110 110 0 1 0 475 790 A82 82 0 1 1 475 570 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2.5"/>`;
  } else if (yantra === 'eclipse') {
    centerSymbol = `
      <circle cx="450" cy="680" r="102" fill="#050408" stroke="${accent}" stroke-width="4" opacity="0.95"/>
      <circle cx="450" cy="680" r="118" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="10 12" opacity="0.6"/>`;
  } else if (yantra === 'vajra') {
    centerSymbol = `
      <g stroke="${accent}" stroke-width="3.5" fill="${accent}" fill-opacity="0.16" stroke-linejoin="round">
        <path d="M450 535 L485 680 L450 825 L415 680 Z"/>
        <path d="M370 680 L450 645 L530 680 L450 715 Z"/>
        <circle cx="450" cy="680" r="24" fill="${accent}" fill-opacity="0.35"/>
      </g>`;
  } else if (yantra === 'star' || yantra === 'sriyantra') {
    centerSymbol = `
      <g fill="${accent}" fill-opacity="0.09" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round">
        <polygon points="450,515 585,750 315,750"/>
        <polygon points="450,845 585,610 315,610"/>
        ${yantra === 'sriyantra' ? `<polygon points="450,560 545,730 355,730"/><polygon points="450,800 545,630 355,630"/>` : ''}
        <circle cx="450" cy="680" r="12" fill="${accent}"/>
      </g>`;
  } else {
    centerSymbol = `
      <g fill="none" stroke="${accent}" stroke-width="2.5" opacity="0.9">
        <circle cx="450" cy="680" r="105" stroke-opacity="0.7"/>
        <circle cx="450" cy="680" r="68" fill="${accent}" fill-opacity="0.14"/>
      </g>
      <text x="450" y="704" text-anchor="middle" font-family="Georgia, 'Noto Serif Gurmukhi', serif" font-size="82" fill="${accent}" opacity="0.94">${(deity.category === 'sikh' || deity.isNonIdol || deity.id === 'harmandir_gurbani') ? 'ੴ' : 'ॐ'}</text>`;
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600">
  <defs>
    <radialGradient id="bg" cx="50%" cy="43%" r="68%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${glowOpacity}"/>
      <stop offset="42%" stop-color="${bgDeep}" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#050303"/>
    </radialGradient>
  </defs>
  <rect width="900" height="1600" fill="${bgDeep}"/>
  <rect width="900" height="1600" fill="url(#bg)"/>
  <circle cx="450" cy="680" r="350" fill="none" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.22"/>
  <circle cx="450" cy="680" r="315" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.34" stroke-dasharray="4 10"/>
  <circle cx="450" cy="680" r="250" fill="none" stroke="${accent}" stroke-width="2.5" stroke-opacity="0.45"/>
  ${motif}
  ${centerSymbol}
  <text x="450" y="1095" text-anchor="middle" font-family="Georgia, 'Noto Serif Devanagari', serif" font-size="38" fill="${accent}" opacity="0.9" letter-spacing="2">${escapeXml(sanskrit)}</text>
  <text x="450" y="1148" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#f3e8d5" opacity="0.62" letter-spacing="3">${escapeXml(deity.tradition.toUpperCase())}</text>
</svg>`.trim();

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function escapeXml(str) {
  return String(str || '').replace(/[<>&'"]/g, (c) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
  }[c]));
}
