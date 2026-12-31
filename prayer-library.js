/**
 * Complete Popular Prayers Library (prayer-library.js)
 *
 * Every prayer shown in the Prayer overlay is a COMPLETE, authentic bilingual
 * prayer/mantra (English transliteration + Devanagari/Gurmukhi) — no truncated
 * excerpts disguised as full scriptures.
 *
 * Voice matching for long multi-chapter scriptures (Sundarkand, Sahasranama,
 * Japji Sahib, etc.) remains fully active in mantra-library.js / matcher.js.
 */

import { HANUMAN_PRAYERS } from './prayers/hanuman.js?v=65';
import { SHIVA_PRAYERS } from './prayers/shiva.js?v=65';
import { GANESHA_PRAYERS } from './prayers/ganesha.js?v=65';
import { VISHNU_KRISHNA_RAMA_PRAYERS } from './prayers/vishnu-krishna-rama.js?v=65';
import { DEVI_PRAYERS } from './prayers/devi.js?v=65';
import { BHAIRAV_NAVAGRAHA_SAINTS_PRAYERS } from './prayers/bhairav-navagraha-saints.js?v=65';

export const MAX_PRAYERS_PER_DEITY = 5;

const COMPLETE_CURATED_BY_DEITY = {
  hanuman: HANUMAN_PRAYERS,
  shiva: SHIVA_PRAYERS,
  ganesha: GANESHA_PRAYERS,
  ...VISHNU_KRISHNA_RAMA_PRAYERS,
  ...DEVI_PRAYERS,
  ...BHAIRAV_NAVAGRAHA_SAINTS_PRAYERS
};

