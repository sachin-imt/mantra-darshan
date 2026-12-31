/**
 * Dedicated Multi-Mantra Matching Engine (matcher.js)
 *
 * Implements a 5-stage scoring pipeline across all 44 deities and their
 * full researched mantra libraries (Mool, Short Beej, Classical Beej,
 * Gayatri, Vedic, Stotram/Dhyana, Heart & Long Mantras):
 *
 *  1. Exact / normalized canonical phrase matching (weighted by specificity)
 *  2. Distinctive-token containment against every mantra variant
 *  3. Phonetic Indic-English skeleton matching (vowel/aspiration/nasal folding)
 *  4. Strict whole-word keywords + 2/3-word split-join + guarded fuzzy distance
 *  5. Explicit disambiguation rules for shared beej/Gayatri words
 *
 * Returns { deity, matchedMantra, confidence, score, matchedToken } or null.
 */

import { getMantrasForDeity } from './mantra-library.js?v=35';

// Words shared across dozens of mantras — excluded from distinctive token overlap
const GENERIC_MANTRA_TOKENS = new Set([
  'om', 'aum', 'namah', 'namaha', 'namo', 'nama', 'namostute', 'shri', 'sri', 'shree',
  'svaha', 'swaha', 'soha', 'hum', 'hung', 'phat', 'ah', 'sah', 'hreem', 'hrim',
  'shreem', 'shrim', 'kleem', 'klim', 'aim', 'dum', 'krim', 'kreem',
  'vidmahe', 'vidhmahe', 'dhimahi', 'dheemahi', 'prachodayat', 'prachodayath',
  'tanno', 'tannah', 'maha', 'bhagavate', 'bhagavathe', 'jai', 'jay', 'maa', 'ma',
  'dev', 'deva', 'devi', 'lord', 'goddess', 'kuru', 'dehi', 'mama', 'sarva',
  'ya', 'cha', 'nah', 'yo', 'tu', 'hi', 'te', 'va', 'the', 'and', 'for'
]);

/**
 * Normalize text for cross-accent Indic / English / Devanagari / Tibetan matching.
 */
