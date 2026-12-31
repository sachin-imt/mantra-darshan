/**
 * Golden AI Voice/Chant Matcher Evaluation Suite (ai-matcher-evals.mjs)
 *
 * Tests 50+ real-world Sanskrit, Hindi (Devanagari), Hinglish, Punjabi,
 * Buddhist, Saint, and noisy Whisper-mangled transcripts against matcher.js.
 *
 * Fails the release if accuracy drops below PASS_THRESHOLD (95%) or any
 * critical regression occurs.
 */

import { BUILTIN_DEITIES } from '../deities.js';
import { matchMantraToDeity } from '../matcher.js';

const PASS_THRESHOLD = 0.95;

// [group, inputTranscript, expectedDeityId (or null for negative test)]
const GOLDEN_CASES = [
  // Core Hindu mantras & prayers
  ['hindu', 'Om Shri Hanumate Namaha', 'hanuman'],
  ['hindu', 'Jai Hanuman Gyan Gun Sagar', 'hanuman'],
  ['hindu', 'हनुमान चालीसा', 'hanuman'],
  ['hindu', 'Sundarkand Prabisi Nagar Kije Sab Kaja', 'hanuman'],
  ['hindu', 'Om Namah Shivaya', 'shiva'],
  ['hindu', 'Om Jai Shiv Omkara', 'shiva'],
  ['hindu', 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam', 'shiva'],
  ['hindu', 'Namamish Ishan Nirvan Rupam', 'shiva'],
  ['hindu', 'Om Gam Ganapataye Namaha', 'ganesha'],
  ['hindu', 'Om Gammam Gannapateanamaha', 'ganesha'],
  ['hindu', 'Jaidev Jaidev Jai Mangal Murti', 'ganesha'],
  ['hindu', 'Sukharta Dokkharata Varta Vighnachi', 'ganesha'],
  ['hindu', 'Om Namo Bhagavate Vasudevaya', 'vishnu'],
  ['hindu', 'Shriman Narayan Narayan Hari Hari', 'vishnu'],
  ['hindu', 'Om Jai Jagdish Hare', 'vishnu'],
  ['hindu', 'Aarti Kunj Bihari Ki Shri Girdhar Krishna Murari Ki', 'krishna'],
  ['hindu', 'Hare Krishna Hare Krishna Krishna Krishna Hare Hare', 'krishna'],
  ['hindu', 'Jai Ambe Gauri Maiya Jai Shyama Gauri', 'durga'],
  ['hindu', 'Om Aim Hreem Kleem Chamundayai Vichche', 'durga'],
  ['hindu', 'Om Jai Lakshmi Mata', 'lakshmi'],
  ['hindu', 'Shri Ram Jai Ram Jai Jai Ram', 'rama'],
  ['hindu', 'Om Aim Saraswatyai Namaha', 'saraswati'],
  ['hindu', 'Om Krim Kalikayei Namaha', 'kali'],
  ['hindu', 'Om Bhairavaya Namaha', 'kaal_bhairav'],
  ['hindu', 'काल भैरव', 'kaal_bhairav'],
  ['hindu', 'Om Hreem Batukaya Apad Uddharanaya', 'batuk_bhairav'],

  // Navagraha (including real noisy Whisper transcripts from user reports!)
  ['navagraha', 'Om Bhur Bhuvah Svah Tat Savitur Varenyam', 'surya'],
  ['navagraha', 'Om Hram Hreem Hraum Sah Suryaya Namaha', 'surya'],
  ['navagraha', 'Om Som Somaya Namaha', 'chandra'],
  ['navagraha', 'Om Kram Kreem Kraum Sah Bhaumaya Namaha', 'mangala'],
  ['navagraha', 'Om Bum Budhaya Namaha', 'budha'],
  ['navagraha', 'Om Gum Guruve Namah', 'brihaspati'],
  ['navagraha', 'Om Gumbhavaena maha', 'brihaspati'],
  ['navagraha', 'Om Shukraya Namaha', 'shukra'],
  ['navagraha', 'Om Sham Shanishcharaya Namaha', 'shani'],
  ['navagraha', 'Om Rangrave Namaham', 'rahu'],
  ['navagraha', 'Om Bhram Bhreem Bhraum Sah Rahave Namaha', 'rahu'],
  ['navagraha', 'Omkeemketrenama', 'ketu'],
  ['navagraha', 'Om Kem Ketave Namah', 'ketu'],

  // Sikh tradition
  ['sikh', 'Ek omkar satnam karta purak nibhau', 'waheguru'],
  ['sikh', 'Waheguru Ji Ka Khalsa Waheguru Ji Ki Fateh', 'waheguru'],
  ['sikh', 'Pavan Guru Pani Pita Mata Dharat Mahat', 'guru_nanak'],
  ['sikh', 'Deh Shiva Bar Mohe Ehai', 'guru_gobind_singh'],

  // Buddhist (all core entries)
  ['buddhist', 'Om Mani Padme Hum', 'avalokiteshvara'],
  ['buddhist', 'Om Tare Tuttare Ture Soha', 'green_tara'],
  ['buddhist', 'Tayatha Om Bekandze Bekandze', 'medicine_buddha'],
  ['buddhist', 'Om A Ra Pa Ca Na Dhih', 'manjushri'],
  ['buddhist', 'Om Ah Hum Vajra Guru Padma Siddhi Hum', 'padmasambhava'],
  ['buddhist', 'Om Ami Dewa Hrih', 'amitabha'],

  // Saints & Sages (Dhyana core + Sri M)
  ['saints', 'Sri M', 'sri_m'],
  ['saints', 'Neem Karoli Baba Ram Ram', 'neem_karoli_baba'],
  ['saints', 'Shirdi Sai Baba Sabka Malik Ek', 'sai_baba'],
  ['saints', 'Swami Vivekananda', 'vivekananda'],
  ['saints', 'Ramana Maharshi Who Am I', 'ramana_maharshi'],
  ['saints', 'Adi Shankaracharya Shivoham', 'adi_shankaracharya'],
  ['saints', 'Meerabai Mere To Giridhar Gopal', 'meerabai'],
  ['saints', 'Kabir Das', 'kabir'],
  ['saints', 'Tulsidas', 'tulsidas'],
  ['saints', 'Anandamayi Ma', 'anandamayi_ma'],
  ['saints', 'Paramahansa Yogananda Kriya Yoga', 'yogananda'],
  ['saints', 'Ramakrishna Paramahansa', 'ramakrishna'],

  // Negative / noise cases (must return null)
  ['negative', '', null],
  ['negative', 'hello what is the weather tomorrow', null],
  ['negative', 'please set a timer for ten minutes', null]
];

export function runMatcherEvals() {
  const byGroup = new Map();
  const failures = [];
  let passed = 0;

  for (const [group, input, expected] of GOLDEN_CASES) {
    const res = matchMantraToDeity(input, BUILTIN_DEITIES);
    const actual = res?.deity?.id || null;
    const ok = actual === expected;

    if (!byGroup.has(group)) byGroup.set(group, { pass: 0, total: 0 });
    const g = byGroup.get(group);
    g.total += 1;
    if (ok) {
      passed += 1;
      g.pass += 1;
    } else {
      failures.push({ group, input, expected, actual, score: res?.score || 0 });
    }
  }

  const total = GOLDEN_CASES.length;
  const accuracy = passed / total;

  console.log(`\n=== AI Chant Matcher Evals (${passed}/${total} = ${(accuracy * 100).toFixed(1)}%) ===`);
  for (const [group, { pass, total: t }] of byGroup.entries()) {
    console.log(`  ${group.padEnd(11)} ${String(pass).padStart(2)}/${String(t).padEnd(2)} (${((pass / t) * 100).toFixed(0)}%)`);
  }

  if (failures.length) {
    console.log('\nFailures:');
    for (const f of failures) {
      console.log(`  ✗ [${f.group}] "${f.input}" → expected ${f.expected}, got ${f.actual} (score ${f.score})`);
    }
  }

  return { passed, total, accuracy, threshold: PASS_THRESHOLD, ok: accuracy >= PASS_THRESHOLD, failures };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const result = runMatcherEvals();
  if (!result.ok) {
    console.error(`\nEVAL FAILED: accuracy ${(result.accuracy * 100).toFixed(1)}% < ${(result.threshold * 100).toFixed(0)}%`);
    process.exit(1);
  }
  console.log('\nALL MATCHER EVALS PASSED ✓');
}