// Complete standalone short prayers/stotrams for remaining deities
export const STANDALONE_PRAYERS = {
  batuk_bhairav: {
    tabLabel: 'Apad Uddharana',
    title: 'Batuk Bhairav Apad Uddharana Mantra',
    nativeTitle: 'बटुक भैरव आपदुद्धारण मंत्र',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Om Hreem Batukaya Apad Uddharanaya
Kuru Kuru Batukaya Hreem Om

Karala Danda Dharine Karala Kala Rupine
Trishula Damaru Dhara Namostu Batukaya Te

Om Batuk Bhairavaya Namaha`,
    native: `ॐ ह्रीं बटुकाय आपदुद्धारणाय
कुरु कुरु बटुकाय ह्रीं ॐ॥

कराल दण्ड धारिणे कराल काल रूपिणे।
त्रिशूल डमरू धरा नमोऽस्तु बटुकाय ते॥

ॐ बटुक भैरवाय नमः॥`
  },
  chandra: {
    tabLabel: 'Stotram',
    title: 'Chandra Navagraha Stotram',
    nativeTitle: 'चन्द्र नवग्रह स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Dadhi Shankha Tusharabham
Kshirodarnava Sambhavam
Namami Shashinam Somam
Shambhor Mukuta Bhushanam

Om Shram Shreem Shraum Sah Chandraya Namaha
Om Som Somaya Namaha`,
    native: `दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम्।
नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम्॥

ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः॥
ॐ सों सोमाय नमः॥`
  },
  mangala: {
    tabLabel: 'Stotram',
    title: 'Mangala Navagraha Stotram',
    nativeTitle: 'मंगल नवग्रह स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Dharani Garbha Sambhutam
Vidyut Kanti Samaprabham
Kumaram Shakti Hastam Tam
Mangalam Pranamamyaham

Om Kram Kreem Kraum Sah Bhaumaya Namaha
Om Mam Mangalaya Namaha`,
    native: `धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम्।
कुमारं शक्तिहस्तं तं मङ्गलं प्रणमाम्यहम्॥

ॐ क्रां क्रीं क्रौं सः भौमाय नमः॥
ॐ मं मङ्गलाय नमः॥`
  },
  budha: {
    tabLabel: 'Stotram',
    title: 'Budha Navagraha Stotram',
    nativeTitle: 'बुध नवग्रह स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Priyangu Kalika Shyamam
Rupenapratimam Budham
Saumyam Saumya Gunopetam
Tam Budham Pranamamyaham

Om Bram Breem Braum Sah Budhaya Namaha
Om Bum Budhaya Namaha`,
    native: `प्रियङ्गुकलिकाश्यामं रूपेणाप्रतिमं बुधम्।
सौम्यं सौम्यगुणोपेतं तं बुधं प्रणमाम्यहम्॥

ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः॥
ॐ बुं बुधाय नमः॥`
  },
  shukra: {
    tabLabel: 'Stotram',
    title: 'Shukra Navagraha Stotram',
    nativeTitle: 'शुक्र नवग्रह स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Hima Kunda Mrinalabham
Daityanam Paramam Gurum
Sarva Shastra Pravaktaram
Bhargavam Pranamamyaham

Om Dram Dreem Draum Sah Shukraya Namaha
Om Shum Shukraya Namaha`,
    native: `हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम्।
सर्वशास्त्रप्रवक्तारं भार्गवं प्रणमाम्यहम्॥

ॐ द्रां द्रीं द्रौं सः शुक्राय नमः॥
ॐ शुं शुक्राय नमः॥`
  },
  rahu: {
    tabLabel: 'Stotram',
    title: 'Rahu Navagraha Stotram',
    nativeTitle: 'राहु नवग्रह स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Ardhakayam Mahaviryam
Chandraditya Vimardanam
Simhika Garbha Sambhutam
Tam Rahum Pranamamyaham

Om Bhram Bhreem Bhraum Sah Rahave Namaha
Om Rang Rahave Namaha`,
    native: `अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम्।
सिंहिकागर्भसम्भूतं तं राहुं प्रणमाम्यहम्॥

ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः॥
ॐ रां राहवे नमः॥`
  },
  ketu: {
    tabLabel: 'Stotram',
    title: 'Ketu Navagraha Stotram',
    nativeTitle: 'केतु नवग्रह स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Palasha Pushpa Sankasham
Tarakagraha Mastakam
Raudram Raudratmakam Ghoram
Tam Ketum Pranamamyaham

Om Stram Streem Straum Sah Ketave Namaha
Om Kem Ketave Namaha`,
    native: `पलाशपुष्पसंकाशं तारकाग्रहमस्तकम्।
रौद्रं रौद्रात्मकं घोरं तं केतुं प्रणमाम्यहम्॥

ॐ स्त्रां स्त्रीं स्त्रौं सः केतवे नमः॥
ॐ कें केतवे नमः॥`
  },
  harmandir_gurbani: {
    tabLabel: 'Tu Mera Pita',
    title: 'Tu Mera Pita Tu Hai Mera Mata',
    nativeTitle: 'ਤੂ ਮੇਰਾ ਪਿਤਾ ਤੂਹੈ ਮੇਰਾ ਮਾਤਾ',
    nativeLangLabel: 'ਪੰਜਾਬੀ',
    en: `Tu Mera Pita Tu Hai Mera Mata
Tu Mera Bandhap Tu Mera Bhrata
Tu Mera Rakha Sabhni Thai
Ta Bhau Keha Kara Jio`,
    native: `ਤੂ ਮੇਰਾ ਪਿਤਾ ਤੂਹੈ ਮੇਰਾ ਮਾਤਾ ॥
ਤੂ ਮੇਰਾ ਬੰਧਪੁ ਤੂ ਮੇਰਾ ਭ੍ਰਾਤਾ ॥
ਤੂ ਮੇਰਾ ਰਾਖਾ ਸਭਨੀ ਥਾਈ
ਤਾ ਭਉ ਕੇਹਾ ਕਾੜਾ ਜੀਉ ॥`
  },
  sai_baba: {
    tabLabel: 'Sai Invocation',
    title: 'Shirdi Sai Invocation',
    nativeTitle: 'शिरडी साईं प्रार्थना',
    nativeLangLabel: 'हिंदी',
    en: `Om Sai Ram
Sabka Malik Ek
Shraddha aur Saburi

Om Sai Namo Namah
Shri Sai Namo Namah
Jai Jai Sai Namo Namah
Sadguru Sai Namo Namah`,
    native: `ॐ साईं राम
सबका मालिक एक
श्रद्धा और सबूरी

ॐ साईं नमो नमः
श्री साईं नमो नमः
जय जय साईं नमो नमः
सद्गुरु साईं नमो नमः॥`
  },
  neem_karoli_baba: {
    tabLabel: 'Ram Ram',
    title: 'Ram Ram — Grace Anchor',
    nativeTitle: 'नीम करोली बाबा — राम राम',
    nativeLangLabel: 'हिंदी',
    en: `Ram Ram
Sub Ek`,
    native: `राम राम
सब एक`
  },
  meerabai: {
    tabLabel: 'Giridhar Gopal',
    title: 'Mere To Giridhar Gopal',
    nativeTitle: 'मेरे तो गिरिधर गोपाल',
    nativeLangLabel: 'हिंदी',
    en: `Mere To Giridhar Gopal, Doosra Na Koi
Jake Sir Mor Mukut, Mero Pati Soi

Sadhu Sang Baithi Baithi, Lok Laj Khoi
Ansuvan Jal Seench Seench, Prem Bel Boi`,
    native: `मेरे तो गिरिधर गोपाल, दूसरा न कोई।
जाके सिर मोर मुकुट, मेरो पति सोई॥

साधु संग बैठि बैठि, लोक लाज खोई।
अँसुवन जल सींचि सींचि, प्रेम बेल बोई॥`
  },
  sri_m: {
    tabLabel: 'Quiet Oneness',
    title: 'Sri M — Quiet Oneness Anchor',
    nativeTitle: 'श्री एम — मानव एकता एवं ध्यान',
    nativeLangLabel: 'हिंदी',
    en: `Sit quietly with a straight spine.
Take a slow, gentle breath inward and feel the stillness behind every thought.

We are one humanity beneath the same sky.
Om — Peace to all beings.`,
    native: `शांत होकर सीधे बैठें।
धीमी, कोमल श्वास लें और हर विचार के पीछे की निस्तब्धता को अनुभव करें।

एक ही आकाश के नीचे हम सब एक हैं।
ॐ — सभी प्राणियों को शान्ति मिले॥`
  }
};

// Strictly allow ONLY complete standalone mantra/prayer types from mantra-library.js
// (never display 1-line stubs of multi-chapter scriptures like Chalisa/Sahasranama/Saptashati).
const COMPLETE_STANDALONE_LIB_RE = /^(beej|mool|short beej|classical beej|gayatri|.*gayatri|heart mantra|longevity mantra|wisdom mantra|vajra guru|protection mantra|yellow dzambhala|dhan guru nanak|nanak naam|mahavakya|ugram viram|gurudev datta|maha kali|tripura sundari|navarna|gauri mantra|swayamvara parvati|three refuges|pure land)$/i;

function shortLabelForLib(rawType) {
  const s = String(rawType || '').trim();
  if (/gayatri/i.test(s)) return 'Gayatri';
  if (/beej/i.test(s)) return 'Beej Mantra';
  if (/mool/i.test(s)) return 'Mool Mantra';
  if (/vajra guru/i.test(s)) return 'Vajra Guru';
  if (/heart mantra/i.test(s)) return 'Heart Mantra';
  if (/protection/i.test(s)) return 'Protection';
  return s.length <= 16 ? s : s.slice(0, 16);
}

export function getPopularPrayerForDeity(deity) {
  if (!deity) return null;
  if (COMPLETE_CURATED_BY_DEITY[deity.id]?.length) {
    return COMPLETE_CURATED_BY_DEITY[deity.id][0];
  }
  if (STANDALONE_PRAYERS[deity.id]) {
    return STANDALONE_PRAYERS[deity.id];
  }
  const isSikh = deity.category === 'sikh' || deity.isRecitation;
  const isTibetan = deity.category === 'buddhist';
  const nativeScript = (deity.devanagariMantra || deity.sanskritName || '').split('·')[0].trim();
  return {
    title: `${deity.name} Mantra`,
    nativeTitle: deity.sanskritName || deity.name,
    nativeLangLabel: isSikh ? 'ਪੰਜਾਬੀ' : isTibetan ? 'བོད་ཡིག / हिंदी' : 'हिंदी',
    en: deity.primaryMantra,
    native: nativeScript || deity.primaryMantra
  };
}

/**
 * Returns up to 5 COMPLETE popular prayers/mantras for a deity.
 * Never shows truncated excerpts of longer scriptures.
 */
export function getPrayersListForDeity(deity, canonicalMantras = []) {
  if (!deity) return [];

  // 1. Curated 100%-complete prayer sets (Hanuman, Shiva, Ganesha, Vishnu, Krishna, Rama, Devi, Bhairav, etc.)
  if (COMPLETE_CURATED_BY_DEITY[deity.id]?.length) {
    return COMPLETE_CURATED_BY_DEITY[deity.id].slice(0, MAX_PRAYERS_PER_DEITY);
  }

  const isSikh = deity.category === 'sikh' || deity.isRecitation;
  const isTibetan = deity.category === 'buddhist';
  const defaultLangLabel = isSikh ? 'ਪੰਜਾਬੀ' : isTibetan ? 'བོད་ཡིག / हिंदी' : 'हिंदी';

  const items = [];
  const seen = new Set();

  const addItem = (item) => {
    const key = String(item.tabLabel || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!key || seen.has(key) || items.length >= MAX_PRAYERS_PER_DEITY) return;
    seen.add(key);
    items.push(item);
  };

  if (STANDALONE_PRAYERS[deity.id]) {
    addItem({ id: 'main', ...STANDALONE_PRAYERS[deity.id] });
  }

  // Only include genuinely complete standalone mantras (Beej, Mool, Gayatri, etc.)
  if (deity.category !== 'saints') {
    const grouped = new Map();
    for (const m of canonicalMantras) {
      const rawType = String(m.type || '').trim();
      if (!COMPLETE_STANDALONE_LIB_RE.test(rawType)) continue;
      const label = shortLabelForLib(rawType);
      const norm = label.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (seen.has(norm)) continue;
      if (!grouped.has(label)) grouped.set(label, []);
      grouped.get(label).push(m);
    }
    for (const [label, list] of grouped.entries()) {
      addItem({
        id: `lib_${label.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
        tabLabel: label,
        title: `${deity.name} · ${label}`,
        nativeTitle: `${(deity.sanskritName || deity.name).split('·')[0].trim()} · ${label}`,
        nativeLangLabel: defaultLangLabel,
        en: list.map((m) => m.text).filter(Boolean).join('\n\n'),
        native: list.map((m) => m.devanagari || m.text).filter(Boolean).join('\n\n')
      });
    }
  }

  if (!items.length) {
    addItem({ id: 'fallback', tabLabel: 'Mantra', ...getPopularPrayerForDeity(deity) });
  }
  return items.slice(0, MAX_PRAYERS_PER_DEITY);
}