export function normalizeChantText(input) {
  if (!input) return '';
  const text = String(input)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip Latin diacritics while keeping Devanagari/Tibetan
    .replace(/[^\p{L}\p{N}\s\u0900-\u097F\u0F00-\u0FFF]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return text
    .split(' ')
    .map((word) => {
      if (/^[\u0900-\u097F\u0F00-\u0FFF]+$/.test(word)) return word;
      return word
        .replace(/ee/g, 'i')
        .replace(/oo/g, 'u')
        .replace(/aa/g, 'a')
        .replace(/ai/g, 'e')
        .replace(/ei/g, 'e')
        .replace(/au/g, 'o')
        .replace(/ou/g, 'o')
        .replace(/sh/g, 's')
        .replace(/ph/g, 'f')
        .replace(/bh/g, 'b')
        .replace(/dh/g, 'd')
        .replace(/th/g, 't')
        .replace(/kh/g, 'k')
        .replace(/gh/g, 'g')
        .replace(/w/g, 'v')
        .replace(/x/g, 'ks')
        .replace(/ts/g, 'c')
        .replace(/dz/g, 'j')
        .replace(/(.)\1+/g, '$1');
    })
    .join(' ');
}

function getRawTokens(input) {
  return String(input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s\u0900-\u097F\u0F00-\u0FFF]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function getDistinctiveTokens(normText) {
  return normText
    .split(' ')
    .filter((t) => t.length >= 3 && !GENERIC_MANTRA_TOKENS.has(t));
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
}

/**
 * Evaluate how strongly a user transcript matches one canonical mantra entry.
 */
function scoreCanonicalMantra(rawLower, normalized, inputDistTokens, mantra) {
  const mRaw = (mantra.text || '').toLowerCase();
  const mNorm = normalizeChantText(mantra.text || '');
  const mDev = (mantra.devanagari || '').toLowerCase();

  let best = 0;

  // Exact full or contained canonical phrase match
  if (mRaw.length > 5 && rawLower.includes(mRaw)) best = Math.max(best, 34);
  if (mNorm.length > 5 && normalized.includes(mNorm)) best = Math.max(best, 32);
  if (mDev.length > 4 && rawLower.includes(mDev)) best = Math.max(best, 34);

  // Pre-cache distinctive tokens + exact-match Set once for speed
  if (!mantra._normCache) {
    mantra._normCache = mNorm;
    mantra._distCache = getDistinctiveTokens(mNorm);
  }
  const mantraDist = mantra._distCache;
  if (mantraDist.length > 0 && inputDistTokens.length > 0) {
    const inputSet = new Set(inputDistTokens);
    let matchedCount = 0;
    for (const mt of mantraDist) {
      if (inputSet.has(mt)) {
        matchedCount += 1;
        continue;
      }
      if (mt.length >= 5) {
        let hit = false;
        for (const it of inputDistTokens) {
          if (it.length >= 4 && Math.abs(it.length - mt.length) <= 2 && similarity(it, mt) >= 0.8) {
            hit = true;
            break;
          }
        }
        if (hit) matchedCount += 1;
      }
    }

    if (matchedCount > 0) {
      const recall = matchedCount / mantraDist.length;
      const precision = matchedCount / inputDistTokens.length;
      // Only award strong containment when >= 2 distinctive words match OR single unique long word
      if (matchedCount >= 2 || (mantraDist.length === 1 && matchedCount === 1 && mantraDist[0].length >= 5)) {
        const overlapScore = 10 + recall * 20 + precision * 8 + Math.min(8, matchedCount * 2.5);
        best = Math.max(best, overlapScore);
      }
    }
  }

  return best;
}

/**
 * Explicit disambiguation boosts for overlapping seed syllables & Gayatri openings.
 */
function applyDisambiguationBoosts(rawLower, normalized, rawTokens, deityId, currentScore) {
  let score = currentScore;
  const has = (re) => re.test(rawLower) || re.test(normalized);
  const rawHas = (re) => re.test(rawLower);

  // Navagraha UNIQUE 3-Beej Triplets (checked on RAW text BEFORE bh->b folding!)
  // Includes alternate transliterations like "bhraoum", "kraoum", "hraoum", "shraoum".
  const triplets = [
    ['surya',      /\bhraa?m\b.*\bhre{1,2}i?m\b.*\bhra?o+u?m\b|\bhraa?m\b.*\bhre{1,2}i?m\b.*\bhra?u+m\b/],
    ['chandra',    /\bshraa?m\b.*\bshre{1,2}i?m\b.*\bshra?o+u?m\b|\bshraa?m\b.*\bshre{1,2}i?m\b.*\bshra?u+m\b/],
    ['mangala',    /\bkraa?m\b.*\bkre{1,2}i?m\b.*\bkra?o+u?m\b|\bkraa?m\b.*\bkre{1,2}i?m\b.*\bkra?u+m\b/],
    ['rahu',       /\bb?h?raa?m\b.*\bbhre{1,2}i?m\b.*\bbhra?o+u?m\b|\bbhraa?m\b.*\bbhre{1,2}i?m\b.*\bbhra?u+m\b/],
    ['budha',      /\bbraa?m\b.*\bbre{1,2}i?m\b.*\bbra?o+u?m\b|\bbraa?m\b.*\bbre{1,2}i?m\b.*\bbra?u+m\b/],
    ['brihaspati', /\bgraa?m\b.*\bgre{1,2}i?m\b.*\bgra?o+u?m\b|\bgraa?m\b.*\bgre{1,2}i?m\b.*\bgra?u+m\b/],
    ['shukra',     /\bdraa?m\b.*\bdre{1,2}i?m\b.*\bdra?o+u?m\b|\bdraa?m\b.*\bdre{1,2}i?m\b.*\bdra?u+m\b/],
    ['shani',      /\bpraa?m\b.*\bpre{1,2}i?m\b.*\bpra?o+u?m\b|\bpraa?m\b.*\bpre{1,2}i?m\b.*\bpra?u+m\b/],
    ['ketu',       /\bstr?aa?m\b.*\bstr?e{1,2}i?m\b.*\bstr?a?o+u?m\b|\bsraa?m\b.*\bsre{1,2}i?m\b.*\bsra?o+u?m\b/]
  ];
  for (const [planetId, re] of triplets) {
    if (rawHas(re)) {
      if (deityId === planetId) score += 45;
      else if (['kali', 'bagalamukhi', 'lakshmi', 'budha', 'rama', 'surya', 'ganesha', 'narasimha'].includes(deityId) && planetId !== deityId) {
        score *= 0.15;
      }
    }
  }

  // Prevent "Om Ma Mangalai Namah" (Mangala Dev) from triggering Durga's "Sarva Mangala Mangalye"
  if (deityId === 'durga' && has(/\bmangala[iy]?\b/) && !rawHas(/\b(sarva|durga|durge|shive|narayani|gauri|tryambake)\b/)) {
    score = 0;
  }
  if (deityId === 'mangala' && has(/\bmangal[a-z]*\b/) && rawHas(/\b(sarva|narayani|shive|mangalye|tryambake|gauri|pavan\s*tanay|murti\s*roop|ki\s*seva|sun\s*meri\s*devi|girija\s*suvan|jaidev|jai\s*dev|mangal\s*murti)\b/)) {
    score = 0;
  } else if (deityId === 'mangala' && has(/\bmangala[iy]?\b/)) {
    score += 22;
  }
  // Prevent Durga Saptashati "Namo Devyai Mahadevyai Shivayai" from matching Lord Shiva
  if (deityId === 'shiva' && rawHas(/\b(mahadevyai|shivayai|prakrityai|bhadrayai|devyai)\b/) && !rawHas(/\b(om\s*namah\s*shivaya|mahadevaya)\b/)) {
    score = 0;
  }
  if (deityId === 'durga' && rawHas(/\b(mahadevyai|namo\s*devyai|shivayai\s*satatam|prakrityai)\b/)) {
    score += 32;
  }
  // Kali Aarti ("Mangal Ki Seva Sun Meri Devi")
  if (deityId === 'kali' && rawHas(/\b(mangal\s*ki\s*seva|sun\s*meri\s*devi|kalkatte\s*wali)\b/)) {
    score += 32;
  }

  // Raw bhram/bhreem/bhraoum always belongs to Rahu (never Rama or Budha)
  if (rawHas(/\bbhraa?m\b|\bbhre{1,2}i?m\b|\bbhra?o+u?m\b|\bbhrum\b/)) {
    if (deityId === 'rahu') score += 30;
    if (deityId === 'budha' && !rawHas(/\bbudh/)) score *= 0.2;
    if (deityId === 'rama' && !rawHas(/\bramaya|raghu|sita|dasharatha/)) score = 0;
  }
  if (rawHas(/\bkraa?m\b|\bkre{1,2}m\b|\bkra?o+u?m\b|\bkrom\b/)) {
    if (deityId === 'mangala') score += 20;
    if (deityId === 'kali' && !rawHas(/\bkali/)) score *= 0.2;
    if (deityId === 'surya' && !rawHas(/\bsurya|aditya|ghrini/)) score *= 0.2;
  }
  if (rawHas(/\bshraa?m\b|\bshra?o+u?m\b|\bshrom\b/) && deityId === 'lakshmi' && !rawHas(/\blak|lax|kamal/)) {
    score *= 0.2;
  }
  if (rawHas(/\bhraa?m\b|\bhra?o+u?m\b|\bhrom\b/) && deityId === 'bagalamukhi' && !rawHas(/\bbag|pitamb/)) {
    score *= 0.2;
  }
  // Prevent "gram" (Brihaspati beej) fuzzy-matching Narasimha's "ugram"
  if (deityId === 'narasimha' && rawHas(/\bgram\b/) && !rawHas(/\bugram|narasim|narsing|nrusim/)) {
    score = 0;
  }

  // Rahu vs Rama ("Om Ram/Rang Rahave Namaha", Whisper "Om Rangrave Namaham")
  if (deityId === 'rahu' && (has(/\b(rahave|rahve|rahav|rahu|rang|raang|nagad?hvaj|nagad?vaj)\b/) || rawHas(/\b(rangrav\w*|rangrahv\w*|ranrav\w*)\b/))) {
    score += 22;
  }
  if (deityId === 'rama' && (has(/\b(rahave|rahve|rahu|rang)\b/) || rawHas(/\b(rangrav\w*|rangrahv\w*|ranrav\w*)\b/)) && !has(/\b(ramaya|ramachandra|raghu|sita|dasharatha)\b/)) {
    score = 0;
  }

  // Hanuman vs Parvati ("han uma te" split-token collision)
  if (deityId === 'parvati' && has(/\b(han\s*uma|hanuma|anumate|hanuman)\b/)) {
    score = 0;
  }

  // Shani Gayatri vs generic terms
  if (deityId === 'shani' && has(/\b(kakad?hvaj|kakad?vaj|khadgahast|manda|mandah|saniscar|sanisar|shano\s*dev|shanno\s*dev)\b/)) {
    score += 18;
  }

  // Surya vs Shukra vs Ketu (all three Gayatris begin with "Ashwadhwajaya Vidmahe")
  if (deityId === 'surya' && has(/\b(pasahast|pashahast|surya|suryah|savita|krsnena|krishnena|hiranyayena|grini|ghrini)\b/)) {
    score += 20;
  }
  if (deityId === 'shukra' && has(/\b(danurhast|dhanurhast|shukra|sukra|shukrah|sukrah|sukraya|shukraya|shum)\b/)) {
    score += 22;
  }
  if (deityId === 'ketu' && (has(/\b(sulahast|shoolahast|shulahast|ketave|ketve|ketum|krinvannaketave|kem)\b/) || rawHas(/k[ei]+m?\s*k[ei]t[aevr]/))) {
    score += 24;
  }
  // Glued/STT variants for Ganesha ("Om Gammam Gannapateanamaha", "Om Gum Gantapaye Namah")
  if (deityId === 'ganesha' && rawHas(/(gan+apat\w*|gantapay\w*|gammam)/)) {
    score += 26;
  }

  // Shiva vs Kartikeya (both Gayatri start with "Tatpurushaya Vidmahe")
  if (deityId === 'kartikeya' && has(/\b(mahasena|mahasenaya|skanda|skandah|saravana|subramanya|muruga|shanmukha)\b/)) {
    score += 28;
  }
  if (deityId === 'shiva' && has(/\b(mahasen|mahasena|skanda|skandah)\b/)) {
    score = 0;
  } else if (deityId === 'shiva' && has(/\b(mahadeva|rudra|rudrah|tryambakam|mrityunjaya|shivaya|sivaya)\b/)) {
    score += 14;
  }

  // Bhairav sub-forms specificity
  if (deityId === 'batuk_bhairav' && has(/\b(batuk|vatuk|batukaya|apad|uddharanaya)\b/)) {
    score += 22;
  }
  if (deityId === 'swarna_bhairav' && has(/\b(svarnakars|swarnakars|svarna|swarna|akarshana|akarsana|daridrya)\b/)) {
    score += 24;
  }

  // White Tara vs Green Tara (both begin with "Om Tare Tuttare Ture")
  if (deityId === 'white_tara' && has(/\b(ayuh|ayur|punye|punya|jnana|pustim|pushtim|sitatara|white\s*tara|dolkar)\b/)) {
    score += 24;
  }

  // Guru / Brihaspati (Jupiter) vs Hanuman Chalisa ("shri guru charan saroj raj"),
  // Padmasambhava ("vajra guru"), Dattatreya ("gurudev datta"), and Sikh Gurus
  if (deityId === 'brihaspati' && rawHas(/\b(charan\s*saroj|saroj\s*raj|mukur\s*sudhari|raghubar|hanuman|bajrang|sundarkand|vajra\s*guru|benza\s*guru|padma\s*siddhi|rinpoche|datta|dattatreya|digambara|nanak|gobind|wahe\s*guru|vahe\s*guru|waheguru|vaheguru|satguru|gur\s*prasad|ik\s*o[nm]kar|ek\s*o[nm]kar)\b/)) {
    score = 0;
  }
  if (deityId === 'brihaspati' && rawHas(/\b(brihaspat|brhaspat|bruhaspat|gurave|guruve|gum\s*gur\w*|gumbhav\w*|gurur\s*brahma|akhanda\s*mandal|devanam\s*cha|jupiter|om\s*brim|jai\s*brihaspati|jai\s*guru\s*deva)\b/)) {
    score += 28;
  }
  // Sikh / Gurbani disambiguation (prevents "Deh Shiva Bar Mohe Ehai" hitting Hindu Shiva or "Satguru" hitting Brihaspati)
  if (deityId === 'guru_gobind_singh' && rawHas(/\b(deh\s*shiva|bar\s*mohe|bole\s*so\s*nihal|sat\s*sri\s*akal|pritham\s*bhagauti|chandi\s*di\s*var|jaap\s*sahib|savaiye|mitar\s*pyare|mureedan|gobind\s*singh)\b/)) {
    score += 34;
  }
  if (deityId === 'shiva' && rawHas(/\b(deh\s*shiva|bar\s*mohe|shubh\s*karman)\b/)) {
    score = 0;
  }
  if (deityId === 'waheguru' && rawHas(/\b(waheguru|vaheguru|wahe\s*guru|vahe\s*guru|ik\s*o[nm]kar|ek\s*o[nm]kar|satnam|karta\s*purak\w*|nirbhau|nibhau|nirvair|sukhmani|japji|chaupai\s*sahib|rehras|kirtan\s*sohila|anand\s*sahib)\b/)) {
    score += 32;
  }
  if (deityId === 'guru_nanak' && rawHas(/\b(dhan\s*guru\s*nanak|nanak\s*pargatya|nanak\s*naam\s*jahaj|pavan\s*guru\s*pani|satguru\s*nanak)\b/)) {
    score += 34;
  }
  if (deityId === 'harmandir_gurbani' && rawHas(/\b(tu\s*mera\s*pita|tera\s*kiya\s*meetha|aukhi\s*ghadi|dukh\s*bhanjani|sarbat\s*da\s*bhala|chardi\s*kala|lakh\s*khushian|jo\s*mange\s*thakur)\b/)) {
    score += 34;
  }
  // Hanuman Chalisa / Bajrang Baan / Sundarkand opening line protection
  if (deityId === 'hanuman' && rawHas(/\b(charan\s*saroj|gyan\s*gun\s*sagar|buddhiheen|nishchay\s*prem|bajrang\s*baan|hanuman\s*lala|bal\s*samay\s*ravi|pavan\s*tanay|sankat\s*haran|sundarkand|sundar\s*kand|shantam\s*shashvatam|atulit\s*baladhamam|jamvant|prabisi\s*nagar|kausalpur)\b/)) {
    score += 30;
  }
  // Vishnu ("Om Jai Jagdish Hare", "Shuklam Baradharam", "Vishnu Sahasranamam") vs Brahma/Shiva/Lakshmi
  if (deityId === 'vishnu' && rawHas(/\b(jagdish\s*hare|jagadeesh\s*hare|shuklam\s*baradharam|vishvam\s*vishnur|sahasranam|bhakt\s*jano\s*ke|shantakaram)\b/)) {
    score += 32;
  }
  // Durga Saptashati / Aarti / Chalisa protection
  if (deityId === 'durga' && rawHas(/\b(saptashati|ya\s*devi\s*sarva|jayanti\s*mangala|ayi\s*giri\s*nandini|ai\s*giri\s*nandini|jai\s*ambe\s*gauri|namo\s*namo\s*durge|jagdambe\s*kali)\b/)) {
    score += 30;
  }
  // Shiva Chalisa ("Jai Ganesh Girija Suvan"), Shiva Aarti, Tandava, & Rudrashtakam ("Namamish Ishan Nirvan Rupam")
  if (deityId === 'shiva' && rawHas(/\b(girija\s*suvan|girija\s*pati|shiv\s*omkara|jatatavi|namamish\w*|ishan\s*nirvan|nirvan\w*\s*rupam|lingam|tridalam|bilvam|nagendra\s*haraya|tryambakam)\b/)) {
    score += 32;
  }
  if (deityId === 'ganesha' && rawHas(/\bgirija\s*suvan\b/)) {
    score = 0;
  }
  // Ganesha Aarti / Chalisa / Marathi Aarti ("Jaidev Jaidev Jai Mangal Murti", "Sukharta Dokkharata")
  if (deityId === 'ganesha' && rawHas(/\b(jai\s*ganesh\s*deva|sukh\s*karta\s*dukh\s*harta|sukharta|dokk?harata|vaiknachi|vighnachi|jaidev\s*jaidev|jai\s*dev\s*jai\s*dev|mangal\s*murti|sadgun\s*sadan|pranamya\s*shirasa|atharvashirsha)\b/)) {
    score += 34;
  }
  // Gayatri Mahamantra routes to Lord Surya (per user preference) unless Gayatri Mata Aarti/Chalisa is chanted
  if (rawHas(/\b(bhur\s*bhuvah|savit+ur|varen[ei]yam|bhargo\s*devasya|dhiyo\s*yo\s*nah)\b/) && !rawHas(/\b(gayatri\s*mata|gayatri\s*chalisa|jayati\s*jay\s*gayatri)\b/)) {
    if (deityId === 'surya') score += 36;
    if (deityId === 'gayatri') score = 0;
  }
  // "Om Namo Bhagavate Vasudevaya" & "Shriman Narayan Narayan Hari Hari" route to Lord Vishnu
  if (rawHas(/\b(namo\s*bhagavate\s*vasudevaya|shriman\s*narayan\w*|narayan\w*\s*hari\s*hari)\b/) && !rawHas(/\b(hare\s*krishna|govinda|murari|damodara|kunj\s*bihari|kleem)\b/)) {
    if (deityId === 'vishnu') score += 36;
    if (deityId === 'krishna') score = 0;
  }
  // Lakshmi / Saraswati / Shani / Rama / Krishna major prayers
  if (deityId === 'lakshmi' && rawHas(/\b(jai\s*lakshmi\s*mata|namastestu\s*mahamaye|kanakadhara|hiranyavarnam|sri\s*suktam)\b/)) {
    score += 30;
  }
  if (deityId === 'krishna' && rawHas(/\b(kunj\s*bihari|adharam\s*madhuram|achyutam\s*keshavam|banshi\s*shobhit|govindam\s*adi)\b/)) {
    score += 30;
  }
  if (deityId === 'rama' && rawHas(/\b(kripalu\s*bhajman|charitam\s*raghunath|ramayan\s*ji\s*ki|raghubir\s*bhakt)\b/)) {
    score += 30;
  }
  // Shukra Navagraha verse mentions "Paramam Gurum" — keep with Shukra, not Guru!
  if (deityId === 'shukra' && rawHas(/\b(hima\s*kunda|mrinalabham|daityanam|bhargavam)\b/)) {
    score += 28;
  }
  if (deityId === 'brihaspati' && rawHas(/\b(hima\s*kunda|daityanam|bhargavam)\b/)) {
    score = 0;
  }

  // Suppress generic "ram" inside "shram", "dram", "bram", "kram", "hram" etc.
  if (deityId === 'rama' && rawTokens.length <= 4 && has(/\b(shram|sram|dram|bram|kram|hram|pram|gram|bhram)\b/) && !has(/\b(ramaya|raghupati|raghav|sitaram|ramachandra)\b/)) {
    score *= 0.25;
  }

  return score;
}

/**
 * Primary matching entrypoint across all built-in + custom deities.
 */
export function matchMantraToDeity(transcript, deities) {
  const raw = String(transcript || '').trim();
  if (!raw) return null;

  const rawLower = raw.toLowerCase();
  const normalized = normalizeChantText(raw);
  const rawTokens = getRawTokens(raw);
  const tokens = normalized.split(' ').filter((t) => t.length >= 2);
  const inputDistTokens = getDistinctiveTokens(normalized);

  let best = null;

  for (const deity of deities) {
    let score = 0;
    let matchedToken = '';
    let bestMantra = null;
    let bestMantraScore = 0;

    // Stage 1 & 2: Score every researched canonical mantra for this deity
    const canonicalList = deity.mantras || getMantrasForDeity(deity.id);
    for (const mantra of canonicalList) {
      const mScore = scoreCanonicalMantra(rawLower, normalized, inputDistTokens, mantra);
      if (mScore > bestMantraScore) {
        bestMantraScore = mScore;
        bestMantra = mantra;
      }
    }
    if (bestMantraScore > 0) {
      score += bestMantraScore;
      matchedToken = bestMantra.type || bestMantra.text;
    }

    // Legacy phrase list boost (catches STT misspellings like "han uma te", "om rang rahave")
    for (const phrase of deity.phrases || []) {
      const pRaw = phrase.toLowerCase();
      const pNorm = normalizeChantText(phrase);
      if (rawLower.includes(pRaw) || (pNorm.length > 3 && normalized.includes(pNorm))) {
        score = Math.max(score, 26) + 4;
        if (!matchedToken) matchedToken = phrase;
      }
    }

    // Deity base name check (helpful for custom deities too)
    const cleanName = normalizeChantText(
      deity.name.replace(/\b(lord|goddess|maa|shri|sri|devi|dev|yellow|green|white|protector|wisdom|bodhisattva|buddha)\b/gi, '')
    );
    if (cleanName.length >= 4 && normalized.includes(cleanName)) {
      score += 14;
      if (!matchedToken) matchedToken = deity.name;
    }

    // Stage 4: Strict whole-word keywords + 2/3-word split joins + guarded fuzzy matching
    for (const kw of deity.keywords || []) {
      const kwNorm = normalizeChantText(kw.word);
      const kwRaw = kw.word.toLowerCase();
      const weight = kw.weight || 10;
      const isIndicOrTibetan = /[\u0900-\u0FFF]/.test(kwRaw);

      if (rawTokens.includes(kwRaw)) {
        score += weight;
        if (!matchedToken) matchedToken = kw.word;
        continue;
      }

      if ((isIndicOrTibetan && kwRaw.length >= 3 && rawLower.includes(kwRaw)) ||
          (!isIndicOrTibetan && kwNorm.length >= 7 && normalized.includes(kwNorm))) {
        score += weight * 0.94;
        if (!matchedToken) matchedToken = kw.word;
        continue;
      }

      if (tokens.includes(kwNorm)) {
        score += weight * 0.92;
        if (!matchedToken) matchedToken = kw.word;
        continue;
      }

      if (kwNorm.length >= 5) {
        let joinedHit = false;
        for (let i = 0; i < rawTokens.length - 1; i++) {
          const j2 = normalizeChantText(rawTokens[i] + rawTokens[i + 1]);
          if (j2 === kwNorm || (Math.abs(j2.length - kwNorm.length) <= 1 && similarity(j2, kwNorm) >= 0.84)) {
            score += weight * 0.92;
            if (!matchedToken) matchedToken = kw.word;
            joinedHit = true;
            break;
          }
          if (i < rawTokens.length - 2) {
            const j3 = normalizeChantText(rawTokens[i] + rawTokens[i + 1] + rawTokens[i + 2]);
            if (j3 === kwNorm || (Math.abs(j3.length - kwNorm.length) <= 1 && similarity(j3, kwNorm) >= 0.85)) {
              score += weight * 0.92;
              if (!matchedToken) matchedToken = kw.word;
              joinedHit = true;
              break;
            }
          }
        }
        if (joinedHit) continue;
      }

      if (kwNorm.length >= 5) {
        let maxSim = 0;
        for (const tok of tokens) {
          if (Math.abs(tok.length - kwNorm.length) > 2) continue;
          const sim = similarity(tok, kwNorm);
          if (sim > maxSim) maxSim = sim;
        }
        if (maxSim >= 0.78) {
          score += weight * maxSim * 0.85;
          if (!matchedToken) matchedToken = kw.word;
        }
      }
    }

    // Stage 4b: Visualization-first Dhyana aliases & intent tags (regional saints -> closest archetype)
    let mappedFromAlias = false;
    for (const alias of deity.aliases || []) {
      const aRaw = alias.toLowerCase();
      const aNorm = normalizeChantText(alias);
      if (aRaw.length >= 3 && (rawLower.includes(aRaw) || (aNorm.length >= 4 && normalized.includes(aNorm)))) {
        score = Math.max(score, 18) + 3;
        if (!matchedToken) matchedToken = alias;
        if (!deity.name.toLowerCase().includes(aRaw) && !aRaw.includes(deity.id.replace(/_/g, ' '))) {
          mappedFromAlias = true;
        }
      }
    }
    for (const tag of deity.intent_tags || []) {
      const tRaw = tag.toLowerCase();
      if (tRaw.length >= 4 && rawLower.includes(tRaw)) {
        score += 7;
        if (!matchedToken) matchedToken = tag;
        mappedFromAlias = true;
      }
    }

    // Stage 5: Explicit disambiguation rules
    score = applyDisambiguationBoosts(rawLower, normalized, rawTokens, deity.id, score);

    if (score > 0 && (!best || score > best.score)) {
      best = {
        deity,
        score,
        matchedToken,
        mappedFromAlias,
        matchedMantra: bestMantra || (canonicalList[0] || null)
      };
    }
  }

  if (!best || best.score < 6.5) return null;
  const confidence = Math.min(99, Math.round(55 + (best.score / 32) * 44));
  return {
    deity: best.deity,
    matchedMantra: best.matchedMantra,
    score: best.score,
    confidence,
    matchedToken: best.matchedToken,
    mapped_from_alias: Boolean(best.mappedFromAlias)
  };
}

/**
 * Score an array of alternative speech transcripts and return the strongest match.
 */
export function matchBestCandidate(candidates, deities) {
  let best = null;
  for (const text of candidates || []) {
    const res = matchMantraToDeity(text, deities);
    if (res && (!best || res.score > best.score)) {
      best = { ...res, transcript: text };
    }
  }
  return best;
}
