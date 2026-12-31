/**
 * Extensive Multi-Tradition Sacred Repository & Mantra Comprehension Engine
 *
 * Covers 60 entries across Sacred Traditions & Gurus:
 *  - Hindu Gods & Goddesses (20)
 *  - Bhairav Forms (3): Kaal Bhairav, Batuk Bhairav, Swarna Akarshana Bhairav
 *  - Navagraha — All 9 Planets (9)
 *  - Buddhist / Tibetan Core (4 default) + Advanced (8 toggleable)
 *  - Sikh Core — Ek Onkar & Gurus (3, non-idol visualization)
 *  - Chants & Recitations (1): Gurbani Shabads & Ardas (separate tab)
 *  - Saints & Sages — Visualization-First Dhyana Core (12)
 */

import { DHYANA_BY_ID } from './dhyana-core.js?v=49';
import { BUNDLED_WIKI_ART } from './bundled-wiki-art.js?v=49';

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'hindu', label: 'Hindu' },
  { id: 'bhairav', label: 'Bhairav' },
  { id: 'navagraha', label: 'Navagraha' },
  { id: 'buddhist', label: 'Buddhist / Tibetan' },
  { id: 'sikh', label: 'Sikh Gurus' },
  { id: 'saints', label: 'Saints & Sages' },
  { id: 'recitations', label: 'Chants & Recitations' }
];

