/**
 * Visualization-First Saints & Gurus Core Dataset (dhyana-core.js)
 *
 * Strictly 12 high-recognition archetypes for calm, eye-closed meditation (dhyana).
 * Each entry provides:
 *  - id, name, devanagari
 *  - aliases (English / Hinglish / Devanagari / regional saint mappings)
 *  - intent_tags (emotional / inner-state triggers)
 *  - anchor_phrase (short mantra or breath anchor)
 *  - visualization_cue (concise calm sensory cue in Hindi Devanagari, <20 words)
 */

export const DHYANA_CORE = [
  {
    id: 'vivekananda',
    name: 'Swami Vivekananda',
    devanagari: 'स्वामी विवेकानन्द',
    aliases: [
      'vivekananda', 'vivekanand', 'swami vivekananda', 'swami vivekanand', 'narendranath',
      'विवेकानन्द', 'विवेकानंद', 'स्वामी जी', 'नरेंद्रनाथ', 'swamiji strength', 'sri aurobindo'
    ],
    intent_tags: ['strength', 'karma yoga', 'courage', 'fearlessness', 'confidence', 'youth', 'purpose', 'himmat', 'shakti'],
    anchor_phrase: 'उत्तिष्ठत जाग्रत — शक्ति मेरे भीतर है',
    visualization_cue: 'आँखें बंद करें; भगवा वस्त्रों में तेजस्वी, शांत और अडिग मुद्रा में विवेकानन्द जी का ध्यान करें।'
  },
  {
    id: 'yogananda',
    name: 'Paramahansa Yogananda',
    devanagari: 'परमहंस योगानन्द',
    aliases: [
      'yogananda', 'yoganand', 'paramahansa yogananda', 'autobiography of a yogi', 'kriya yoga',
      'lahiri mahasaya', 'yukteswar', 'परमहंस योगानन्द', 'योगानंद', 'क्रिया योग', 'लाहिड़ी महाशय'
    ],
    intent_tags: ['kriya yoga', 'inner light', 'ajna chakra', 'breath', 'third eye', 'prakash', 'dhyana', 'calm focus'],
    anchor_phrase: 'ॐ — भीतर शांत प्रकाश है',
    visualization_cue: 'आज्ञा चक्र पर सुनहरी रोशनी देखें; मुस्कुराते शांत योगानन्द जी के साथ गहरी साँस लें।'
  },
  {
    id: 'ramana_maharshi',
    name: 'Sri Ramana Maharshi',
    devanagari: 'श्री रमण महर्षि',
    aliases: [
      'ramana', 'ramana maharshi', 'raman maharshi', 'sri ramana', 'arunachala', 'who am i',
      'koham', 'nisargadatta', 'nisargadatta maharaj', 'papaji', 'श्री रमण महर्षि', 'रमण महर्षि', 'अरुणाचल', 'कोऽहम्'
    ],
    intent_tags: ['who am i', 'stillness', 'silence', 'self inquiry', 'advaita', 'maun', 'shanti', 'mental clutter'],
    anchor_phrase: 'मैं कौन हूँ — मौन में ठहरें',
    visualization_cue: 'अरुणाचल पहाड़ी की शांति में, रमण महर्षि की स्थिर करुणामयी दृष्टि में मन को विलीन करें।'
  },
  {
    id: 'neem_karoli_baba',
    name: 'Neem Karoli Baba',
    devanagari: 'नीम करोली बाबा',
    aliases: [
      'neem karoli baba', 'neeb karori baba', 'neem karoli', 'maharajji', 'maharaj ji', 'kainchi dham',
      'kambal wale baba', 'sub ek', 'ram dass', 'premanand ji', 'devraha baba',
      'नीम करोली बाबा', 'कैंची धाम', 'महाराज जी', 'कंबल वाले बाबा'
    ],
    intent_tags: ['blanket', 'ram ram', 'hanuman', 'grace', 'kripa', 'service', 'seva', 'devotion', 'comfort', 'unconditional love'],
    anchor_phrase: 'राम राम — सब एक है',
    visualization_cue: 'कंबल ओढ़े, कोमल मुस्कान लिए नीम करोली बाबा की करुणामयी कृपा को हृदय में अनुभव करें।'
  },
  {
    id: 'anandamayi_ma',
    name: 'Anandamayi Ma',
    devanagari: 'श्री आनन्दमयी माँ',
    aliases: [
      'anandamayi ma', 'anandamayi maa', 'anandmayi ma', 'anandamayi', 'sarada devi', 'maa sarada',
      'mata amritanandamayi', 'shri anandamayi', 'आनन्दमयी माँ', 'आनंदमयी माँ', 'शारदा देवी'
    ],
    intent_tags: ['surrender', 'quiet peace', 'motherly love', 'samarpan', 'shanti', 'acceptance', 'gentle rest', 'anxiety relief'],
    anchor_phrase: 'हर साँस में समर्पण और शान्ति',
    visualization_cue: 'श्वेत वस्त्रों में, निश्छल मुस्कान लिए आनन्दमयी माँ की शांत छाया में स्वयं को समर्पित करें।'
  },
  {
    id: 'ramakrishna',
    name: 'Ramakrishna Paramahansa',
    devanagari: 'श्री रामकृष्ण परमहंस',
    aliases: [
      'ramakrishna', 'ramakrishna paramahansa', 'shri ramakrishna', 'thakur ramakrishna', 'dakshineshwar',
      'joto mot toto poth', 'रामकृष्ण परमहंस', 'श्री रामकृष्ण', 'दक्षिणेश्वर', 'ठाकुर'
    ],
    intent_tags: ['kali', 'samadhi', 'harmony', 'unity', 'bhakti', 'childlike faith', 'all paths one'],
    anchor_phrase: 'माँ — सर्वत्र एक ही ईश्वर है',
    visualization_cue: 'दक्षिणेश्वर के शांत आँगन में, भाव-समाधि में लीन श्री रामकृष्ण की स्नेहिल मुस्कान देखें।'
  },
  {
    id: 'sai_baba',
    name: 'Shirdi Sai Baba',
    devanagari: 'शिरडी साईं बाबा',
    aliases: [
      'sai baba', 'shirdi sai baba', 'shirdi sai', 'om sai ram', 'sai ram', 'sainath',
      'sabka malik ek', 'shraddha saburi', 'dhuni', 'shirdi', 'gajanan maharaj', 'swami samarth',
      'शिरडी साईं बाबा', 'साईं राम', 'धूनी', 'श्रद्धा सबूरी'
    ],
    intent_tags: ['dhuni', 'sabka malik ek', 'reassurance', 'patience', 'saburi', 'faith', 'shraddha', 'seva', 'protection', 'bharosa'],
    anchor_phrase: 'ॐ साईं राम — सबका मालिक एक',
    visualization_cue: 'धूनी की हल्की ऊष्मा और सुगंध में, आशीर्वाद देते हुए शिरडी साईं बाबा का कोमल रूप देखें।'
  },
  {
    id: 'tulsidas',
    name: 'Tulsidas',
    devanagari: 'गोस्वामी तुलसीदास',
    aliases: [
      'tulsidas', 'tulsi das', 'goswami tulsidas', 'tulsidas ji', 'ramcharitmanas', 'valmiki',
      'तुलसीदास', 'गोस्वामी तुलसीदास', 'रामचरितमानस'
    ],
    intent_tags: ['hanuman chalisa', 'ram bhakti', 'devotion', 'storytelling', 'humility', 'sita ram', 'bhakti'],
    anchor_phrase: 'सीता राम — हृदय में भक्ति',
    visualization_cue: 'गंगा तट पर दीप की लौ में, भक्ति-भाव से रामचरितमानस लिखते तुलसीदास जी को निहारें।'
  },
  {
    id: 'kabir',
    name: 'Kabir Das',
    devanagari: 'सन्त कबीर दास',
    aliases: [
      'kabir', 'kabir das', 'sant kabir', 'kabir ke dohe', 'ravidas', 'raidas', 'bulleh shah', 'dadu dayal',
      'सन्त कबीर', 'कबीर दास', 'कबीर के दोहे', 'रविदास'
    ],
    intent_tags: ['direct truth', 'ego release', 'simplicity', 'nirguna', 'dohe', 'satya', 'detachment', 'ahankar mukti'],
    anchor_phrase: 'सब कुछ भीतर ही है — सहज रहें',
    visualization_cue: 'करघे की लय जैसी शांत साँस में, निर्मल और निरहंकार कबीर की सहज उपस्थिति अनुभव करें।'
  },
  {
    id: 'meerabai',
    name: 'Meerabai',
    devanagari: 'सन्त मीराबाई',
    aliases: [
      'meerabai', 'mirabai', 'meera bai', 'mira bai', 'meera', 'mira', 'andal', 'akka mahadevi',
      'mere to giridhar gopal', 'मीराबाई', 'सन्त मीराबाई', 'गिरिधर गोपाल'
    ],
    intent_tags: ['devotional longing', 'krishna', 'prem', 'music', 'bhajan', 'unshakable love', 'heart opening'],
    anchor_phrase: 'राधे कृष्ण — प्रेम और समर्पण',
    visualization_cue: 'चाँदनी रात में एकतारे के कोमल स्वर संग, प्रेममग्न मीराबाई की भक्ति को हृदय में महसूस करें।'
  },
  {
    id: 'adi_shankaracharya',
    name: 'Adi Shankaracharya',
    devanagari: 'आदि शङ्कराचार्य',
    aliases: [
      'adi shankaracharya', 'shankaracharya', 'adi shankara', 'shankara', 'shivoham', 'nirvana shatakam',
      'advaita', 'aham brahmasmi', 'gaudapada', 'mandana mishra', 'आदि शङ्कराचार्य', 'शंकराचार्य', 'शिवोहम्', 'अद्वैत'
    ],
    intent_tags: ['shivoham', 'advaita', 'non-duality', 'jnana', 'clarity', 'witness', 'pure awareness', 'gyan'],
    anchor_phrase: 'शिवोऽहम् — मैं शुद्ध चैतन्य हूँ',
    visualization_cue: 'श्वेत प्रकाश से घिरे, शांत और प्रखर ज्ञानी आदि शङ्कराचार्य के निर्मल स्वरूप का ध्यान करें।'
  },
  {
    id: 'varkari_saints',
    name: 'Sant Dnyaneshwar & Sant Tukaram',
    devanagari: 'सन्त ज्ञानेश्वर एवं तुकाराम',
    aliases: [
      'sant dnyaneshwar', 'sant tukaram', 'dnyaneshwar', 'jnaneshwar', 'tukaram', 'gyanba tukaram',
      'vitthal', 'pandharpur', 'abhanga', 'varkari', 'namdev', 'eknath', 'chokhamela',
      'ज्ञानेश्वर', 'तुकाराम', 'विठ्ठल', 'पंढरपुर', 'अभंग'
    ],
    intent_tags: ['vitthal', 'abhanga', 'community', 'humble service', 'devotion', 'pilgrimage', 'marathi bhakti'],
    anchor_phrase: 'विठ्ठल विठ्ठल — सरल प्रेम और सेवा',
    visualization_cue: 'पंढरपुर के शांत आकाश तले, ताल-मृदंग की गूँज संग विट्ठल भक्ति में लीन संतों को देखें।'
  },
  {
    id: 'sri_m',
    name: 'Sri M',
    devanagari: 'श्री एम (मधुकरनाथ)',
    aliases: [
      'sri m', 'shri m', 'mumtaz ali', 'mumtaz ali khan', 'madhukarnath', 'madhukar nath',
      'satsang foundation', 'maheshwarnath babaji', 'babaji', 'himalayan master',
      'apprenticed to a himalayan master', 'walk of hope', 'श्री एम', 'मधुकरनाथ', 'सत्संग फाउंडेशन'
    ],
    intent_tags: ['kriya yoga', 'oneness', 'humanity', 'stillness', 'meditation', 'nath tradition', 'peace', 'inner journey'],
    anchor_phrase: 'ॐ — हम सब एक हैं',
    visualization_cue: 'शांत मुस्कान लिए श्री एम के साथ हिमालय की निर्मल निस्तब्धता में गहरी श्वास लें।'
  }
];

export const DHYANA_BY_ID = Object.fromEntries(DHYANA_CORE.map((entry) => [entry.id, entry]));

export function getDhyanaEntry(id) {
  return DHYANA_BY_ID[id] || null;
}

export function getValidDhyanaIds() {
  return DHYANA_CORE.map((entry) => entry.id);
}