export const BUILTIN_DEITIES = [
  // =========================================================================
  // HINDU GODS & GODDESSES (20)
  // =========================================================================
  {
    id: 'hanuman',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Hanuman',
    sanskritName: 'श्री हनुमान',
    primaryMantra: 'Om Shri Hanumate Namaha',
    devanagariMantra: 'ॐ श्री हनुमते नमः',
    accent: '#e87e2d',
    yantra: 'lotus',
    wikiQuery: 'Hanuman painting Indian art',
    sampleChants: ['Om Shri Hanumate Namaha', 'Om Ham Hanumate Namaha', 'Jai Bajrang Bali'],
    images: [
      { src: './assets/deities/hanuman_upload_1.jpg?v=24', caption: 'Seated in Temple Sanctum', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/hanuman_drive_2.jpg?v=24', caption: 'Golden Dawn Namaste', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/hanuman_drive_1.jpg?v=24', caption: 'Journey to Ashoka Vatika', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/hanuman_2.jpg?v=24', caption: 'Serene Dhyana in Saffron Glow', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/hanuman_1.jpg?v=24', caption: 'Bearing Sanjeevani at Sunrise', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'hanumate namaha', 'hanumate namah', 'om ham hanumate', 'om han hanumate', 'om hum hanumate',
      'hanuman they namah', 'han uma te', 'hanu mate', 'om anumate', 'anumate namah', 'hanuman chalisa',
      'jai hanuman', 'jai bajrang bali', 'bajrang bali', 'sankat mochan', 'anjani putra',
      'pavan putra', 'om hanumate', 'shri hanumate', 'हनुमते नमः', 'ॐ हं हनुमते नमः', 'जय हनुमान', 'बजरंग बली'
    ],
    keywords: [
      { word: 'hanumate', weight: 13 }, { word: 'hanuman', weight: 12 }, { word: 'hanumanta', weight: 10 },
      { word: 'anumate', weight: 12 }, { word: 'hanumathi', weight: 12 },
      { word: 'anjaneyaya', weight: 11 }, { word: 'anjaneya', weight: 10 }, { word: 'bajrang', weight: 10 },
      { word: 'bajrangbali', weight: 12 }, { word: 'maruti', weight: 9 }, { word: 'pavanputra', weight: 10 },
      { word: 'kesarinandan', weight: 10 }, { word: 'sankatmochan', weight: 10 }, { word: 'ramdoot', weight: 9 },
      { word: 'mahavir', weight: 7 }, { word: 'हनुमान', weight: 12 }, { word: 'हनुमते', weight: 12 },
      { word: 'आंजनेय', weight: 10 }, { word: 'बजरंग', weight: 10 }, { word: 'मारुति', weight: 9 }
    ]
  },
  {
    id: 'shiva',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Shiva',
    sanskritName: 'भगवान शिव',
    primaryMantra: 'Om Namah Shivaya',
    devanagariMantra: 'ॐ नमः शिवाय',
    accent: '#6fa4d8',
    yantra: 'trishul',
    wikiQuery: 'Shiva meditating Kailash painting',
    sampleChants: ['Om Namah Shivaya', 'Om Tryambakam Yajamahe', 'Har Har Mahadev'],
    images: [
      { src: './assets/deities/shiva_drive_1.jpg?v=24', caption: 'Om Namah Shivaya Cave Dhyana', attribution: 'From Your Drive' },
      { src: './assets/deities/shiva_1.jpg?v=24', caption: 'Meditation on Mount Kailash', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/shiva_2.jpg?v=24', caption: 'Dawn by the Sacred Ganga', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'om namah shivaya', 'om hraum namah shivaya', 'namah shivay', 'namah shiva', 'har har mahadev',
      'om nushwa', 'om nushva', 'om nama shiva', 'om nam shivaya',
      'om tryambakam yajamahe', 'mahamrityunjaya', 'jai bholenath', 'bam bam bhole',
      'नमः शिवाय', 'हर हर महादेव', 'त्र्यम्बकं यजामहे', 'भोलेनाथ'
    ],
    keywords: [
      { word: 'shivaya', weight: 12 }, { word: 'shivay', weight: 12 }, { word: 'shiva', weight: 11 },
      { word: 'shiv', weight: 10 }, { word: 'nushwa', weight: 12 }, { word: 'nushva', weight: 12 },
      { word: 'namashiva', weight: 13 }, { word: 'namshiva', weight: 13 },
      { word: 'mahadev', weight: 12 }, { word: 'mahadeva', weight: 12 },
      { word: 'bholenath', weight: 11 }, { word: 'shankar', weight: 10 }, { word: 'shambho', weight: 11 },
      { word: 'neelkanth', weight: 10 }, { word: 'tryambakam', weight: 12 }, { word: 'rudra', weight: 10 },
      { word: 'rudraya', weight: 10 }, { word: 'maheshwara', weight: 10 }, { word: 'nataraja', weight: 10 },
      { word: 'mrityunjaya', weight: 10 }, { word: 'शिव', weight: 12 }, { word: 'शिवाय', weight: 12 },
      { word: 'महादेव', weight: 12 }, { word: 'शंकर', weight: 10 }, { word: 'रुद्र', weight: 10 }
    ]
  },
  {
    id: 'ganesha',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Ganesha',
    sanskritName: 'श्री गणेश',
    primaryMantra: 'Om Gam Ganapataye Namaha',
    devanagariMantra: 'ॐ गं गणपतये नमः',
    accent: '#e06c58',
    yantra: 'lotus',
    wikiQuery: 'Ganesha Indian painting',
    sampleChants: ['Om Gam Ganapataye Namaha', 'Vakratunda Mahakaya', 'Ganpati Bappa Morya'],
    images: [
      { src: './assets/deities/ganesha_1.jpg?v=24', caption: 'Om Gam Ganapataye Namaha', attribution: 'From Your Drive' }
    ],
    phrases: [
      'gam ganapataye namaha', 'ganapataye namah', 'om gammam gannapateanamaha', 'gannapateanamaha',
      'om gum ganapataye', 'om gum gantapaye', 'gantapaye namah', 'om gammam',
      'jaidev jaidev jai mangal murti', 'jai dev jai dev jai mangal murti', 'jai mangal murti', 'mangal murti',
      'sukharta dokkharata dhyachah vaiknachi', 'sukharta dokkharata', 'sukh karta dukh harta', 'vaiknachi',
      'vakratunda mahakaya', 'ganpati bappa morya', 'shri ganeshaya namaha', 'om ganeshaya',
      'गं गणपतये नमः', 'वक्रतुण्ड महाकाय', 'गणपति बप्पा मोरया', 'जय देव जय देव जय मंगल मूर्ति'
    ],
    keywords: [
      { word: 'ganapataye', weight: 13 }, { word: 'gannapateanamaha', weight: 15 }, { word: 'gannapate', weight: 14 },
      { word: 'gantapaye', weight: 14 }, { word: 'jaidev', weight: 14 }, { word: 'sukharta', weight: 15 },
      { word: 'dokkharata', weight: 15 }, { word: 'vaiknachi', weight: 15 }, { word: 'ganpati', weight: 12 }, { word: 'ganapati', weight: 12 },
      { word: 'ganesha', weight: 12 }, { word: 'ganesh', weight: 11 }, { word: 'ganeshaya', weight: 12 },
      { word: 'vinayaka', weight: 11 }, { word: 'vinayak', weight: 10 }, { word: 'vakratunda', weight: 11 },
      { word: 'vighnaharta', weight: 11 }, { word: 'gajanana', weight: 10 }, { word: 'lambodara', weight: 10 },
      { word: 'ekadanta', weight: 10 }, { word: 'morya', weight: 9 }, { word: 'गणेश', weight: 12 },
      { word: 'गणपतये', weight: 13 }, { word: 'गणपति', weight: 12 }, { word: 'विनायक', weight: 10 }
    ]
  },
  {
    id: 'krishna',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Krishna',
    sanskritName: 'श्री कृष्ण',
    primaryMantra: 'Om Namo Bhagavate Vasudevaya',
    devanagariMantra: 'ॐ नमो भगवते वासुदेवाय',
    accent: '#5d9be6',
    yantra: 'mandala',
    wikiQuery: 'Krishna flute painting Indian miniature',
    sampleChants: ['Om Namo Bhagavate Vasudevaya', 'Hare Krishna Hare Krishna', 'Radhe Krishna'],
    images: [
      { src: './assets/deities/krishna_1.jpg?v=24', caption: 'Flute Melody in Vrindavan', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/krishna_2.jpg?v=24', caption: 'Moonlight on the Yamuna', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'namo bhagavate vasudevaya', 'hare krishna', 'hari krishna', 'radhe krishna',
      'jai shri krishna', 'shri krishna govinda', 'hare murari', 'om kleem krishnaya',
      'नमो भगवते वासुदेवाय', 'हरे कृष्ण', 'जय श्री कृष्ण'
    ],
    keywords: [
      { word: 'krishna', weight: 12 }, { word: 'krishnaya', weight: 12 }, { word: 'vasudevaya', weight: 12 },
      { word: 'vasudeva', weight: 11 }, { word: 'govinda', weight: 11 }, { word: 'govind', weight: 10 },
      { word: 'gopala', weight: 10 }, { word: 'madhava', weight: 10 }, { word: 'keshava', weight: 10 },
      { word: 'murari', weight: 10 }, { word: 'kanha', weight: 10 }, { word: 'shyama', weight: 9 },
      { word: 'muralidhar', weight: 10 }, { word: 'कृष्ण', weight: 12 }, { word: 'वासुदेवाय', weight: 12 },
      { word: 'गोविन्द', weight: 11 }, { word: 'मुरारी', weight: 10 }
    ]
  },
  {
    id: 'durga',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Durga',
    sanskritName: 'माँ दुर्गा',
    primaryMantra: 'Om Dum Durgayei Namaha',
    devanagariMantra: 'ॐ दुं दुर्गायै नमः',
    accent: '#d95353',
    yantra: 'star',
    wikiQuery: 'Durga painting Raja Ravi Varma',
    sampleChants: ['Om Dum Durgayei Namaha', 'Ya Devi Sarva Bhuteshu', 'Jai Mata Di'],
    images: [
      { src: './assets/deities/durga_drive_1.jpg?v=24', caption: 'Himalayan Lion Sanctuary', attribution: 'From Your Drive' },
      { src: './assets/deities/durga_1.jpg?v=24', caption: 'Radiant Compassion of Maa Durga', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/durga_2.jpg?v=24', caption: 'Golden Dawn Above the Peaks', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'dum durgayei namaha', 'om durgayai namah', 'ya devi sarva bhuteshu', 'jai mata di',
      'jai maa durga', 'sarva mangala mangalye', 'दुं दुर्गायै नमः', 'या देवी सर्वभूतेषु', 'जय माता दी'
    ],
    keywords: [
      { word: 'durgayei', weight: 13 }, { word: 'durgayai', weight: 13 }, { word: 'durga', weight: 12 },
      { word: 'durge', weight: 12 }, { word: 'bhavani', weight: 11 }, { word: 'ambika', weight: 11 },
      { word: 'ambe', weight: 10 }, { word: 'chamundaye', weight: 12 }, { word: 'jagadamba', weight: 11 },
      { word: 'navdurga', weight: 11 }, { word: 'devi', weight: 7 }, { word: 'दुर्गा', weight: 12 },
      { word: 'दुर्गायै', weight: 13 }, { word: 'भवानी', weight: 10 }
    ]
  },
  {
    id: 'lakshmi',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Lakshmi',
    sanskritName: 'माँ लक्ष्मी',
    primaryMantra: 'Om Shreem Mahalakshmiyei Namaha',
    devanagariMantra: 'ॐ श्रीं महालक्ष्म्यै नमः',
    accent: '#e8b64d',
    yantra: 'lotus',
    wikiQuery: 'Lakshmi Raja Ravi Varma painting',
    sampleChants: ['Om Shreem Mahalakshmiyei Namaha', 'Jai Maa Lakshmi'],
    images: [
      { src: './assets/deities/lakshmi_1.jpg?v=24', caption: 'Grace Upon the Golden Lotus', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/lakshmi_2.jpg?v=24', caption: 'Morning Temple Light', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'shreem mahalakshmiyei namaha', 'mahalakshmyai namaha', 'lakshmi namaha',
      'jai maa lakshmi', 'श्रीम महालक्ष्म्यै नमः', 'महालक्ष्म्यै नमः', 'जय माँ लक्ष्मी'
    ],
    keywords: [
      { word: 'mahalakshmiyei', weight: 13 }, { word: 'mahalakshmyai', weight: 13 },
      { word: 'mahalakshmi', weight: 12 }, { word: 'lakshmi', weight: 12 }, { word: 'laxmi', weight: 12 },
      { word: 'kamala', weight: 9 }, { word: 'padmavati', weight: 10 }, { word: 'shreem', weight: 9 },
      { word: 'लक्ष्मी', weight: 12 }, { word: 'महालक्ष्म्यै', weight: 13 }, { word: 'श्रीं', weight: 9 }
    ]
  },
  {
    id: 'saraswati',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Saraswati',
    sanskritName: 'माँ सरस्वती',
    primaryMantra: 'Om Aim Saraswatyai Namaha',
    devanagariMantra: 'ॐ ऐं सरस्वत्यै नमः',
    accent: '#dce4ef',
    yantra: 'lotus',
    wikiQuery: 'Saraswati Raja Ravi Varma painting',
    sampleChants: ['Om Aim Saraswatyai Namaha', 'Ya Kundendu Tushara Hara'],
    images: [],
    phrases: [
      'aim saraswatyai namaha', 'saraswati namaha', 'ya kundendu tushara',
      'saraswati vandana', 'ऐं सरस्वत्यै नमः', 'सरस्वती नमः'
    ],
    keywords: [
      { word: 'saraswatyai', weight: 13 }, { word: 'saraswati', weight: 12 }, { word: 'sharada', weight: 10 },
      { word: 'vagdevi', weight: 11 }, { word: 'bharati', weight: 8 }, { word: 'veena', weight: 8 },
      { word: 'kundendu', weight: 10 }, { word: 'सरस्वती', weight: 12 }, { word: 'सरस्वत्यै', weight: 13 }
    ]
  },
  {
    id: 'kali',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Kali',
    sanskritName: 'माँ काली',
    primaryMantra: 'Om Krim Kalikayei Namaha',
    devanagariMantra: 'ॐ क्रीं कालिकायै नमः',
    accent: '#c4455d',
    yantra: 'star',
    wikiQuery: 'Kali painting Kalighat Indian art',
    sampleChants: ['Om Krim Kalikayei Namaha', 'Jai Maa Kali', 'Om Maha Kalikayai Namaha'],
    images: [],
    phrases: [
      'krim kalikayei namaha', 'kalikayai namaha', 'jai maa kali', 'om maha kali',
      'adya shakti', 'क्रीं कालिकायै नमः', 'जय माँ काली'
    ],
    keywords: [
      { word: 'kalikayei', weight: 13 }, { word: 'kalikayai', weight: 13 }, { word: 'kalika', weight: 12 },
      { word: 'mahakali', weight: 13 }, { word: 'kali', weight: 11 }, { word: 'dakshinakali', weight: 12 },
      { word: 'bhadrakali', weight: 12 }, { word: 'krim', weight: 8 }, { word: 'काली', weight: 12 },
      { word: 'कालिकायै', weight: 13 }, { word: 'महाकाली', weight: 13 }
    ]
  },
  {
    id: 'rama',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Rama',
    sanskritName: 'श्री राम',
    primaryMantra: 'Om Shri Ramaya Namaha',
    devanagariMantra: 'ॐ श्री रामाय नमः',
    accent: '#e89d42',
    yantra: 'sun',
    wikiQuery: 'Rama Sita Raja Ravi Varma painting',
    sampleChants: ['Om Shri Ramaya Namaha', 'Shri Ram Jai Ram Jai Jai Ram', 'Jai Shri Ram'],
    images: [
      { src: './assets/deities/rama_1.jpg?v=24', caption: 'Temple Sanctum Darshan', attribution: 'From Your Drive' }
    ],
    phrases: [
      'shri ram jai ram', 'jai shri ram', 'om shri ramaya namaha', 'om ram ramaya namaha',
      'ramaya namah', 'ram ram', 'raghupati raghav raja ram',
      'श्री राम जय राम', 'जय श्री राम', 'ॐ रामाय नमः'
    ],
    keywords: [
      { word: 'ramaya', weight: 13 }, { word: 'rama', weight: 11 }, { word: 'ram', weight: 7 },
      { word: 'raghupati', weight: 11 }, { word: 'raghav', weight: 10 }, { word: 'ramachandra', weight: 12 },
      { word: 'maryada', weight: 9 }, { word: 'sitaram', weight: 11 }, { word: 'राम', weight: 12 },
      { word: 'रामाय', weight: 12 }, { word: 'रघुपति', weight: 11 }
    ]
  },
  {
    id: 'vishnu',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Vishnu',
    sanskritName: 'भगवान विष्णु',
    primaryMantra: 'Om Namo Narayanaya',
    devanagariMantra: 'ॐ नमो नारायणाय',
    accent: '#4e84c9',
    yantra: 'mandala',
    wikiQuery: 'Vishnu Sheshanaga painting Indian art',
    sampleChants: ['Om Namo Narayanaya', 'Om Vishnave Namaha', 'Shantakaram Bhujagashayanam'],
    images: [
      { src: './assets/deities/vishnu_upload_1.jpg?v=24', caption: 'Seated on Sheshanaga', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/vishnu_upload_3.jpg?v=31', caption: 'Cosmic Ocean Sheshanaga', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/vishnu_upload_4.jpg?v=31', caption: 'Adored by Sages in Vaikuntha', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/vishnu_upload_2.jpg?v=31', caption: 'Standing with Chakra & Shankha', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/vishnu_1.jpg?v=24', caption: 'Sheshanaga Cosmic Sanctuary', attribution: 'Uploaded Artwork' }
    ],
    phrases: [
      'om namo narayanaya', 'namo narayana', 'om namo bhagavate vasudevaya', 'namo bhagavate vasudevaya',
      'shriman narayan narayana hari hari', 'shriman narayan', 'narayan narayan hari hari',
      'shantakaram bhujagashayanam', 'om vishnave namaha', 'vishnu sahasranama',
      'नमो नारायणाय', 'विष्णवे नमः', 'ॐ नमो भगवते वासुदेवाय', 'श्रीमन्नारायण नारायण हरि हरि'
    ],
    keywords: [
      { word: 'narayanaya', weight: 13 }, { word: 'narayana', weight: 12 }, { word: 'narayan', weight: 11 },
      { word: 'shriman', weight: 12 }, { word: 'vasudevaya', weight: 13 }, { word: 'bhagavate', weight: 10 },
      { word: 'vishnave', weight: 13 }, { word: 'vishnu', weight: 12 }, { word: 'shantakaram', weight: 11 },
      { word: 'padmanabha', weight: 11 }, { word: 'achyuta', weight: 10 }, { word: 'damodara', weight: 9 },
      { word: 'विष्णु', weight: 12 }, { word: 'नारायण', weight: 12 }, { word: 'नारायणाय', weight: 13 }
    ]
  },
  {
    id: 'brahma',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Brahma',
    sanskritName: 'भगवान ब्रह्मा',
    primaryMantra: 'Om Brahmane Namaha',
    devanagariMantra: 'ॐ ब्रह्मणे नमः',
    accent: '#d89b52',
    yantra: 'lotus',
    wikiQuery: 'Brahma Hindu painting art',
    sampleChants: ['Om Brahmane Namaha', 'Om Vedatmanaya Vidmahe'],
    images: [],
    phrases: ['om brahmane namaha', 'jai brahma dev', 'ब्रह्मणे नमः'],
    keywords: [
      { word: 'brahmane', weight: 13 }, { word: 'brahma', weight: 12 }, { word: 'prajapati', weight: 10 },
      { word: 'chaturmukha', weight: 11 }, { word: 'vedatmanaya', weight: 10 }, { word: 'ब्रह्मा', weight: 12 },
      { word: 'ब्रह्मणे', weight: 13 }
    ]
  },
  {
    id: 'kartikeya',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Kartikeya (Murugan)',
    sanskritName: 'श्री कार्तिकेय',
    primaryMantra: 'Om Saravana Bhavaya Namaha',
    devanagariMantra: 'ॐ शरवण भवाय नमः',
    accent: '#e08938',
    yantra: 'star',
    wikiQuery: 'Kartikeya Murugan painting Indian art',
    sampleChants: ['Om Saravana Bhavaya Namaha', 'Om Skandaya Namaha', 'Om Muruga'],
    images: [],
    phrases: [
      'saravana bhavaya', 'om saravanabhava', 'vel vel muruga', 'om skandaya namaha',
      'शरवण भवाय', 'स्कन्दाय नमः'
    ],
    keywords: [
      { word: 'kartikeya', weight: 12 }, { word: 'murugan', weight: 12 }, { word: 'muruga', weight: 12 },
      { word: 'saravana', weight: 12 }, { word: 'saravanabhava', weight: 13 }, { word: 'skanda', weight: 11 },
      { word: 'subramanya', weight: 12 }, { word: 'shanmukha', weight: 11 }, { word: 'कार्तिकेय', weight: 12 },
      { word: 'मुरुगन', weight: 12 }, { word: 'स्कन्द', weight: 11 }
    ]
  },
  {
    id: 'narasimha',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Narasimha',
    sanskritName: 'श्री नरसिंह',
    primaryMantra: 'Om Namo Bhagavate Narasimhaya',
    devanagariMantra: 'ॐ नमो भगवते नरसिंहाय',
    accent: '#e06e30',
    yantra: 'star',
    wikiQuery: 'Narasimha painting Indian miniature',
    sampleChants: ['Om Namo Bhagavate Narasimhaya', 'Ugram Viram Maha Vishnum'],
    images: [],
    phrases: [
      'ugram viram maha vishnum', 'narasimhaya namaha', 'jai narasimha', 'नरसिंहाय नमः'
    ],
    keywords: [
      { word: 'narasimha', weight: 13 }, { word: 'narasimhaya', weight: 13 }, { word: 'narsingh', weight: 12 },
      { word: 'nrusimha', weight: 12 }, { word: 'ugram', weight: 10 }, { word: 'नरसिंह', weight: 13 }
    ]
  },
  {
    id: 'dattatreya',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lord Dattatreya',
    sanskritName: 'श्री दत्तात्रेय',
    primaryMantra: 'Om Dram Dattatreyaya Namaha',
    devanagariMantra: 'ॐ द्रां दत्तात्रेयाय नमः',
    accent: '#d9a452',
    yantra: 'mandala',
    wikiQuery: 'Dattatreya painting Indian art',
    sampleChants: ['Om Dram Dattatreyaya Namaha', 'Digambara Digambara Shripad Vallabh'],
    images: [],
    phrases: [
      'dram dattatreyaya namaha', 'dattatreyaya namah', 'digambara digambara',
      'jai gurudev datta', 'द्रां दत्तात्रेयाय नमः'
    ],
    keywords: [
      { word: 'dattatreya', weight: 13 }, { word: 'dattatreyaya', weight: 13 }, { word: 'datta', weight: 10 },
      { word: 'avadhoota', weight: 10 }, { word: 'digambara', weight: 9 }, { word: 'दत्तात्रेय', weight: 13 }
    ]
  },
  {
    id: 'parvati',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Parvati',
    sanskritName: 'माँ पार्वती',
    primaryMantra: 'Om Uma Maheswarabhyam Namaha',
    devanagariMantra: 'ॐ उमा महेश्वराभ्यां नमः',
    accent: '#e08d6c',
    yantra: 'lotus',
    wikiQuery: 'Parvati painting Indian miniature',
    sampleChants: ['Om Uma Maheswarabhyam Namaha', 'Om Parvatyai Namaha'],
    images: [
      { src: './assets/deities/parvati_1.jpg?v=24', caption: 'Calm Presence in Temple Glow', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/parvati_2.jpg?v=24', caption: 'Himalayan Morning Lotus', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'om parvatyai namaha', 'om hreem yogini yogeswari', 'swayamvara parvati',
      'uma maheswara', 'jai maa parvati', 'पार्वत्यै नमः'
    ],
    keywords: [
      { word: 'parvati', weight: 12 }, { word: 'parvatyai', weight: 13 }, { word: 'gauri', weight: 11 },
      { word: 'uma', weight: 5 }, { word: 'shailaputri', weight: 10 }, { word: 'पार्वती', weight: 12 },
      { word: 'गौरी', weight: 11 }
    ]
  },
  {
    id: 'radha',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Radha',
    sanskritName: 'श्री राधा',
    primaryMantra: 'Om Hreem Radhikayei Namaha',
    devanagariMantra: 'ॐ ह्रीं राधिकायै नमः',
    accent: '#e38ab0',
    yantra: 'lotus',
    wikiQuery: 'Radha painting Kishangarh miniature',
    sampleChants: ['Radhe Radhe', 'Om Radhikayei Namaha', 'Shri Radha Rani'],
    images: [],
    phrases: [
      'radhe radhe', 'radhikayei namaha', 'om radhayai namaha', 'radhayai namah',
      'jai shri radhe', 'राधे राधे', 'राधिकायै नमः', 'राधायै नमः'
    ],
    keywords: [
      { word: 'radhika', weight: 12 }, { word: 'radhikayei', weight: 13 }, { word: 'radharani', weight: 12 },
      { word: 'radhe', weight: 10 }, { word: 'radha', weight: 11 }, { word: 'राधा', weight: 12 },
      { word: 'राधे', weight: 11 }
    ]
  },
  {
    id: 'gayatri',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Gayatri',
    sanskritName: 'गायत्री माता',
    primaryMantra: 'Om Bhur Bhuvah Svah Tat Savitur Varenyam',
    devanagariMantra: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं',
    accent: '#f0b84e',
    yantra: 'sun',
    wikiQuery: 'Gayatri Devi painting Indian art',
    sampleChants: ['Om Bhur Bhuvah Svah Tat Savitur Varenyam', 'Gayatri Mantra'],
    images: [],
    phrases: [
      'bhur bhuvah svah', 'tat savitur varenyam', 'bhargo devasya dhimahi',
      'dhiyo yo nah prachodayat', 'gayatri mantra', 'भूर्भुवः स्वः', 'तत्सवितुर्वरेण्यं'
    ],
    keywords: [
      { word: 'gayatri', weight: 13 }, { word: 'savitur', weight: 12 }, { word: 'varenyam', weight: 12 },
      { word: 'bhargo', weight: 11 }, { word: 'dhimahi', weight: 11 }, { word: 'prachodayat', weight: 12 },
      { word: 'bhuvah', weight: 10 }, { word: 'गायत्री', weight: 13 }
    ]
  },
  {
    id: 'lalita',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Lalita Tripura Sundari',
    sanskritName: 'ललिता त्रिपुर सुन्दरी',
    primaryMantra: 'Om Aim Hreem Shreem Lalita Ambikayai Namaha',
    devanagariMantra: 'ॐ ऐं ह्रीं श्रीं ललिताम्बिकायै नमः',
    accent: '#d94d7a',
    yantra: 'sriyantra',
    wikiQuery: 'Tripura Sundari Sri Yantra painting',
    sampleChants: ['Om Aim Hreem Shreem Lalita Ambikayai Namaha', 'Lalita Sahasranama'],
    images: [],
    phrases: [
      'tripura sundari', 'lalita sahasranama', 'lalita ambikayai', 'shri vidya',
      'ललिता सहस्रनाम', 'त्रिपुर सुन्दरी'
    ],
    keywords: [
      { word: 'lalita', weight: 12 }, { word: 'lalitambika', weight: 13 }, { word: 'tripurasundari', weight: 13 },
      { word: 'rajarajeshwari', weight: 12 }, { word: 'shodashi', weight: 11 }, { word: 'sriyantra', weight: 11 },
      { word: 'ललिता', weight: 12 }, { word: 'त्रिपुरा', weight: 11 }
    ]
  },
  {
    id: 'annapurna',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Annapurna',
    sanskritName: 'माँ अन्नपूर्णा',
    primaryMantra: 'Om Annapurnaye Namaha',
    devanagariMantra: 'ॐ अन्नपूर्णायै नमः',
    accent: '#e09e48',
    yantra: 'lotus',
    wikiQuery: 'Annapurna goddess painting Indian art',
    sampleChants: ['Om Annapurnaye Namaha', 'Annapurne Sadapurne'],
    images: [],
    phrases: ['annapurne sadapurne', 'annapurnaye namaha', 'अन्नपूर्णायै नमः'],
    keywords: [
      { word: 'annapurna', weight: 13 }, { word: 'annapurne', weight: 13 }, { word: 'annapurnaye', weight: 13 },
      { word: 'sadapurne', weight: 11 }, { word: 'अन्नपूर्णा', weight: 13 }
    ]
  },
  {
    id: 'bagalamukhi',
    category: 'hindu',
    tradition: 'Hindu',
    name: 'Goddess Bagalamukhi',
    sanskritName: 'माँ बगलामुखी',
    primaryMantra: 'Om Hlreem Bagalamukhi Sarva Dushtanam',
    devanagariMantra: 'ॐ ह्लीं बगलामुखि सर्वदुष्टानां',
    accent: '#e8c435',
    yantra: 'star',
    wikiQuery: 'Bagalamukhi goddess painting Indian art',
    sampleChants: ['Om Hlreem Bagalamukhi Sarva Dushtanam', 'Jai Maa Bagalamukhi'],
    images: [],
    phrases: [
      'hlreem bagalamukhi', 'hleem bagalamukhi', 'sarva dushtanam', 'pitambara devi',
      'stambhaya jihvaam', 'बगलामुखि'
    ],
    keywords: [
      { word: 'bagalamukhi', weight: 14 }, { word: 'bagla', weight: 11 }, { word: 'pitambara', weight: 11 },
      { word: 'hlreem', weight: 10 }, { word: 'hleem', weight: 10 }, { word: 'बगलामुखी', weight: 14 }
    ]
  },

  // =========================================================================
  // BHAIRAV FORMS (3)
  // =========================================================================
  {
    id: 'kaal_bhairav',
    category: 'bhairav',
    tradition: 'Hindu / Tantric',
    name: 'Kaal Bhairav',
    sanskritName: 'श्री काल भैरव',
    primaryMantra: 'Om Kaal Bhairavaya Namaha',
    devanagariMantra: 'ॐ काल भैरवाय नमः',
    accent: '#9a4f46',
    yantra: 'trishul',
    wikiQuery: 'Kala Bhairava painting British Museum',
    sampleChants: ['Om Kaal Bhairavaya Namaha', 'Kalabhairava Ashtakam', 'Om Hreem Bhairavaya Namaha'],
    images: [
      { src: './assets/deities/kaal_bhairav_drive_1.jpg?v=24', caption: 'Cosmic Protector with Shvan', attribution: 'From Your Drive' },
      { src: './assets/deities/kaal_bhairav_upload_4.jpg?v=31', caption: 'Flaming Sanctum Guardian', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/kaal_bhairav_upload_5.jpg?v=31', caption: 'Fierce Four-Armed Protector', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/kaal_bhairav_upload_2.jpg?v=31', caption: 'Before the Sacred Lingam', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/kaal_bhairav_upload_1.jpg?v=31', caption: 'Seated with Trishul & Skull Garland', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/kaal_bhairav_upload_3.jpg?v=31', caption: 'With Shvan & Golden Halo', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/kaal_bhairav_1.jpg?v=24', caption: 'Seated in Temple Sanctuary Glow', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'kaal bhairavaya namaha', 'om bhairavaya namaha', 'om bhram bhairavaya', 'kal bhairav',
      'kala bhairava', 'kaal bhairav ashtakam', 'jai kaal bhairav',
      'काल भैरवाय नमः', 'काल भैरव', 'ॐ भैरवाय नमः'
    ],
    keywords: [
      { word: 'kaalbhairav', weight: 14 }, { word: 'kalabhairava', weight: 14 },
      { word: 'bhairavaya', weight: 12 }, { word: 'bhairavay', weight: 12 }, { word: 'bhairava', weight: 11 },
      { word: 'bhairav', weight: 11 }, { word: 'bhrave', weight: 12 }, { word: 'bhairave', weight: 12 },
      { word: 'bherave', weight: 11 }, { word: 'bhairo', weight: 11 }, { word: 'bheru', weight: 10 },
      { word: 'bharava', weight: 10 }, { word: 'byrava', weight: 10 },
      { word: 'kaal', weight: 7 }, { word: 'kashi', weight: 6 }, { word: 'kotwal', weight: 8 },
      { word: 'भैरव', weight: 12 }, { word: 'भैरवाय', weight: 13 }, { word: 'कालभैरव', weight: 14 },
      { word: 'भैरो', weight: 11 }, { word: 'बैरव', weight: 11 }
    ]
  },
  {
    id: 'batuk_bhairav',
    category: 'bhairav',
    tradition: 'Hindu / Tantric',
    name: 'Batuk Bhairav',
    sanskritName: 'श्री बटुक भैरव',
    primaryMantra: 'Om Hreem Batukaya Apad Uddharanaya Kuru Kuru Batukaya Hreem Om',
    devanagariMantra: 'ॐ ह्रीं बटुकाय आपदुद्धारणाय कुरु कुरु बटुकाय ह्रीं ॐ',
    accent: '#c25740',
    yantra: 'trishul',
    wikiQuery: 'Batuka Bhairava sculpture painting',
    sampleChants: ['Om Hreem Batukaya Apad Uddharanaya', 'Om Batuk Bhairavaya Namaha'],
    images: [
      { src: './assets/deities/batuk_bhairav_drive_1.jpg?v=24', caption: 'Youthful Protector with Damaru', attribution: 'From Your Drive' },
      { src: './assets/deities/batuk_bhairav_upload_2.jpg?v=31', caption: 'Child Form in the Himalayas', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/batuk_bhairav_upload_1.jpg?v=31', caption: 'Golden Fire Arch & Shvan', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/batuk_bhairav_1.jpg?v=24', caption: 'Calm Protective Presence', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'batuk bhairav', 'batuka bhairava', 'batuk bhairvaya', 'batuk bharav', 'batuk bhairavaya',
      'batukaya apad uddharanaya', 'kuru kuru batukaya',
      'om hreem batukaya', 'om batuk', 'बटुक भैरव', 'बटुकाय आपदुद्धारणाय'
    ],
    keywords: [
      { word: 'batuk', weight: 14 }, { word: 'batuka', weight: 14 }, { word: 'batukaya', weight: 14 },
      { word: 'batook', weight: 14 }, { word: 'batuck', weight: 13 }, { word: 'butuk', weight: 13 },
      { word: 'vatuk', weight: 13 }, { word: 'vatuka', weight: 13 }, { word: 'uddharanaya', weight: 12 },
      { word: 'apad', weight: 8 }, { word: 'बटुक', weight: 14 }, { word: 'बटुकाय', weight: 14 }
    ]
  },
  {
    id: 'swarna_bhairav',
    category: 'bhairav',
    tradition: 'Hindu / Tantric',
    name: 'Swarna Akarshana Bhairav',
    sanskritName: 'स्वर्णाकर्षण भैरव',
    primaryMantra: 'Om Aim Hreem Shreem Swarna Akarshana Bhairavaya Namaha',
    devanagariMantra: 'ॐ ऐं ह्रीं श्रीं स्वर्णाकर्षण भैरवाय नमः',
    accent: '#d9a43d',
    yantra: 'sriyantra',
    wikiQuery: 'Bhairava gold statue painting Hindu',
    sampleChants: ['Om Swarna Akarshana Bhairavaya Namaha'],
    images: [],
    phrases: [
      'swarna akarshana bhairav', 'swarnakarshana', 'स्वर्णाकर्षण भैरव'
    ],
    keywords: [
      { word: 'swarnakarshana', weight: 15 }, { word: 'swarna', weight: 10 }, { word: 'akarshana', weight: 10 },
      { word: 'स्वर्णाकर्षण', weight: 15 }
    ]
  },

  // =========================================================================
  // NAVAGRAHA — ALL 9 PLANETS (9)
  // =========================================================================
  {
    id: 'surya',
    category: 'navagraha',
    tradition: 'Navagraha (Sun)',
    name: 'Surya Dev (Sun)',
    sanskritName: 'सूर्य देव',
    primaryMantra: 'Om Hram Hreem Hraum Sah Suryaya Namaha',
    devanagariMantra: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः',
    accent: '#f5a638',
    yantra: 'sun',
    wikiQuery: 'Surya sun god painting chariot Hindu',
    sampleChants: ['Om Ghrini Suryaya Namaha', 'Om Suryaya Namaha', 'Om Hraam Hreem Hraum Sah Suryaya Namaha'],
    images: [
      { src: './assets/deities/surya_1.jpg?v=24', caption: 'Radiant Dawn Halo', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/surya_2.jpg?v=24', caption: 'Golden Rays Over Clouds', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/surya_upload_2.jpg?v=31', caption: 'Chariot of Fiery Dawn Horses', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/surya_upload_1.jpg?v=31', caption: 'Seven White Horses Chariot', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/surya_upload_3.jpg?v=31', caption: 'Golden Sun Chariot', attribution: 'Uploaded Artwork' }
    ],
    phrases: [
      'hram hreem hraum sah suryaya', 'om ghrini suryaya', 'ghrini suryaya namaha',
      'om suryaya namaha', 'suryaya namah', 'om surya devaya', 'surya devaya namaha',
      'om suri devayam', 'suri devayam', 'om surya dev',
      'om bhur bhuvah svah', 'om bhur bhuvah suva', 'tat savitur varenyam', 'tat savittur vareneyam',
      'bhargo devasya dhimahi', 'dhiyo yo nah prachodayat', 'gayatri mantra',
      'aditya hridayam', 'om adityaya namaha',
      'jai surya dev', 'सूर्याय नमः', 'ॐ घृणि सूर्याय नमः', 'आदित्य हृदय', 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं'
    ],
    keywords: [
      { word: 'suryaya', weight: 14 }, { word: 'surya', weight: 12 }, { word: 'suryadev', weight: 14 },
      { word: 'suryadevaya', weight: 14 }, { word: 'suryadevayam', weight: 14 },
      { word: 'suri', weight: 11 }, { word: 'devayam', weight: 8 }, { word: 'ghrini', weight: 12 },
      { word: 'savitur', weight: 13 }, { word: 'savittur', weight: 13 }, { word: 'varenyam', weight: 13 },
      { word: 'vareneyam', weight: 13 }, { word: 'bhargo', weight: 12 }, { word: 'bhuvah', weight: 11 },
      { word: 'aditya', weight: 11 }, { word: 'adityaya', weight: 12 }, { word: 'bhaskara', weight: 11 },
      { word: 'ravi', weight: 9 }, { word: 'savita', weight: 9 }, { word: 'सूर्य', weight: 12 },
      { word: 'सूर्याय', weight: 14 }, { word: 'घृणि', weight: 12 }, { word: 'आदित्य', weight: 11 }
    ]
  },
  {
    id: 'chandra',
    category: 'navagraha',
    tradition: 'Navagraha (Moon)',
    name: 'Chandra Dev (Moon)',
    sanskritName: 'चन्द्र देव',
    primaryMantra: 'Om Shram Shreem Shraum Sah Chandraya Namaha',
    devanagariMantra: 'ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः',
    accent: '#cbdcf0',
    yantra: 'moon',
    wikiQuery: 'Chandra moon god Hindu painting',
    sampleChants: ['Om Som Somaya Namaha', 'Om Chandraya Namaha', 'Om Shraam Shreem Shraum Sah Chandraya Namaha'],
    images: [
      { src: './assets/deities/chandra_drive_1.jpg?v=24', caption: 'White Lotus Under Full Moon', attribution: 'From Your Drive' },
      { src: './assets/deities/chandra_1.jpg?v=24', caption: 'Full Moon Lotus Serenity', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/chandra_2.jpg?v=24', caption: 'Moonlight on Misty Waters', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'shram shreem shraum sah chandraya', 'om chan chandraye', 'chan chandraye namah',
      'om chandraye namah', 'om som somaya', 'som somaya namaha',
      'om chandraya namaha', 'om somaya namaha', 'somaya namah',
      'चन्द्राय नमः', 'सोमाय नमः', 'ॐ सों सोमाय नमः', 'ॐ चं चन्द्राय नमः'
    ],
    keywords: [
      { word: 'chandraya', weight: 14 }, { word: 'chandraye', weight: 14 }, { word: 'chandray', weight: 14 },
      { word: 'chandrai', weight: 14 }, { word: 'chandramase', weight: 13 }, { word: 'chandra', weight: 12 },
      { word: 'chandradev', weight: 13 }, { word: 'chand', weight: 8 },
      { word: 'somaya', weight: 13 }, { word: 'soma', weight: 10 }, { word: 'shashi', weight: 10 },
      { word: 'चन्द्र', weight: 12 }, { word: 'चन्द्राय', weight: 14 }, { word: 'सोमाय', weight: 13 }
    ]
  },
  {
    id: 'mangala',
    category: 'navagraha',
    tradition: 'Navagraha (Mars)',
    name: 'Mangala Dev (Mars)',
    sanskritName: 'मंगल देव',
    primaryMantra: 'Om Kram Kreem Kraum Sah Bhaumaya Namaha',
    devanagariMantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    accent: '#d9543d',
    yantra: 'star',
    wikiQuery: 'Mangala Mars deity Hindu Navagraha',
    sampleChants: ['Om Mam Mangalaya Namaha', 'Om Ang Angarakaya Namaha', 'Om Kram Kreem Kraum Sah Bhaumaya Namaha'],
    images: [
      { src: './assets/deities/mangala_drive_1.jpg?v=24', caption: 'Seated with Sacred Ram', attribution: 'From Your Drive' },
      { src: './assets/deities/mangala_1.jpg?v=24', caption: 'Courageous Dawn Glow', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/mangala_2.jpg?v=24', caption: 'Sacred Terracotta Light', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'kram kreem kraum sah bhaumaya', 'om mam mangalaya', 'om mam mangalay', 'mam mangalay namah',
      'mam mangalaya', 'mangalaya namah', 'mangalay namah', 'om mangalaya namaha',
      'om ang angarakaya', 'om angarakaya namaha', 'angarakaya namah', 'bhaumaya namah',
      'भौमाय नमः', 'मंगलाय नमः', 'ॐ मं मंगलाय नमः', 'ॐ अं अंगारकाय नमः'
    ],
    keywords: [
      { word: 'mangalaya', weight: 14 }, { word: 'mangalay', weight: 14 }, { word: 'mangalai', weight: 14 },
      { word: 'mangala', weight: 13 }, { word: 'mangal', weight: 12 }, { word: 'mangale', weight: 12 },
      { word: 'mongal', weight: 11 },
      { word: 'bhaumaya', weight: 14 }, { word: 'bhauma', weight: 12 }, { word: 'angarakaya', weight: 13 },
      { word: 'angaraka', weight: 12 }, { word: 'kuja', weight: 11 },
      { word: 'मंगल', weight: 13 }, { word: 'मंगलाय', weight: 14 }, { word: 'भौमाय', weight: 14 }, { word: 'अंगारकाय', weight: 13 }
    ]
  },
  {
    id: 'budha',
    category: 'navagraha',
    tradition: 'Navagraha (Mercury)',
    name: 'Budha Dev (Mercury)',
    sanskritName: 'बुध देव',
    primaryMantra: 'Om Bram Breem Braum Sah Budhaya Namaha',
    devanagariMantra: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    accent: '#4ea878',
    yantra: 'mandala',
    wikiQuery: 'Budha Mercury deity Navagraha Hindu',
    sampleChants: ['Om Bum Budhaya Namaha', 'Om Budhaya Namaha', 'Om Bram Breem Braum Sah Budhaya Namaha'],
    images: [],
    phrases: [
      'bram breem braum sah budhaya', 'om bum budhaya', 'bum budhaya namaha',
      'om budhaya namaha', 'budhaya namah', 'बुधाय नमः', 'ॐ बुं बुधाय नमः'
    ],
    keywords: [
      { word: 'budhaya', weight: 14 }, { word: 'budhay', weight: 13 }, { word: 'budha', weight: 11 },
      { word: 'budh', weight: 10 }, { word: 'saumya', weight: 10 }, { word: 'बुध', weight: 12 },
      { word: 'बुधाय', weight: 14 }
    ]
  },
  {
    id: 'brihaspati',
    category: 'navagraha',
    tradition: 'Navagraha (Jupiter)',
    name: 'Guru / Brihaspati (Jupiter)',
    sanskritName: 'गुरु / बृहस्पति देव',
    primaryMantra: 'Om Gram Greem Graum Sah Gurave Namaha',
    devanagariMantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    accent: '#ebb946',
    yantra: 'sriyantra',
    wikiQuery: 'Brihaspati Guru deity Hindu Navagraha',
    sampleChants: ['Om Gurave Namaha', 'Om Brim Brihaspataye Namaha', 'Gurur Brahma Gurur Vishnuh', 'Om Gram Greem Graum Sah Gurave Namaha'],
    images: [],
    phrases: [
      'gram greem graum sah gurave', 'om gram greem graum', 'om brim brihaspataye', 'brim brihaspataye namaha',
      'om brihaspataye namaha', 'om brihaspati', 'om gurave namaha', 'om guruve namaha',
      'om gum guruve namah', 'om gum gurave namah', 'gum guruve', 'gum gurave',
      'om gumbhavaena maha', 'gumbhavaena', 'gumbhavae', 'gumbhav', 'gurave namah', 'guruve namah',
      'gurur brahma gurur vishnuh', 'akhanda mandalakaram', 'devanam cha rishinam cha',
      'om jai brihaspati deva', 'om jai guru deva', 'jai guru dev', 'guru dev', 'deva guru',
      'गुरुवे नमः', 'गुरवे नमः', 'बृहस्पतये नमः', 'ॐ बृं बृहस्पतये नमः', 'ॐ गुं गुरुवे नमः', 'गुरुर्ब्रह्मा गुरुर्विष्णुः'
    ],
    keywords: [
      { word: 'brihaspati', weight: 14 }, { word: 'brihaspataye', weight: 14 }, { word: 'brihaspatye', weight: 14 },
      { word: 'brhaspati', weight: 14 }, { word: 'bruhaspati', weight: 14 }, { word: 'gurave', weight: 13 },
      { word: 'guruve', weight: 13 }, { word: 'gurav', weight: 12 }, { word: 'gumbhavaena', weight: 15 },
      { word: 'gumbhavae', weight: 14 }, { word: 'devaguru', weight: 13 },
      { word: 'gurudev', weight: 10 }, { word: 'gurur', weight: 12 }, { word: 'guru', weight: 9 },
      { word: 'jupiter', weight: 11 }, { word: 'brim', weight: 8 },
      { word: 'बृहस्पति', weight: 13 }, { word: 'बृहस्पतये', weight: 14 }, { word: 'गुरवे', weight: 13 }, { word: 'गुरु', weight: 10 }
    ]
  },
  {
    id: 'shukra',
    category: 'navagraha',
    tradition: 'Navagraha (Venus)',
    name: 'Shukra Dev (Venus)',
    sanskritName: 'शुक्र देव',
    primaryMantra: 'Om Dram Dreem Draum Sah Shukraya Namaha',
    devanagariMantra: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    accent: '#ebe6dc',
    yantra: 'lotus',
    wikiQuery: 'Shukra Venus deity Navagraha Hindu',
    sampleChants: ['Om Shum Shukraya Namaha', 'Om Shukraya Namaha', 'Om Dram Dreem Draum Sah Shukraya Namaha'],
    images: [],
    phrases: [
      'dram dreem draum sah shukraya', 'om shum shukraya', 'shum shukraya namaha',
      'om shukraya namaha', 'shukraya namah', 'शुक्राय नमः', 'ॐ शुं शुक्राय नमः'
    ],
    keywords: [
      { word: 'shukraya', weight: 14 }, { word: 'shukray', weight: 13 }, { word: 'shukra', weight: 12 },
      { word: 'shukracharya', weight: 13 }, { word: 'bhargava', weight: 10 },
      { word: 'शुक्र', weight: 12 }, { word: 'शुक्राय', weight: 14 }
    ]
  },
  {
    id: 'shani',
    category: 'navagraha',
    tradition: 'Navagraha (Saturn)',
    name: 'Shani Dev (Saturn)',
    sanskritName: 'शनि देव',
    primaryMantra: 'Om Pram Preem Praum Sah Shanaischaraya Namaha',
    devanagariMantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    accent: '#596fa8',
    yantra: 'mandala',
    wikiQuery: 'Shani Saturn deity Navagraha Hindu',
    sampleChants: ['Om Sam Shanishcharaya Namaha', 'Om Sham Shanishcharaya Namaha', 'Om Pram Preem Praum Sah Shanaischaraya Namaha'],
    images: [
      { src: './assets/deities/shani_drive_1.jpg?v=24', caption: 'Black Lotus Beneath Saturn Rings', attribution: 'From Your Drive' },
      { src: './assets/deities/shani_1.jpg?v=24', caption: 'Royal Sapphire Stillness', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/shani_2.jpg?v=24', caption: 'Meditation Beneath the Stars', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'om sam shanishcharaya', 'sam shanishcharaya namah', 'sam shanishcharaya',
      'om sham shanishcharaya', 'sham shanishcharaya namah', 'shanishcharaya namah',
      'sham shanicharaya namaha', 'om sham shanaishcharaya', 'shani charaya',
      'pram preem praum sah shanaischaraya', 'om shani devaya', 'jai shani dev',
      'शनैश्चराय नमः', 'शनिश्चराय नमः', 'शं शनैश्चराय नमः', 'सं शनैश्चराय नमः', 'ॐ शं शनैश्चराय नमः'
    ],
    keywords: [
      { word: 'shanishcharaya', weight: 15 }, { word: 'shanishchara', weight: 14 },
      { word: 'shanaischaraya', weight: 15 }, { word: 'shanaishcharaya', weight: 15 },
      { word: 'shanicharaya', weight: 15 }, { word: 'sanicharaya', weight: 14 },
      { word: 'shanichar', weight: 13 }, { word: 'shanishchar', weight: 14 },
      { word: 'shanidev', weight: 13 }, { word: 'shani', weight: 12 }, { word: 'sani', weight: 11 },
      { word: 'saturn', weight: 10 },
      { word: 'शनि', weight: 12 }, { word: 'शनैश्चराय', weight: 15 }, { word: 'शनिश्चराय', weight: 15 }
    ]
  },
  {
    id: 'rahu',
    category: 'navagraha',
    tradition: 'Navagraha (North Node)',
    name: 'Rahu Dev (North Node)',
    sanskritName: 'राहु देव',
    primaryMantra: 'Om Bhram Bhreem Bhraum Sah Rahave Namaha',
    devanagariMantra: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः',
    accent: '#63688a',
    yantra: 'eclipse',
    wikiQuery: 'Rahu Navagraha Hindu painting',
    sampleChants: ['Om Rang Rahave Namaha', 'Om Ram Rahave Namaha', 'Om Bhram Bhreem Bhraum Sah Rahave Namaha'],
    images: [
      { src: './assets/deities/rahu_drive_1.jpg?v=24', caption: 'Serpent Throne & Cosmic Sky', attribution: 'From Your Drive' },
      { src: './assets/deities/rahu_upload_3.jpg?v=31', caption: 'Golden Aura Serpent Form', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/rahu_upload_1.jpg?v=31', caption: 'Beneath the Stormy Moon', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/rahu_upload_2.jpg?v=31', caption: 'Lion & Golden Mandala Throne', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/rahu_1.jpg?v=24', caption: 'Beneath the Shadowed Moon', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/rahu_2.jpg?v=24', caption: 'Deep Indigo Meditation', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'om rang rahave', 'rang rahave namah', 'rang rahave', 'om ram rahave',
      'om rangrave namaham', 'om rangrave namah', 'rangrave', 'rangrahve', 'ranrave',
      'ram rahave namah', 'raam rahave', 'rahave namah', 'rahave namaha',
      'bhram bhreem bhraum sah rahave', 'om rahave namaha', 'om rang rah',
      'om ran rahave', 'om raang rahave', 'राहवे नमः', 'ॐ रां राहवे नमः', 'ॐ रं राहवे नमः'
    ],
    keywords: [
      { word: 'rahave', weight: 15 }, { word: 'rahve', weight: 14 }, { word: 'rahav', weight: 14 },
      { word: 'rangrave', weight: 15 }, { word: 'rangrahve', weight: 15 }, { word: 'ranrave', weight: 14 },
      { word: 'rangrav', weight: 14 }, { word: 'rahu', weight: 14 }, { word: 'rahava', weight: 14 },
      { word: 'rahaway', weight: 13 }, { word: 'rahuve', weight: 14 }, { word: 'rang', weight: 8 },
      { word: 'राहु', weight: 13 }, { word: 'राहवे', weight: 15 }, { word: 'रां', weight: 9 }
    ]
  },
  {
    id: 'ketu',
    category: 'navagraha',
    tradition: 'Navagraha (South Node)',
    name: 'Ketu Dev (South Node)',
    sanskritName: 'केतु देव',
    primaryMantra: 'Om Stram Streem Straum Sah Ketave Namaha',
    devanagariMantra: 'ॐ स्त्रां स्त्रीं स्त्रौं सः केतवे नमः',
    accent: '#a67b56',
    yantra: 'eclipse',
    wikiQuery: 'Ketu Navagraha Hindu painting',
    sampleChants: ['Om Kem Ketave Namaha', 'Om Kem Ketve Namaha', 'Om Stram Streem Straum Sah Ketave Namaha'],
    images: [
      { src: './assets/deities/ketu_drive_1.jpg?v=24', caption: 'Cosmic Lotus Meditation', attribution: 'From Your Drive' },
      { src: './assets/deities/ketu_upload_3.jpg?v=31', caption: 'Cosmic Starry Sanctuary', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/ketu_upload_2.jpg?v=31', caption: 'Five-Hooded Serpent Form', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/ketu_upload_1.jpg?v=31', caption: 'Golden Cobra & Sacred Eagle', attribution: 'Uploaded Artwork' },
      { src: './assets/deities/ketu_1.jpg?v=24', caption: 'Serene Cosmic Meditation', attribution: 'Bundled Devotional Art' },
      { src: './assets/deities/ketu_2.jpg?v=24', caption: 'Smoky Indigo Temple Glow', attribution: 'Bundled Devotional Art' }
    ],
    phrases: [
      'om kem ketve', 'kem ketve namah', 'om kem ketave', 'kem ketave namah',
      'omkeemketrenama', 'keemketre', 'ketrenama', 'om keem ketre', 'kemketave', 'kemketve',
      'ketve namah', 'ketave namah', 'om ketve namah', 'om ketave namaha',
      'om ke tu', 'ke tu namah', 'stram streem straum sah ketave', 'sram sreem sraum sah ketave',
      'om kem', 'om cane ket', 'om ken ketve', 'om k2',
      'केतवे नमः', 'केत्वे नमः', 'ॐ कें केतवे नमः', 'ॐ कं केतवे नमः'
    ],
    keywords: [
      { word: 'ketave', weight: 15 }, { word: 'ketve', weight: 15 }, { word: 'ketva', weight: 14 },
      { word: 'omkeemketrenama', weight: 15 }, { word: 'keemketre', weight: 15 }, { word: 'ketre', weight: 14 },
      { word: 'ketava', weight: 14 }, { word: 'ketway', weight: 14 }, { word: 'ketu', weight: 14 },
      { word: 'kettu', weight: 13 }, { word: 'keto', weight: 12 }, { word: 'kitu', weight: 12 },
      { word: 'khetu', weight: 13 }, { word: 'khetve', weight: 13 }, { word: 'kem', weight: 8 },
      { word: 'केतु', weight: 13 }, { word: 'केतवे', weight: 15 }, { word: 'केत्वे', weight: 15 }, { word: 'कें', weight: 10 }
    ]
  },

  // =========================================================================
  // TIBETAN & BUDDHIST DEITIES (12)
  // =========================================================================
  {
    id: 'avalokiteshvara',
    category: 'buddhist',
    tradition: 'Tibetan Buddhist',
    name: 'Avalokiteshvara (Chenrezig)',
    sanskritName: 'अवलोकितेश्वर · སྤྱན་རས་གཟིགས',
    primaryMantra: 'Om Mani Padme Hum',
    devanagariMantra: 'ॐ मणि पद्मे हूँ',
    accent: '#e8e2d8',
    yantra: 'lotus',
    wikiQuery: 'Avalokiteshvara Chenrezig Tibetan thangka',
    sampleChants: ['Om Mani Padme Hum', 'Om Mani Peme Hung'],
    images: [],
    phrases: [
      'om mani padme hum', 'om mani peme hung', 'mani padme hum', 'mani peme hung',
      'namo guan shi yin', 'ॐ मणि पद्मे हूँ'
    ],
    keywords: [
      { word: 'avalokiteshvara', weight: 13 }, { word: 'chenrezig', weight: 13 },
      { word: 'chenresi', weight: 12 }, { word: 'mani', weight: 7 }, { word: 'padme', weight: 10 },
      { word: 'peme', weight: 10 }, { word: 'guanyin', weight: 11 }, { word: 'मणि', weight: 8 },
      { word: 'पद्मे', weight: 10 }
    ]
  },
  {
    id: 'green_tara',
    category: 'buddhist',
    tradition: 'Tibetan Buddhist',
    name: 'Green Tara (Syamatara)',
    sanskritName: 'हरित तारा · སྒྲོལ་ལྗང',
    primaryMantra: 'Om Tare Tuttare Ture Soha',
    devanagariMantra: 'ॐ तारे तुत्तारे तुरे स्वाहा',
    accent: '#3ca374',
    yantra: 'lotus',
    wikiQuery: 'Green Tara Tibetan thangka Rubin Museum',
    sampleChants: ['Om Tare Tuttare Ture Soha', 'Om Tare Tuttare Ture Svaha'],
    images: [],
    phrases: [
      'om tare tuttare ture soha', 'om tare tuttare ture svaha', 'tare tuttare ture',
      'green tara', 'ॐ तारे तुत्तारे तुरे स्वाहा'
    ],
    keywords: [
      { word: 'tuttare', weight: 14 }, { word: 'tare', weight: 10 }, { word: 'ture', weight: 9 },
      { word: 'syamatara', weight: 13 }, { word: 'greentara', weight: 13 }, { word: 'tara', weight: 9 },
      { word: 'तारे', weight: 11 }, { word: 'तुत्तारे', weight: 14 }
    ]
  },
  {
    id: 'white_tara',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'White Tara (Sitatara)',
    sanskritName: 'श्वेत तारा · སྒྲོལ་དཀར',
    primaryMantra: 'Om Tare Tuttare Ture Mama Ayuh Punya Jnana Pushtim Kuru Soha',
    devanagariMantra: 'ॐ तारे तुत्तारे तुरे मम आयुः पुण्य ज्ञान पुष्टिं कुरु स्वाहा',
    accent: '#e2ebf2',
    yantra: 'moon',
    wikiQuery: 'White Tara Tibetan thangka Rubin Museum',
    sampleChants: ['Om Tare Tuttare Ture Mama Ayuh Punya Jnana', 'White Tara'],
    images: [],
    phrases: [
      'mama ayuh punya jnana', 'pushtim kuru soha', 'white tara', 'sita tara'
    ],
    keywords: [
      { word: 'whitetara', weight: 14 }, { word: 'sitatara', weight: 14 },
      { word: 'ayuh', weight: 11 }, { word: 'pushtim', weight: 12 }, { word: 'dolkar', weight: 12 }
    ]
  },
  {
    id: 'medicine_buddha',
    category: 'buddhist',
    tradition: 'Tibetan Buddhist',
    name: 'Medicine Buddha (Bhaisajyaguru)',
    sanskritName: 'भैषज्यगुरु · སྨན་བླ',
    primaryMantra: 'Tayata Om Bekandze Bekandze Maha Bekandze Radza Samudgate Soha',
    devanagariMantra: 'तद्यथा ॐ भैषज्ये भैषज्ये महाभैषज्ये राज समुद्गते स्वाहा',
    accent: '#2c6ec7',
    yantra: 'mandala',
    wikiQuery: 'Medicine Buddha Bhaisajyaguru thangka',
    sampleChants: ['Tayata Om Bekandze Bekandze Maha Bekandze', 'Medicine Buddha'],
    images: [],
    phrases: [
      'tayata om bekandze', 'bekandze bekandze maha bekandze', 'radza samudgate soha',
      'medicine buddha', 'bhaisajyaguru'
    ],
    keywords: [
      { word: 'bekandze', weight: 14 }, { word: 'bekanze', weight: 14 }, { word: 'bhaisajyaguru', weight: 14 },
      { word: 'bhaishajye', weight: 13 }, { word: 'samudgate', weight: 12 }, { word: 'tayata', weight: 9 },
      { word: 'menla', weight: 11 }
    ]
  },
  {
    id: 'manjushri',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'Manjushri (Wisdom Bodhisattva)',
    sanskritName: 'मञ्जुश्री · འཇམ་དཔལ་དབྱངས',
    primaryMantra: 'Om A Ra Pa Ca Na Dhih',
    devanagariMantra: 'ॐ अ र प च न धीः',
    accent: '#e8a238',
    yantra: 'star',
    wikiQuery: 'Manjushri thangka Tibetan art',
    sampleChants: ['Om A Ra Pa Ca Na Dhih', 'Om Arapachana Dhi'],
    images: [],
    phrases: [
      'om a ra pa ca na dhih', 'om ah ra pa tsa na dhih', 'arapachana', 'arapacana', 'om arapacana dhi'
    ],
    keywords: [
      { word: 'manjushri', weight: 14 }, { word: 'manjusri', weight: 14 }, { word: 'arapachana', weight: 13 },
      { word: 'arapacana', weight: 13 }, { word: 'jampel', weight: 11 }, { word: 'dhih', weight: 9 }
    ]
  },
  {
    id: 'padmasambhava',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'Padmasambhava (Guru Rinpoche)',
    sanskritName: 'पद्मसम्भव · གུ་རུ་རིན་པོ་ཆེ',
    primaryMantra: 'Om Ah Hum Vajra Guru Padma Siddhi Hum',
    devanagariMantra: 'ॐ आः हूँ वज्र गुरु पद्म सिद्धि हूँ',
    accent: '#d97638',
    yantra: 'vajra',
    wikiQuery: 'Padmasambhava Tibetan thangka',
    sampleChants: ['Om Ah Hum Vajra Guru Padma Siddhi Hum', 'Guru Rinpoche'],
    images: [],
    phrases: [
      'vajra guru padma siddhi hum', 'om ah hum vajra guru', 'benza guru pema siddhi hung',
      'guru rinpoche'
    ],
    keywords: [
      { word: 'padmasambhava', weight: 14 }, { word: 'rinpoche', weight: 12 },
      { word: 'vajraguru', weight: 13 }, { word: 'pema', weight: 9 }, { word: 'siddhi', weight: 7 }
    ]
  },
  {
    id: 'shakyamuni',
    category: 'buddhist',
    tradition: 'Buddhist',
    name: 'Shakyamuni Buddha',
    sanskritName: 'शाक्यमुनि बुद्ध',
    primaryMantra: 'Om Muni Muni Maha Muniye Soha',
    devanagariMantra: 'ॐ मुनि मुनि महामुनये स्वाहा',
    accent: '#e0a943',
    yantra: 'mandala',
    wikiQuery: 'Shakyamuni Buddha thangka painting',
    sampleChants: ['Om Muni Muni Maha Muniye Soha', 'Buddham Sharanam Gacchami', 'Namo Tassa'],
    images: [],
    phrases: [
      'om muni muni maha muniye soha', 'buddham sharanam gacchami', 'namo tassa bhagavato',
      'dhammam sharanam gacchami', 'sangham sharanam gacchami'
    ],
    keywords: [
      { word: 'shakyamuni', weight: 14 }, { word: 'muniye', weight: 12 }, { word: 'muni', weight: 9 },
      { word: 'buddham', weight: 12 }, { word: 'buddha', weight: 10 }, { word: 'gautama', weight: 11 },
      { word: 'tathagata', weight: 11 }, { word: 'बुद्धं', weight: 12 }
    ]
  },
  {
    id: 'amitabha',
    category: 'buddhist',
    advanced: true,
    tradition: 'Buddhist / Pure Land',
    name: 'Amitabha Buddha',
    sanskritName: 'अमिताभ बुद्ध · འོད་དཔག་མེད',
    primaryMantra: 'Om Ami Dewa Hrih',
    devanagariMantra: 'ॐ अमि देवा ह्रीः',
    accent: '#c94943',
    yantra: 'sun',
    wikiQuery: 'Amitabha Buddha thangka painting',
    sampleChants: ['Om Ami Dewa Hrih', 'Namo Amitabha Buddha', 'Namo Amituofo'],
    images: [],
    phrases: ['om ami dewa hrih', 'namo amitabha', 'namo amituofo', 'namu amida butsu'],
    keywords: [
      { word: 'amitabha', weight: 14 }, { word: 'amituofo', weight: 14 }, { word: 'amida', weight: 12 },
      { word: 'dewa', weight: 10 }, { word: 'hrih', weight: 8 }, { word: 'opame', weight: 11 }
    ]
  },
  {
    id: 'vajrapani',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'Vajrapani',
    sanskritName: 'वज्रपाणि · ཕྱག་ན་རྡོ་རྗེ',
    primaryMantra: 'Om Vajrapani Hum',
    devanagariMantra: 'ॐ वज्रपाणि हूँ',
    accent: '#3e62b5',
    yantra: 'vajra',
    wikiQuery: 'Vajrapani thangka Tibetan art',
    sampleChants: ['Om Vajrapani Hum', 'Om Benza Pani Hung'],
    images: [],
    phrases: ['om vajrapani hum', 'om vajrapani hum phat', 'om benza pani hung'],
    keywords: [
      { word: 'vajrapani', weight: 14 }, { word: 'benzapani', weight: 14 }, { word: 'chana', weight: 9 }
    ]
  },
  {
    id: 'vajrasattva',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'Vajrasattva',
    sanskritName: 'वज्रसत्त्व · རྡོ་རྗེ་སེམས་དཔའ',
    primaryMantra: 'Om Benza Satto Hum',
    devanagariMantra: 'ॐ वज्रसत्त्व हूँ',
    accent: '#dde4ec',
    yantra: 'vajra',
    wikiQuery: 'Vajrasattva thangka Tibetan art',
    sampleChants: ['Om Benza Satto Hum', 'Om Vajrasattva Samaya'],
    images: [],
    phrases: ['om benza satto hum', 'om vajrasattva hum', 'vajrasattva samaya', 'hundred syllable mantra'],
    keywords: [
      { word: 'vajrasattva', weight: 14 }, { word: 'benzasatto', weight: 14 }, { word: 'satto', weight: 11 },
      { word: 'dorjesempa', weight: 12 }
    ]
  },
  {
    id: 'dzambhala',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'Yellow Dzambhala (Jambhala)',
    sanskritName: 'जम्भल · ཛམ་བྷ་ལ',
    primaryMantra: 'Om Dzambhala Jalendraye Svaha',
    devanagariMantra: 'ॐ जम्भल जलेन्द्राय स्वाहा',
    accent: '#e0b83a',
    yantra: 'lotus',
    wikiQuery: 'Jambhala Dzambhala thangka Tibetan art',
    sampleChants: ['Om Dzambhala Jalendraye Svaha', 'Om Jambhala'],
    images: [],
    phrases: ['dzambhala jalendraye', 'dzambhala dzalendraye', 'jambhala jalendraye', 'om dzambhala'],
    keywords: [
      { word: 'dzambhala', weight: 14 }, { word: 'jambhala', weight: 14 }, { word: 'zambala', weight: 13 },
      { word: 'jalendraye', weight: 13 }, { word: 'kubera', weight: 9 }
    ]
  },
  {
    id: 'mahakala',
    category: 'buddhist',
    advanced: true,
    tradition: 'Tibetan Buddhist',
    name: 'Mahakala (Protector)',
    sanskritName: 'महाकाल · མགོན་པོ',
    primaryMantra: 'Om Shri Mahakala Hum Phat',
    devanagariMantra: 'ॐ श्री महाकाल हूँ फट्',
    accent: '#5c5480',
    yantra: 'trishul',
    wikiQuery: 'Mahakala Tibetan thangka museum',
    sampleChants: ['Om Shri Mahakala Hum Phat', 'Om Mahakala'],
    images: [],
    phrases: ['shri mahakala hum phat', 'om mahakala hum phat', 'om mahakala hum', 'mahakala bernagchen'],
    keywords: [
      { word: 'mahakala', weight: 14 }, { word: 'bernagchen', weight: 13 }, { word: 'gonpo', weight: 11 },
      { word: 'महाकाल', weight: 14 }
    ]
  },

  // =========================================================================
  // SIKH TRADITION — EK ONKAR & GURUS (3 core, non-idol visualization)
  // =========================================================================
  {
    id: 'waheguru',
    category: 'sikh',
    isNonIdol: true,
    tradition: 'Sikh · Ik Onkar',
    name: 'Waheguru (Ek Onkar)',
    sanskritName: 'ੴ ਵਾਹਿਗੁਰੂ',
    primaryMantra: 'Ik Onkar Satnam Karta Purakh',
    devanagariMantra: 'ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ · वाहेगुरु',
    accent: '#f0a93a',
    yantra: 'sun',
    wikiQuery: 'Golden Temple Amritsar Harmandir Sahib sunset',
    sampleChants: ['Waheguru Waheguru', 'Satnam Shri Waheguru', 'Ik Onkar Satnam', 'Sukhmani Sahib'],
    images: [],
    phrases: [
      'ik onkar satnam', 'ek onkar satnam', 'ek omkar satnam', 'ik omkar satnam', 'ek omkar', 'ik omkar',
      'wahe guru', 'satnam shri waheguru', 'satnam waheguru',
      'waheguru waheguru', 'waheguru ji ka khalsa', 'waheguru ji ki fateh',
      'aad sach jugad sach', 'nanak hosi bhi sach', 'sukhmani sukh amrit',
      'simrau simar simar sukh pavau', 'hamri karo haath dai racha', 'anand bhaya meri maye',
      'kirtan sohila', 'japji sahib', 'rehras sahib', 'chaupai sahib', 'sukhmani sahib', 'anand sahib',
      'ੴ', 'वाहेगुरु', 'सतनाम वाहेगुरु', 'एक ओंकार'
    ],
    keywords: [
      { word: 'waheguru', weight: 15 }, { word: 'vaheguru', weight: 15 }, { word: 'satnam', weight: 14 },
      { word: 'onkar', weight: 14 }, { word: 'omkar', weight: 13 }, { word: 'oankar', weight: 14 },
      { word: 'ekonkar', weight: 14 }, { word: 'ekomkar', weight: 14 }, { word: 'nibhau', weight: 13 },
      { word: 'ikonkar', weight: 14 }, { word: 'karta', weight: 7 }, { word: 'nirbhau', weight: 14 },
      { word: 'nirvair', weight: 14 }, { word: 'saibhang', weight: 14 }, { word: 'khalsa', weight: 12 },
      { word: 'fateh', weight: 10 }, { word: 'sukhmani', weight: 14 }, { word: 'japji', weight: 14 },
      { word: 'chaupai', weight: 12 }, { word: 'rehras', weight: 14 }, { word: 'sohila', weight: 13 },
      { word: 'ਵਾਹਿਗੁਰੂ', weight: 15 }, { word: 'ਸਤਿਨਾਮ', weight: 14 }, { word: 'वाहेगुरु', weight: 15 }
    ]
  },
  {
    id: 'guru_nanak',
    category: 'sikh',
    isNonIdol: true,
    tradition: 'Sikh Tradition',
    name: 'Guru Nanak Dev Ji',
    sanskritName: 'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ',
    primaryMantra: 'Dhan Guru Nanak · Satguru Nanak Pargatya',
    devanagariMantra: 'ਧੰਨ ਗੁਰੂ ਨਾਨਕ · धन गुरु नानक',
    accent: '#e8b954',
    yantra: 'lotus',
    wikiQuery: 'Guru Nanak Dev Ji miniature painting Sikh art',
    sampleChants: ['Dhan Guru Nanak', 'Satguru Nanak Pargatya', 'Pavan Guru Pani Pita'],
    images: [],
    phrases: [
      'dhan guru nanak', 'satguru nanak pargatya', 'miti dhundh jag chanan hoa',
      'nanak naam jahaj hai', 'pavan guru pani pita', 'mata dharat mahat',
      'tera tera', 'jai guru nanak', 'धन गुरु नानक', 'ਗੁਰੂ ਨਾਨਕ'
    ],
    keywords: [
      { word: 'nanak', weight: 15 }, { word: 'pargatya', weight: 14 }, { word: 'dhundh', weight: 12 },
      { word: 'jahaj', weight: 10 }, { word: 'kartarpur', weight: 11 },
      { word: 'ਨਾਨਕ', weight: 15 }, { word: 'नानक', weight: 14 }
    ]
  },
  {
    id: 'guru_gobind_singh',
    category: 'sikh',
    isNonIdol: true,
    tradition: 'Sikh Tradition',
    name: 'Guru Gobind Singh Ji',
    sanskritName: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ',
    primaryMantra: 'Deh Shiva Bar Mohe Ehai · Bole So Nihal',
    devanagariMantra: 'ਦੇਹ ਸਿਵਾ ਬਰੁ ਮੋਹਿ ਇਹੈ · ਬੋਲੇ ਸੋ ਨਿਹਾਲ',
    accent: '#d98c2b',
    yantra: 'star',
    wikiQuery: 'Guru Gobind Singh Sikh painting art',
    sampleChants: ['Deh Shiva Bar Mohe Ehai', 'Bole So Nihal Sat Sri Akal', 'Jaap Sahib'],
    images: [],
    phrases: [
      'deh shiva bar mohe ehai', 'shubh karman te kabhu na taron',
      'bole so nihal', 'sat sri akal', 'sat shri akal',
      'pritham bhagauti simar kai', 'chandi di var', 'jaap sahib',
      'chakkar chihan ar baran jat', 'tav prasad savaiye', 'sravag sudh samuh sidhan',
      'mitar pyare nu', 'haal mureedan da kehna', 'guru gobind singh',
      'बोले सो निहाल', 'सत श्री अकाल', 'ਦੇਹ ਸਿਵਾ'
    ],
    keywords: [
      { word: 'gobind', weight: 14 }, { word: 'nihal', weight: 14 }, { word: 'akal', weight: 11 },
      { word: 'bhagauti', weight: 14 }, { word: 'chandi', weight: 10 }, { word: 'savaiye', weight: 14 },
      { word: 'mureedan', weight: 13 }, { word: 'taron', weight: 10 }, { word: 'shiva bar', weight: 13 },
      { word: 'ਗੋਬਿੰਦ', weight: 15 }, { word: 'गोबिंद', weight: 14 }
    ]
  },
  // =========================================================================
  // CHANTS & RECITATIONS (1 — liturgy collection, not a visual deity)
  // =========================================================================
  {
    id: 'harmandir_gurbani',
    category: 'recitations',
    isRecitation: true,
    isNonIdol: true,
    tradition: 'Gurbani Recitation',
    name: 'Gurbani Shabads & Ardas',
    sanskritName: 'ਗੁਰਬਾਣੀ / ਅਰਦਾਸ',
    primaryMantra: 'Tu Mera Pita Tu Hai Mera Mata',
    devanagariMantra: 'ਤੂ ਮੇਰਾ ਪਿਤਾ ਤੂਹੈ ਮੇਰਾ ਮਾਤਾ · ਤੂ ਮੇਰਾ ਰਾਖਾ',
    accent: '#e0a943',
    yantra: 'mandala',
    wikiQuery: 'Sikh Gurdwara Harmandir Sahib art',
    sampleChants: ['Tu Mera Pita Tu Hai Mera Mata', 'Tera Kiya Meetha Lage', 'Aukhi Ghadi Na Dekhan Deyi'],
    images: [],
    phrases: [
      'tu mera pita tu hai mera mata', 'tera kiya meetha lage', 'aukhi ghadi na dekhan deyi',
      'dukh bhanjani sahib', 'jo mange thakur apne te', 'lakh khushian patshahian',
      'nanak naam chardi kala', 'tere bhane sarbat da bhala', 'ardas', 'gurbani'
    ],
    keywords: [
      { word: 'gurbani', weight: 15 }, { word: 'ardas', weight: 14 }, { word: 'shabad', weight: 13 },
      { word: 'sarbat', weight: 14 }, { word: 'chardi', weight: 13 }, { word: 'patshahian', weight: 14 },
      { word: 'bhanjani', weight: 13 }, { word: 'meetha', weight: 9 }, { word: 'aukhi', weight: 13 },
      { word: 'ਗੁਰਬਾਣੀ', weight: 15 }, { word: 'अरदास', weight: 14 }
    ]
  },

  // =========================================================================
  // SAINTS & SAGES — VOICE-TO-DHYANA ARCHETYPES (12)
  // =========================================================================
  {
    id: 'vivekananda',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Swami Vivekananda',
    sanskritName: 'स्वामी विवेकानन्द',
    primaryMantra: 'Strength is Life · Uttishthat Jagrata',
    devanagariMantra: 'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत',
    visualizationCue: 'आँखें बंद करें; भगवा वस्त्रों में तेजस्वी, शांत और अडिग मुद्रा में विवेकानन्द जी का ध्यान करें।',
    breathOrMantra: 'उत्तिष्ठत जाग्रत — शक्ति मेरे भीतर है',
    accent: '#d97828',
    yantra: 'sun',
    wikiQuery: 'Swami Vivekananda portrait',
    sampleChants: ['Swami Vivekananda', 'Uttishthat Jagrata', 'Strength and Fearlessness'],
    images: [],
    phrases: [
      'swami vivekananda', 'vivekananda', 'vivekanand', 'uttishthat jagrata',
      'arise awake', 'karma yoga', 'inner strength', 'fearless', 'narendranath'
    ],
    keywords: [
      { word: 'vivekananda', weight: 15 }, { word: 'vivekanand', weight: 15 }, { word: 'uttishthat', weight: 14 },
      { word: 'jagrata', weight: 12 }, { word: 'swamiji', weight: 9 }, { word: 'karmayoga', weight: 12 },
      { word: 'strength', weight: 9 }, { word: 'fearlessness', weight: 11 }, { word: 'courage', weight: 9 },
      { word: 'विवेकानन्द', weight: 15 }, { word: 'विवेकानंद', weight: 15 }
    ]
  },
  {
    id: 'yogananda',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Paramahansa Yogananda',
    sanskritName: 'परमहंस योगानन्द',
    primaryMantra: 'Aum Guru · Kriya Inner Light',
    devanagariMantra: 'ॐ गुरु · अन्तर्ज्योति ध्यान',
    visualizationCue: 'आज्ञा चक्र पर सुनहरी रोशनी देखें; मुस्कुराते शांत योगानन्द जी के साथ गहरी साँस लें।',
    breathOrMantra: 'ॐ — भीतर शांत प्रकाश है',
    accent: '#e8b954',
    yantra: 'lotus',
    wikiQuery: 'Paramahansa Yogananda portrait',
    sampleChants: ['Paramahansa Yogananda', 'Kriya Yoga', 'Inner Light Meditation'],
    images: [],
    phrases: [
      'paramahansa yogananda', 'yogananda', 'yoganand', 'kriya yoga', 'kriya',
      'inner light', 'ajna chakra', 'autobiography of a yogi', 'lahiri mahasaya', 'yukteswar'
    ],
    keywords: [
      { word: 'yogananda', weight: 15 }, { word: 'yoganand', weight: 15 }, { word: 'paramahansa', weight: 12 },
      { word: 'kriya', weight: 13 }, { word: 'lahiri', weight: 11 }, { word: 'yukteswar', weight: 12 },
      { word: 'योगानन्द', weight: 15 }, { word: 'योगानंद', weight: 15 }
    ]
  },
  {
    id: 'ramana_maharshi',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Sri Ramana Maharshi',
    sanskritName: 'श्री रमण महर्षि',
    primaryMantra: 'Who Am I? · Arunachala Stillness',
    devanagariMantra: 'कोऽहम् · अरुणाचल शान्ति',
    visualizationCue: 'अरुणाचल पहाड़ी की शांति में, रमण महर्षि की स्थिर करुणामयी दृष्टि में मन को विलीन करें।',
    breathOrMantra: 'मैं कौन हूँ — मौन में ठहरें',
    accent: '#c9a66b',
    yantra: 'mandala',
    wikiQuery: 'Ramana Maharshi portrait',
    sampleChants: ['Ramana Maharshi', 'Who Am I', 'Arunachala Shiva'],
    images: [],
    phrases: [
      'ramana maharshi', 'sri ramana', 'raman maharshi', 'who am i', 'koham',
      'arunachala', 'self inquiry', 'stillness', 'nisargadatta', 'advaita silence'
    ],
    keywords: [
      { word: 'ramana', weight: 15 }, { word: 'maharshi', weight: 13 }, { word: 'arunachala', weight: 14 },
      { word: 'koham', weight: 14 }, { word: 'stillness', weight: 10 }, { word: 'nisargadatta', weight: 13 },
      { word: 'रमण', weight: 14 }, { word: 'महर्षि', weight: 12 }
    ]
  },
  {
    id: 'neem_karoli_baba',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Neem Karoli Baba',
    sanskritName: 'नीम करोली बाबा',
    primaryMantra: 'Ram Ram · Sub Ek',
    devanagariMantra: 'राम राम · सब एक',
    visualizationCue: 'कंबल ओढ़े, कोमल मुस्कान लिए नीम करोली बाबा की करुणामयी कृपा को हृदय में अनुभव करें।',
    breathOrMantra: 'राम राम — सब एक है',
    accent: '#e08d42',
    yantra: 'lotus',
    wikiQuery: 'Neem Karoli Baba Kainchi Dham',
    sampleChants: ['Neem Karoli Baba', 'Maharajji', 'Ram Ram Sub Ek'],
    images: [],
    phrases: [
      'neem karoli baba', 'neeb karori baba', 'neem karoli', 'maharajji', 'maharaj ji',
      'kainchi dham', 'sub ek', 'kambal wale baba', 'hanuman grace'
    ],
    keywords: [
      { word: 'karoli', weight: 15 }, { word: 'karori', weight: 15 }, { word: 'neem', weight: 11 },
      { word: 'kainchi', weight: 14 }, { word: 'maharajji', weight: 15 }, { word: 'blanket', weight: 10 },
      { word: 'नीम', weight: 12 }, { word: 'करोली', weight: 15 }
    ]
  },
  {
    id: 'anandamayi_ma',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Anandamayi Ma',
    sanskritName: 'श्री आनन्दमयी माँ',
    primaryMantra: 'Om · Quiet Surrender & Peace',
    devanagariMantra: 'ॐ · सहज समर्पण और शान्ति',
    visualizationCue: 'श्वेत वस्त्रों में, निश्छल मुस्कान लिए आनन्दमयी माँ की शांत छाया में स्वयं को समर्पित करें।',
    breathOrMantra: 'हर साँस में समर्पण और शान्ति',
    accent: '#ece4d8',
    yantra: 'lotus',
    wikiQuery: 'Anandamayi Ma portrait',
    sampleChants: ['Anandamayi Ma', 'Quiet Peace and Surrender'],
    images: [],
    phrases: [
      'anandamayi ma', 'anandamayi maa', 'anandmayi ma', 'anandamayi',
      'quiet peace', 'complete surrender', 'sarada devi'
    ],
    keywords: [
      { word: 'anandamayi', weight: 15 }, { word: 'anandmayi', weight: 15 }, { word: 'surrender', weight: 10 },
      { word: 'sarada', weight: 11 }, { word: 'आनन्दमयी', weight: 15 }, { word: 'आनंदमयी', weight: 15 }
    ]
  },
  {
    id: 'ramakrishna',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Ramakrishna Paramahansa',
    sanskritName: 'श्री रामकृष्ण परमहंस',
    primaryMantra: 'Om Shri Ramakrishnaya Namaha',
    devanagariMantra: 'ॐ श्री रामकृष्णाय नमः',
    visualizationCue: 'दक्षिणेश्वर के शांत आँगन में, भाव-समाधि में लीन श्री रामकृष्ण की स्नेहिल मुस्कान देखें।',
    breathOrMantra: 'माँ — सर्वत्र एक ही ईश्वर है',
    accent: '#e3964f',
    yantra: 'mandala',
    wikiQuery: 'Ramakrishna Paramahansa portrait',
    sampleChants: ['Ramakrishna Paramahansa', 'Om Shri Ramakrishnaya Namaha'],
    images: [],
    phrases: [
      'ramakrishna paramahansa', 'shri ramakrishna', 'ramakrishna', 'dakshineshwar',
      'thakur ramakrishna', 'joto mot toto poth', 'samadhi harmony'
    ],
    keywords: [
      { word: 'ramakrishna', weight: 15 }, { word: 'ramakrishnaya', weight: 15 }, { word: 'dakshineshwar', weight: 14 },
      { word: 'samadhi', weight: 11 }, { word: 'रामकृष्ण', weight: 15 }
    ]
  },
  {
    id: 'sai_baba',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Shirdi Sai Baba',
    sanskritName: 'शिरडी साईं बाबा',
    primaryMantra: 'Om Sai Ram · Sabka Malik Ek',
    devanagariMantra: 'ॐ साईं राम · सबका मालिक एक',
    visualizationCue: 'धूनी की हल्की ऊष्मा और सुगंध में, आशीर्वाद देते हुए शिरडी साईं बाबा का कोमल रूप देखें।',
    breathOrMantra: 'ॐ साईं राम — सबका मालिक एक',
    accent: '#df9c4a',
    yantra: 'sun',
    wikiQuery: 'Shirdi Sai Baba portrait',
    sampleChants: ['Om Sai Ram', 'Sabka Malik Ek', 'Shirdi Sai Baba'],
    images: [],
    phrases: [
      'om sai ram', 'sai ram', 'shirdi sai baba', 'sai baba', 'sabka malik ek',
      'shraddha saburi', 'dhuni', 'om sai nathaya namaha', 'साईं राम', 'शिरडी साईं'
    ],
    keywords: [
      { word: 'sai', weight: 13 }, { word: 'shirdi', weight: 14 }, { word: 'dhuni', weight: 13 },
      { word: 'saburi', weight: 14 }, { word: 'shraddha', weight: 11 }, { word: 'sainath', weight: 14 },
      { word: 'साईं', weight: 14 }, { word: 'शिरडी', weight: 14 }
    ]
  },
  {
    id: 'tulsidas',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Goswami Tulsidas',
    sanskritName: 'गोस्वामी तुलसीदास',
    primaryMantra: 'Shri Ram Jai Ram Jai Jai Ram',
    devanagariMantra: 'श्री राम जय राम जय जय राम',
    visualizationCue: 'गंगा तट पर दीप की लौ में, भक्ति-भाव से रामचरितमानस लिखते तुलसीदास जी को निहारें।',
    breathOrMantra: 'सीता राम — हृदय में भक्ति',
    accent: '#e08b3c',
    yantra: 'lotus',
    wikiQuery: 'Goswami Tulsidas painting',
    sampleChants: ['Goswami Tulsidas', 'Tulsidas Ji', 'Ramcharitmanas'],
    images: [],
    phrases: [
      'goswami tulsidas', 'tulsidas', 'tulsi das', 'ramcharitmanas', 'tulsidas ji'
    ],
    keywords: [
      { word: 'tulsidas', weight: 15 }, { word: 'ramcharitmanas', weight: 14 }, { word: 'goswami', weight: 11 },
      { word: 'तुलसीदास', weight: 15 }
    ]
  },
  {
    id: 'kabir',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Sant Kabir Das',
    sanskritName: 'सन्त कबीर दास',
    primaryMantra: 'Sahaj Samadhi · Direct Truth',
    devanagariMantra: 'सहज समाधि · सत्य भीतर है',
    visualizationCue: 'करघे की लय जैसी शांत साँस में, निर्मल और निरहंकार कबीर की सहज उपस्थिति अनुभव करें।',
    breathOrMantra: 'सब कुछ भीतर ही है — सहज रहें',
    accent: '#cfa86e',
    yantra: 'mandala',
    wikiQuery: 'Kabir saint Indian painting',
    sampleChants: ['Sant Kabir Das', 'Kabir Ke Dohe', 'Ego Release'],
    images: [],
    phrases: [
      'sant kabir', 'kabir das', 'kabir', 'kabir ke dohe', 'dohe', 'ego release', 'direct truth', 'ravidas', 'raidas'
    ],
    keywords: [
      { word: 'kabir', weight: 15 }, { word: 'dohe', weight: 12 }, { word: 'ravidas', weight: 12 },
      { word: 'raidas', weight: 12 }, { word: 'कबीर', weight: 15 }
    ]
  },
  {
    id: 'meerabai',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Sant Meerabai',
    sanskritName: 'सन्त मीराबाई',
    primaryMantra: 'Mere To Giridhar Gopal',
    devanagariMantra: 'मेरे तो गिरिधर गोपाल दूसरा न कोई',
    visualizationCue: 'चाँदनी रात में एकतारे के कोमल स्वर संग, प्रेममग्न मीराबाई की भक्ति को हृदय में महसूस करें।',
    breathOrMantra: 'राधे कृष्ण — प्रेम और समर्पण',
    accent: '#8da9d4',
    yantra: 'moon',
    wikiQuery: 'Mirabai painting Indian art',
    sampleChants: ['Meerabai', 'Mirabai', 'Mere To Giridhar Gopal'],
    images: [],
    phrases: [
      'meerabai', 'mirabai', 'meera bai', 'mira bai', 'mere to giridhar gopal',
      'payo ji maine ram ratan dhan payo', 'devotional longing'
    ],
    keywords: [
      { word: 'meerabai', weight: 15 }, { word: 'mirabai', weight: 15 }, { word: 'meera', weight: 12 },
      { word: 'mira', weight: 11 }, { word: 'मीराबाई', weight: 15 }, { word: 'मीरा', weight: 13 }
    ]
  },
  {
    id: 'adi_shankaracharya',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Adi Shankaracharya',
    sanskritName: 'आदि शङ्कराचार्य',
    primaryMantra: 'Chidananda Rupah Shivoham Shivoham',
    devanagariMantra: 'चिदानन्दरूपः शिवोऽहं शिवोऽहम्',
    visualizationCue: 'श्वेत प्रकाश से घिरे, शांत और प्रखर ज्ञानी आदि शङ्कराचार्य के निर्मल स्वरूप का ध्यान करें।',
    breathOrMantra: 'शिवोऽहम् — मैं शुद्ध चैतन्य हूँ',
    accent: '#e6c57a',
    yantra: 'sriyantra',
    wikiQuery: 'Adi Shankaracharya painting',
    sampleChants: ['Adi Shankaracharya', 'Nirvana Shatakam', 'Shivoham Shivoham'],
    images: [],
    phrases: [
      'adi shankaracharya', 'shankaracharya', 'shankara', 'shivoham', 'chidananda rupah',
      'nirvana shatakam', 'mano buddhi ahankara', 'advaita vedanta', 'aham brahmasmi'
    ],
    keywords: [
      { word: 'shankaracharya', weight: 15 }, { word: 'shivoham', weight: 15 }, { word: 'chidananda', weight: 14 },
      { word: 'advaita', weight: 13 }, { word: 'brahmasmi', weight: 14 }, { word: 'शंकराचार्य', weight: 15 },
      { word: 'शिवोहम्', weight: 15 }
    ]
  },
  {
    id: 'varkari_saints',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Sant Dnyaneshwar & Tukaram',
    sanskritName: 'सन्त ज्ञानेश्वर एवं तुकाराम',
    primaryMantra: 'Jai Jai Ram Krishna Hari · Vitthal',
    devanagariMantra: 'विठ्ठल विठ्ठल · ज्ञानबा तुकाराम',
    visualizationCue: 'पंढरपुर के शांत आकाश तले, ताल-मृदंग की गूँज संग विट्ठल भक्ति में लीन संतों को देखें।',
    breathOrMantra: 'विठ्ठल विठ्ठल — सरल प्रेम और सेवा',
    accent: '#d89d4e',
    yantra: 'lotus',
    wikiQuery: 'Sant Tukaram Dnyaneshwar Vitthal',
    sampleChants: ['Sant Tukaram', 'Sant Dnyaneshwar', 'Vitthal Vitthal', 'Gyanba Tukaram'],
    images: [],
    phrases: [
      'sant tukaram', 'sant dnyaneshwar', 'dnyaneshwar', 'jnaneshwar', 'tukaram',
      'vitthal vitthal', 'pandharpur', 'abhanga', 'gyanba tukaram', 'varkari', 'namdev', 'eknath'
    ],
    keywords: [
      { word: 'tukaram', weight: 15 }, { word: 'dnyaneshwar', weight: 15 }, { word: 'jnaneshwar', weight: 15 },
      { word: 'vitthal', weight: 14 }, { word: 'pandharpur', weight: 14 }, { word: 'abhanga', weight: 14 },
      { word: 'varkari', weight: 14 }, { word: 'namdev', weight: 12 }, { word: 'eknath', weight: 12 },
      { word: 'तुकाराम', weight: 15 }, { word: 'ज्ञानेश्वर', weight: 15 }, { word: 'विठ्ठल', weight: 14 }
    ]
  },
  {
    id: 'sri_m',
    category: 'saints',
    tradition: 'Saint & Sage',
    name: 'Sri M',
    sanskritName: 'श्री एम (मधुकरनाथ)',
    primaryMantra: 'Om · Kriya & Oneness (Manav Ekta)',
    devanagariMantra: 'ॐ · हम सब एक हैं (मानव एकता)',
    accent: '#e0a954',
    yantra: 'lotus',
    wikiQuery: 'Sri M Satsang Foundation portrait',
    sampleChants: ['Sri M', 'Shri M', 'Kriya Yoga Oneness'],
    images: [],
    phrases: [
      'sri m', 'shri m', 'mumtaz ali', 'madhukarnath', 'satsang foundation',
      'maheshwarnath babaji', 'himalayan master', 'walk of hope', 'manav ekta', 'श्री एम'
    ],
    keywords: [
      { word: 'madhukarnath', weight: 15 }, { word: 'maheshwarnath', weight: 15 },
      { word: 'mumtaz', weight: 13 }, { word: 'satsang', weight: 12 },
      { word: 'श्री एम', weight: 15 }
    ]
  }
];

// Enrich the 12 core Saints & Sages entries with structured visualization-first Dhyana metadata
// and attach curated open-license Wikimedia artwork to entries without custom paintings.
for (const entry of BUILTIN_DEITIES) {
  const dhyana = DHYANA_BY_ID[entry.id];
  if (dhyana) {
    entry.aliases = dhyana.aliases;
    entry.intent_tags = dhyana.intent_tags;
    entry.anchor_phrase = dhyana.anchor_phrase;
    entry.visualization_cue = dhyana.visualization_cue;
    entry.visualizationCue = dhyana.visualization_cue;
    entry.breathOrMantra = dhyana.anchor_phrase;
    entry.devanagari = dhyana.devanagari;
  }
  if ((!entry.images || entry.images.length === 0) && BUNDLED_WIKI_ART[entry.id]) {
    entry.images = BUNDLED_WIKI_ART[entry.id];
  }
}

/**
 * Normalize text for cross-accent / phonetic Sanskrit-English-Tibetan matching.
 */
export function normalizeChantText(input) {
  if (!input) return '';
  const text = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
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
        .replace(/sh/g, 's')
        .replace(/ph/g, 'f')
        .replace(/bh/g, 'b')
        .replace(/dh/g, 'd')
        .replace(/th/g, 't')
        .replace(/kh/g, 'k')
        .replace(/gh/g, 'g')
        .replace(/w/g, 'v')
        .replace(/x/g, 'ks')
        .replace(/(.)\1+/g, '$1');
    })
    .join(' ');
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
 * Match a raw chant transcript against all deities (built-in + custom).
 */
export function matchMantraToDeity(transcript, deities) {
  const raw = (transcript || '').trim();
  if (!raw) return null;

  const rawLower = raw.toLowerCase();
  const normalized = normalizeChantText(raw);
  const tokens = normalized.split(' ').filter((t) => t.length >= 2);
  const rawTokens = rawLower
    .replace(/[^\p{L}\p{N}\s\u0900-\u097F\u0F00-\u0FFF]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  let best = null;

  for (const deity of deities) {
    let score = 0;
    let matchedToken = '';

    for (const phrase of deity.phrases || []) {
      const pRaw = phrase.toLowerCase();
      const pNorm = normalizeChantText(phrase);
      if (rawLower.includes(pRaw) || (pNorm.length > 3 && normalized.includes(pNorm))) {
        score += 24;
        if (!matchedToken) matchedToken = phrase;
      }
    }

    const cleanName = normalizeChantText(
      deity.name.replace(/\b(lord|goddess|maa|shri|sri|devi|dev|yellow|green|white|protector|wisdom|bodhisattva|buddha)\b/gi, '')
    );
    if (cleanName.length >= 4 && normalized.includes(cleanName)) {
      score += 14;
      if (!matchedToken) matchedToken = deity.name;
    }

    // 3. Weighted keyword matching — STRICT whole-token matching for short words
    // so short names like "uma" never match inside "hanumate" or "ram" inside "shram".
    for (const kw of deity.keywords || []) {
      const kwNorm = normalizeChantText(kw.word);
      const kwRaw = kw.word.toLowerCase();
      const weight = kw.weight || 10;
      const isDevanagariOrTibetan = /[\u0900-\u0FFF]/.test(kwRaw);

      // Exact whole-token raw match (prevents "uma" inside "hanumate")
      if (rawTokens.includes(kwRaw)) {
        score += weight;
        if (!matchedToken) matchedToken = kw.word;
        continue;
      }

      // Allow substring match ONLY for Devanagari/Tibetan OR long unambiguous words (>= 7 chars)
      if ((isDevanagariOrTibetan && kwRaw.length >= 3 && rawLower.includes(kwRaw)) ||
          (!isDevanagariOrTibetan && kwNorm.length >= 7 && normalized.includes(kwNorm))) {
        score += weight * 0.94;
        if (!matchedToken) matchedToken = kw.word;
        continue;
      }

      // Exact phonetic whole-token match
      if (tokens.includes(kwNorm)) {
        score += weight * 0.92;
        if (!matchedToken) matchedToken = kw.word;
        continue;
      }

      // Check adjacent 2-word and 3-word joined tokens (catches "han uma te" -> "hanumate")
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

      // Token-level fuzzy match (catches STT misspellings like "hanumathi", "shibaya", "bheravaya")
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

    if (score > 0 && (!best || score > best.score)) {
      best = { deity, score, matchedToken };
    }
  }

  if (!best || best.score < 6.5) return null;
  const confidence = Math.min(99, Math.round(55 + (best.score / 28) * 44));
  return { deity: best.deity, score: best.score, confidence, matchedToken: best.matchedToken };
}

/**
 * Score an array of alternative speech transcripts (e.g. from SpeechRecognition
 * maxAlternatives) and return the highest-scoring confident deity match.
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
