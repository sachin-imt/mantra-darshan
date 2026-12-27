/**
 * Comprehensive Multi-Mantra Library (mantra-library.js)
 *
 * Maps every one of the 44 built-in deities to multiple authentic mantras:
 * Mool, Short Beej, Classical Beej, Gayatri, Vedic, Stotram / Dhyana,
 * Ashtakam, Chalisa, and Tibetan / Buddhist Heart & Long Mantras.
 */

export const MANTRA_LIBRARY = {
  // =========================================================================
  // HINDU GODS & GODDESSES (20)
  // =========================================================================
  hanuman: [
    { type: 'Mool Mantra', text: 'Om Shri Hanumate Namaha', devanagari: 'ॐ श्री हनुमते नमः' },
    { type: 'Beej Mantra', text: 'Om Ham Hanumate Namaha', devanagari: 'ॐ हं हनुमते नमः' },
    { type: 'Hanuman Gayatri', text: 'Om Anjaneyaya Vidmahe Vayuputraya Dheemahi Tanno Hanumat Prachodayat', devanagari: 'ॐ आंजनेयाय विद्महे वायुपुत्राय धीमहि तन्नो हनुमत् प्रचोदयात्' },
    { type: 'Chalisa Opening', text: 'Jai Hanuman Gyan Gun Sagar Jai Kapis Tihun Lok Ujagar', devanagari: 'जय हनुमान ज्ञान गुन सागर' },
    { type: 'Popular Chant', text: 'Jai Bajrang Bali Sankat Mochan', devanagari: 'जय बजरंग बली' },
    { type: 'Puranic Verse', text: 'Manojavam Maruta Tulya Vegam Jitendriyam Buddhimatam Varishtham', devanagari: 'मनोजवं मारुततुल्यवेगं' }
  ],
  shiva: [
    { type: 'Panchakshari', text: 'Om Namah Shivaya', devanagari: 'ॐ नमः शिवाय' },
    { type: 'Beej Mantra', text: 'Om Hraum Namah Shivaya', devanagari: 'ॐ ह्रौं नमः शिवाय' },
    { type: 'Maha Mrityunjaya', text: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat', devanagari: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्' },
    { type: 'Rudra Gayatri', text: 'Om Tatpurushaya Vidmahe Mahadevaya Dheemahi Tanno Rudrah Prachodayat', devanagari: 'ॐ तत्पुरुषाय विद्महे महादेवाय धीमहि तन्नो रुद्रः प्रचोदयात्' },
    { type: 'Chant', text: 'Har Har Mahadev Shambho', devanagari: 'हर हर महादेव' },
    { type: 'Karpura Gauram', text: 'Karpura Gauram Karunavataram Sansara Saram Bhujagendra Haram', devanagari: 'कर्पूरगौरं करुणावतारं' }
  ],
  ganesha: [
    { type: 'Beej / Mool', text: 'Om Gam Ganapataye Namaha', devanagari: 'ॐ गं गणपतये नमः' },
    { type: 'Short Mool', text: 'Om Shri Ganeshaya Namaha', devanagari: 'ॐ श्री गणेशाय नमः' },
    { type: 'Ganesha Gayatri', text: 'Om Ekadantaya Vidmahe Vakratundaya Dheemahi Tanno Danti Prachodayat', devanagari: 'ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि तन्नो दन्तिः प्रचोदयात्' },
    { type: 'Shloka', text: 'Vakratunda Mahakaya Suryakoti Samaprabha Nirvighnam Kuru Me Deva', devanagari: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ' },
    { type: 'Popular Chant', text: 'Ganpati Bappa Morya', devanagari: 'गणपति बप्पा मोरया' }
  ],
  krishna: [
    { type: 'Mool Mantra', text: 'Om Namo Bhagavate Vasudevaya', devanagari: 'ॐ नमो भगवते वासुदेवाय' },
    { type: 'Beej Mantra', text: 'Om Kleem Krishnaya Namaha', devanagari: 'ॐ क्लीं कृष्णाय नमः' },
    { type: 'Hare Krishna Mahamantra', text: 'Hare Krishna Hare Krishna Krishna Krishna Hare Hare Hare Rama Hare Rama Rama Rama Hare Hare', devanagari: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे' },
    { type: 'Krishna Gayatri', text: 'Om Damodaraya Vidmahe Rukmini Vallabhaya Dheemahi Tanno Krishnah Prachodayat', devanagari: 'ॐ दामोदराय विद्महे रुक्मिणी वल्लभाय धीमहि तन्नो कृष्णः प्रचोदयात्' },
    { type: 'Stotram', text: 'Shri Krishna Govinda Hare Murari He Natha Narayana Vasudeva', devanagari: 'श्री कृष्ण गोविन्द हरे मुरारी' },
    { type: 'Bhagavad Gita', text: 'Vasudeva Sutam Devam Kamsa Chanura Mardanam', devanagari: 'वसुदेवसुतं देवं' }
  ],
  durga: [
    { type: 'Beej / Mool', text: 'Om Dum Durgayei Namaha', devanagari: 'ॐ दुं दुर्गायै नमः' },
    { type: 'Navarna Mantra', text: 'Om Aim Hreem Kleem Chamundayai Vichche', devanagari: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे' },
    { type: 'Durga Dhyana', text: 'Sarva Mangala Mangalye Shive Sarvartha Sadhike Sharanye Tryambake Gauri Narayani Namostute', devanagari: 'सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके' },
    { type: 'Devi Suktam', text: 'Ya Devi Sarva Bhuteshu Shakti Rupena Samsthita', devanagari: 'या देवी सर्वभूतेषु' },
    { type: 'Durga Gayatri', text: 'Om Girijayai Vidmahe Shiva Priyayai Dheemahi Tanno Durga Prachodayat', devanagari: 'ॐ गिरिजायै विद्महे शिवप्रियायै धीमहि तन्नो दुर्गा प्रचोदयात्' }
  ],
  lakshmi: [
    { type: 'Beej / Mool', text: 'Om Shreem Mahalakshmiyei Namaha', devanagari: 'ॐ श्रीं महालक्ष्म्यै नमः' },
    { type: 'Ashtalakshmi', text: 'Om Hreem Shreem Lakshmibhyo Namaha', devanagari: 'ॐ ह्रीं श्रीं लक्ष्मीभ्यो नमः' },
    { type: 'Lakshmi Gayatri', text: 'Om Mahalakshmyai Cha Vidmahe Vishnu Patnyai Cha Dheemahi Tanno Lakshmi Prachodayat', devanagari: 'ॐ महालक्ष्म्यै च विद्महे विष्णुपत्न्यै च धीमहि तन्नो लक्ष्मीः प्रचोदयात्' },
    { type: 'Kamala Beej', text: 'Om Shreem Hreem Shreem Kamale Kamalalaye Prasida Prasida', devanagari: 'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद' }
  ],
  saraswati: [
    { type: 'Beej / Mool', text: 'Om Aim Saraswatyai Namaha', devanagari: 'ॐ ऐं सरस्वत्यै नमः' },
    { type: 'Saraswati Gayatri', text: 'Om Saraswatyai Vidmahe Brahmaputryai Dheemahi Tanno Devi Prachodayat', devanagari: 'ॐ सरस्वत्यै विद्महे ब्रह्मपुत्र्यै धीमहि तन्नो देवी प्रचोदयात्' },
    { type: 'Vandana', text: 'Ya Kundendu Tushara Hara Dhavala Ya Shubhra Vastravrita', devanagari: 'या कुन्देन्दु तुषारहार धवला' },
    { type: 'Prayer', text: 'Saraswati Namastubhyam Varade Kamarupini', devanagari: 'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि' }
  ],
  kali: [
    { type: 'Beej / Mool', text: 'Om Krim Kalikayei Namaha', devanagari: 'ॐ क्रीं कालिकायै नमः' },
    { type: 'Maha Kali', text: 'Om Kreem Kreem Kreem Hum Hum Hreem Hreem Dakshine Kalike', devanagari: 'ॐ क्रीं क्रीं क्रीं हूँ हूँ ह्रीं ह्रीं दक्षिणे कालिके' },
    { type: 'Kali Gayatri', text: 'Om Kalikayai Vidmahe Smashana Vasinyai Dheemahi Tanno Aghora Prachodayat', devanagari: 'ॐ कालिकायै विद्महे श्मशानवासिन्यै धीमहि तन्नो अघोरः प्रचोदयात्' },
    { type: 'Chant', text: 'Jai Maa Kali Adya Shakti', devanagari: 'जय माँ काली' }
  ],
  rama: [
    { type: 'Mool Mantra', text: 'Om Shri Ramaya Namaha', devanagari: 'ॐ श्री रामाय नमः' },
    { type: 'Beej Mantra', text: 'Om Ram Ramaya Namaha', devanagari: 'ॐ रां रामाय नमः' },
    { type: 'Taraka Mantra', text: 'Shri Ram Jai Ram Jai Jai Ram', devanagari: 'श्री राम जय राम जय जय राम' },
    { type: 'Rama Gayatri', text: 'Om Dasharathaya Vidmahe Sita Vallabhaya Dheemahi Tanno Ramah Prachodayat', devanagari: 'ॐ दाशरथाय विद्महे सीता वल्लभाय धीमहि तन्नो रामः प्रचोदयात्' },
    { type: 'Bhajan', text: 'Raghupati Raghav Raja Ram Patit Pavan Sita Ram', devanagari: 'रघुपति राघव राजा राम' }
  ],
  vishnu: [
    { type: 'Ashtakshari', text: 'Om Namo Narayanaya', devanagari: 'ॐ नमो नारायणाय' },
    { type: 'Short Mool', text: 'Om Vishnave Namaha', devanagari: 'ॐ विष्णवे नमः' },
    { type: 'Narayana Gayatri', text: 'Om Narayanaya Vidmahe Vasudevaya Dheemahi Tanno Vishnu Prachodayat', devanagari: 'ॐ नारायणाय विद्महे वासुदेवाय धीमहि तन्नो विष्णुः प्रचोदयात्' },
    { type: 'Dhyana Shloka', text: 'Shantakaram Bhujagashayanam Padmanabham Suresham', devanagari: 'शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं' },
    { type: 'Vishnu Sahasranama', text: 'Om Vishvam Vishnur Vashatkaro Bhuta Bhavya Bhavat Prabhuh', devanagari: 'विश्वं विष्णुर्वषट्कारो' }
  ],
  brahma: [
    { type: 'Mool Mantra', text: 'Om Brahmane Namaha', devanagari: 'ॐ ब्रह्मणे नमः' },
    { type: 'Brahma Gayatri', text: 'Om Vedatmanaya Vidmahe Hiranyagarbhaya Dheemahi Tanno Brahma Prachodayat', devanagari: 'ॐ वेदात्मनाय विद्महे हिरण्यगर्भाय धीमहि तन्नो ब्रह्मा प्रचोदयात्' },
    { type: 'Alternate Gayatri', text: 'Om Chaturmukhaya Vidmahe Kamandalu Dharaya Dheemahi Tanno Brahma Prachodayat', devanagari: 'ॐ चतुर्मुखाय विद्महे' }
  ],
  kartikeya: [
    { type: 'Mool Mantra', text: 'Om Saravana Bhavaya Namaha', devanagari: 'ॐ शरवण भवाय नमः' },
    { type: 'Short Mantra', text: 'Om Skandaya Namaha', devanagari: 'ॐ स्कन्दाय नमः' },
    { type: 'Skanda Gayatri', text: 'Om Tatpurushaya Vidmahe Mahasenaya Dheemahi Tanno Skandah Prachodayat', devanagari: 'ॐ तत्पुरुषाय विद्महे महासेनाय धीमहि तन्नो स्कन्दः प्रचोदयात्' },
    { type: 'Popular Chant', text: 'Vel Vel Muruga Vetri Vel Muruga', devanagari: 'वेल वेल मुरुगा' }
  ],
  narasimha: [
    { type: 'Mool Mantra', text: 'Om Namo Bhagavate Narasimhaya', devanagari: 'ॐ नमो भगवते नरसिंहाय' },
    { type: 'Ugram Viram', text: 'Om Ugram Viram Maha Vishnum Jvalantam Sarvato Mukham Nrisimham Bhishanam Bhadram Mrityu Mrityum Namamyaham', devanagari: 'ॐ उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम्' },
    { type: 'Narasimha Gayatri', text: 'Om Vajranakhaya Vidmahe Tikshnadamshtraya Dheemahi Tanno Narasimhah Prachodayat', devanagari: 'ॐ वज्रनखाय विद्महे तीक्ष्णदंष्ट्राय धीमहि तन्नो नरसिंहः प्रचोदयात्' }
  ],
  dattatreya: [
    { type: 'Beej / Mool', text: 'Om Dram Dattatreyaya Namaha', devanagari: 'ॐ द्रां दत्तात्रेयाय नमः' },
    { type: 'Dattatreya Gayatri', text: 'Om Digambaraya Vidmahe Yogirajaya Dheemahi Tanno Dattah Prachodayat', devanagari: 'ॐ दिगम्बराय विद्महे योगिराजाय धीमहि तन्नो दत्तः प्रचोदयात्' },
    { type: 'Popular Chant', text: 'Digambara Digambara Shripad Vallabh Digambara', devanagari: 'दिगम्बरा दिगम्बरा श्रीपाद वल्लभ दिगम्बरा' }
  ],
  parvati: [
    { type: 'Mool Mantra', text: 'Om Uma Maheswarabhyam Namaha', devanagari: 'ॐ उमा महेश्वराभ्यां नमः' },
    { type: 'Short Mool', text: 'Om Parvatyai Namaha', devanagari: 'ॐ पार्वत्यै नमः' },
    { type: 'Gauri Mantra', text: 'Om Gauriyai Namaha', devanagari: 'ॐ गौर्यै नमः' },
    { type: 'Swayamvara Parvati', text: 'Om Hreem Yogini Yogeswari Yoga Bhayankari Sakala Sthavara Jangamasya', devanagari: 'ॐ ह्रीं योगिनि योगेश्वरि' }
  ],
  radha: [
    { type: 'Mool Mantra', text: 'Om Hreem Radhikayei Namaha', devanagari: 'ॐ ह्रीं राधिकायै नमः' },
    { type: 'Short Mool', text: 'Om Radhayai Namaha', devanagari: 'ॐ राधायै नमः' },
    { type: 'Popular Chant', text: 'Radhe Radhe Barsane Wali Radhe', devanagari: 'राधे राधे' }
  ],
  gayatri: [
    { type: 'Gayatri Mahamantra', text: 'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat', devanagari: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्' }
  ],
  lalita: [
    { type: 'Mool Mantra', text: 'Om Aim Hreem Shreem Lalita Ambikayai Namaha', devanagari: 'ॐ ऐं ह्रीं श्रीं ललिताम्बिकायै नमः' },
    { type: 'Tripura Sundari', text: 'Om Aim Hreem Shreem Tripura Sundaryai Namaha', devanagari: 'ॐ ऐं ह्रीं श्रीं त्रिपुरसुन्दर्यै नमः' },
    { type: 'Lalita Gayatri', text: 'Om Sri Mahabhagayai Cha Vidmahe Kamarajayai Dheemahi Tanno Lalita Prachodayat', devanagari: 'ॐ महाभागायै च विद्महे' },
    { type: 'Panchadashi', text: 'Ka E I La Hreem Ha Sa Ka Ha La Hreem Sa Ka La Hreem', devanagari: 'कएईल ह्रीं हसकहल ह्रीं सकल ह्रीं' }
  ],
  annapurna: [
    { type: 'Mool Mantra', text: 'Om Annapurnaye Namaha', devanagari: 'ॐ अन्नपूर्णायै नमः' },
    { type: 'Annapurna Stotram', text: 'Annapurne Sadapurne Shankara Prana Vallabhe Jnana Vairagya Sidhyartham Bhiksham Dehi Cha Parvati', devanagari: 'अन्नपूर्णे सदापूर्णे शङ्करप्राणवल्लभे' },
    { type: 'Opening Line', text: 'Nityanandakari Varabhayakari Soundaryaratnakari', devanagari: 'नित्यानन्दकरी वराभयकरी' }
  ],
  bagalamukhi: [
    { type: 'Mool Mantra', text: 'Om Hlreem Bagalamukhi Sarva Dushtanam Vacham Mukham Padam Stambhaya Jihvaam Kilaya Buddhim Vinashaya Hlreem Om Svaha', devanagari: 'ॐ ह्लीं बगलामुखि सर्वदुष्टानां वाचं मुखं पदं स्तम्भय' },
    { type: 'Short Beej', text: 'Om Hleem Bagalamukhi Namaha', devanagari: 'ॐ ह्लीं बगलामुखि नमः' },
    { type: 'Pitambara Form', text: 'Jai Maa Pitambara Bagalamukhi', devanagari: 'जय माँ पीताम्बरा' }
  ],

  // =========================================================================
  // BHAIRAV FORMS (3)
  // =========================================================================
  kaal_bhairav: [
    { type: 'Mool Mantra', text: 'Om Kaal Bhairavaya Namaha', devanagari: 'ॐ काल भैरवाय नमः' },
    { type: 'Short Mool', text: 'Om Bhairavaya Namaha', devanagari: 'ॐ भैरवाय नमः' },
    { type: 'Beej Mantra', text: 'Om Bhram Bhairavaya Namaha', devanagari: 'ॐ भ्रं भैरवाय नमः' },
    { type: 'Ashtakam Opening', text: 'Deva Raja Sevyamana Pavana Anghri Pankajam', devanagari: 'देवराज सेव्यमान पावनांघ्रि पंकजम्' }
  ],
  batuk_bhairav: [
    { type: 'Apad Uddharana', text: 'Om Hreem Batukaya Apad Uddharanaya Kuru Kuru Batukaya Hreem Om', devanagari: 'ॐ ह्रीं बटुकाय आपदुद्धारणाय कुरु कुरु बटुकाय ह्रीं ॐ' },
    { type: 'Short Mool', text: 'Om Hreem Batukanathaya Namaha', devanagari: 'ॐ ह्रीं बटुकनाथाय नमः' },
    { type: 'Name Mantra', text: 'Om Batuk Bhairavaya Namaha', devanagari: 'ॐ बटुक भैरवाय नमः' }
  ],
  swarna_bhairav: [
    { type: 'Mool Mantra', text: 'Om Aim Hreem Shreem Swarna Akarshana Bhairavaya Namaha', devanagari: 'ॐ ऐं ह्रीं श्रीं स्वर्णाकर्षण भैरवाय नमः' },
    { type: 'Wealth Mantra', text: 'Om Shreem Hreem Kleem Swarna Akarshana Bhairavaya Mama Daridrya Vinashanaya Phat', devanagari: 'ॐ श्रीं ह्रीं क्लीं स्वर्णाकर्षण भैरवाय' },
    { type: 'Long Mantra', text: 'Om Namo Bhagavate Swarna Akarshana Bhairavaya Dhana Dhanya Vriddhikaraya', devanagari: 'ॐ नमो भगवते स्वर्णाकर्षण भैरवाय' }
  ],

  // =========================================================================
  // NAVAGRAHA — ALL 9 PLANETS (9)
  // =========================================================================
  surya: [
    { type: 'Classical Beej', text: 'Om Hram Hreem Hraum Sah Suryaya Namaha', devanagari: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः' },
    { type: 'Short Beej', text: 'Om Ghrini Suryaya Namaha', devanagari: 'ॐ घृणि सूर्याय नमः' },
    { type: 'Puranic / Nama', text: 'Om Suryaya Namaha', devanagari: 'ॐ सूर्याय नमः' },
    { type: 'Surya Gayatri', text: 'Om Ashwadhwajaya Vidmahe Pashahastaya Dheemahi Tanno Suryah Prachodayat', devanagari: 'ॐ अश्वध्वजाय विद्महे पाशहस्ताय धीमहि तन्नो सूर्यः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Aa Krishnena Rajasa Vartamano Niveshayannamritam Martyam Cha Hiranyayena Savita Rathena', devanagari: 'ॐ आ कृष्णेन रजसा वर्तमानो' }
  ],
  chandra: [
    { type: 'Classical Beej', text: 'Om Shram Shreem Shraum Sah Chandraya Namaha', devanagari: 'ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः' },
    { type: 'Short Beej', text: 'Om Chan Chandraye Namah', devanagari: 'ॐ चं चन्द्राय नमः' },
    { type: 'Short Beej', text: 'Om Som Somaya Namaha', devanagari: 'ॐ सों सोमाय नमः' },
    { type: 'Puranic / Nama', text: 'Om Chandraya Namaha', devanagari: 'ॐ चन्द्राय नमः' },
    { type: 'Chandra Gayatri', text: 'Om Padmadhwajaya Vidmahe Hema Roopaya Dheemahi Tanno Chandrah Prachodayat', devanagari: 'ॐ पद्मध्वजाय विद्महे हेमरूपाय धीमहि तन्नो चन्द्रः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Imam Deva Asapatnam Suvadhvam Mahate Kshatraya', devanagari: 'ॐ इमं देवा असपत्नं सुवध्वं' }
  ],
  mangala: [
    { type: 'Short Beej', text: 'Om Mam Mangalaya Namaha', devanagari: 'ॐ मं मंगलाय नमः' },
    { type: 'Short Variant', text: 'Om Mam Mangalay Namah', devanagari: 'ॐ मं मंगलाय नमः' },
    { type: 'Classical Beej', text: 'Om Kram Kreem Kraum Sah Bhaumaya Namaha', devanagari: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः' },
    { type: 'Beej Triplet', text: 'Om Kram Kreem Krom', devanagari: 'ॐ क्रां क्रीं क्रौं' },
    { type: 'Puranic / Nama', text: 'Om Angarakaya Namaha', devanagari: 'ॐ अंगारकाय नमः' },
    { type: 'Mangala Gayatri', text: 'Om Veeradhawajaya Vidmahe Vighnahastaya Dheemahi Tanno Bhaumah Prachodayat', devanagari: 'ॐ वीरध्वजाय विद्महे विघ्नहस्ताय धीमहि तन्नो भौमः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Agnimurdha Divah Kakut Patih Prithivya Ayam', devanagari: 'ॐ अग्निमूर्धा दिवः ककुत्पतिः' }
  ],
  budha: [
    { type: 'Classical Beej', text: 'Om Bram Breem Braum Sah Budhaya Namaha', devanagari: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः' },
    { type: 'Short Beej', text: 'Om Bum Budhaya Namaha', devanagari: 'ॐ बुं बुधाय नमः' },
    { type: 'Puranic / Nama', text: 'Om Budhaya Namaha', devanagari: 'ॐ बुधाय नमः' },
    { type: 'Budha Gayatri', text: 'Om Gajadhwajaya Vidmahe Sukhahastaya Dheemahi Tanno Budhah Prachodayat', devanagari: 'ॐ गजध्वजाय विद्महे सुखहस्ताय धीमहि तन्नो बुधः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Udbudhyasvagne Prati Jagrihi Tvam', devanagari: 'ॐ उद्बुध्यस्वाग्ने प्रति जागृहि' }
  ],
  brihaspati: [
    { type: 'Classical Beej', text: 'Om Gram Greem Graum Sah Gurave Namaha', devanagari: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः' },
    { type: 'Short Beej', text: 'Om Brim Brihaspataye Namaha', devanagari: 'ॐ बृं बृहस्पतये नमः' },
    { type: 'Puranic / Nama', text: 'Om Gurave Namaha', devanagari: 'ॐ गुरवे नमः' },
    { type: 'Vedic Mantra', text: 'Om Brihaspate Ati Yadaryo Arhad Dyumadvibhati Kratumajjaneshu', devanagari: 'ॐ बृहस्पते अति यदर्यो अर्हद्' },
    { type: 'Guru Gayatri', text: 'Om Vrishabhadwajaya Vidmahe Krunihastaya Dheemahi Tanno Guruh Prachodayat', devanagari: 'ॐ वृषभध्वजाय विद्महे कृणिहस्ताय धीमहि तन्नो गुरुः प्रचोदयात्' }
  ],
  shukra: [
    { type: 'Classical Beej', text: 'Om Dram Dreem Draum Sah Shukraya Namaha', devanagari: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः' },
    { type: 'Short Beej', text: 'Om Shum Shukraya Namaha', devanagari: 'ॐ शुं शुक्राय नमः' },
    { type: 'Puranic / Nama', text: 'Om Shukraya Namaha', devanagari: 'ॐ शुक्राय नमः' },
    { type: 'Shukra Gayatri', text: 'Om Ashwadhwajaya Vidmahe Dhanurhastaya Dheemahi Tanno Shukrah Prachodayat', devanagari: 'ॐ अश्वध्वजाय विद्महे धनुर्हस्ताय धीमहि तन्नो शुक्रः प्रचोदयात्' }
  ],
  shani: [
    { type: 'Short Beej', text: 'Om Sham Shanishcharaya Namaha', devanagari: 'ॐ शं शनैश्चराय नमः' },
    { type: 'Short Variant', text: 'Om Sam Shanishcharaya Namaha', devanagari: 'ॐ सं शनैश्चराय नमः' },
    { type: 'Classical Beej', text: 'Om Pram Preem Praum Sah Shanaischaraya Namaha', devanagari: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः' },
    { type: 'Shani Gayatri', text: 'Om Kakadhwajaya Vidmahe Khadgahastaya Dheemahi Tanno Mandah Prachodayat', devanagari: 'ॐ काकध्वजाय विद्महे खड्गहस्ताय धीमहि तन्नो मन्दः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Shanno Devirabhishtaya Apo Bhavantu Peetaye', devanagari: 'ॐ शन्नो देवीरभिष्टय आपो भवन्तु पीतये' },
    { type: 'Puranic Stotra', text: 'Nilanjana Samabhasam Raviputram Yamagrajam', devanagari: 'नीलाञ्जन समाभासं रविपुत्रं यमाग्रजम्' }
  ],
  rahu: [
    { type: 'Short Beej', text: 'Om Rang Rahave Namaha', devanagari: 'ॐ रां राहवे नमः' },
    { type: 'Short Variant', text: 'Om Ram Rahave Namaha', devanagari: 'ॐ रं राहवे नमः' },
    { type: 'Classical Beej', text: 'Om Bhram Bhreem Bhraum Sah Rahave Namaha', devanagari: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः' },
    { type: 'Puranic / Nama', text: 'Om Rahave Namaha', devanagari: 'ॐ राहवे नमः' },
    { type: 'Rahu Gayatri', text: 'Om Nagadhwajaya Vidmahe Padmahastaya Dheemahi Tanno Rahuh Prachodayat', devanagari: 'ॐ नागध्वजाय विद्महे पद्महस्ताय धीमहि तन्नो राहुः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Kaya Naschitra Abhuvadooti Sadavridhah Sakha', devanagari: 'ॐ कया नश्चित्र आभुवदूती' }
  ],
  ketu: [
    { type: 'Short Beej', text: 'Om Kem Ketave Namaha', devanagari: 'ॐ कें केतवे नमः' },
    { type: 'Short Variant', text: 'Om Kem Ketve Namaha', devanagari: 'ॐ कें केत्वे नमः' },
    { type: 'Classical Beej', text: 'Om Stram Streem Straum Sah Ketave Namaha', devanagari: 'ॐ स्त्रां स्त्रीं स्त्रौं सः केतवे नमः' },
    { type: 'Puranic / Nama', text: 'Om Ketave Namaha', devanagari: 'ॐ केतवे नमः' },
    { type: 'Ketu Gayatri', text: 'Om Ashwadhwajaya Vidmahe Shoolahastaya Dheemahi Tanno Ketuh Prachodayat', devanagari: 'ॐ अश्वध्वजाय विद्महे शूलहस्ताय धीमहि तन्नो केतुः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Ketum Krinvannaketave Pesho Marya Apeshase', devanagari: 'ॐ केतुं कृण्वन्नकेतवे' }
  ],

  // =========================================================================
  // TIBETAN & BUDDHIST DEITIES (12)
  // =========================================================================
  avalokiteshvara: [
    { type: 'Heart Mantra', text: 'Om Mani Padme Hum', devanagari: 'ॐ मणि पद्मे हूँ' },
    { type: 'Tibetan Pronunciation', text: 'Om Mani Peme Hung', devanagari: 'ॐ मणि पेमे हूँ' },
    { type: 'East Asian', text: 'Namo Guan Shi Yin Pusa' }
  ],
  green_tara: [
    { type: 'Heart Mantra', text: 'Om Tare Tuttare Ture Soha', devanagari: 'ॐ तारे तुत्तारे तुरे स्वाहा' },
    { type: 'Sanskrit Form', text: 'Om Tare Tuttare Ture Svaha', devanagari: 'ॐ तारे तुत्तारे तुरे स्वाहा' }
  ],
  white_tara: [
    { type: 'Longevity Mantra', text: 'Om Tare Tuttare Ture Mama Ayuh Punya Jnana Pushtim Kuru Soha', devanagari: 'ॐ तारे तुत्तारे तुरे मम आयुः पुण्य ज्ञान पुष्टिं कुरु स्वाहा' },
    { type: 'Sanskrit Variant', text: 'Om Tare Tuttare Ture Mama Ayur Punye Jnana Pushtim Kuru Svaha' }
  ],
  medicine_buddha: [
    { type: 'Tibetan Heart Mantra', text: 'Tayata Om Bekandze Bekandze Maha Bekandze Radza Samudgate Soha' },
    { type: 'Sanskrit Form', text: 'Tadyatha Om Bhaisajye Bhaisajye Mahabhaisajye Bhaisajyaraja Samudgate Svaha', devanagari: 'तद्यथा ॐ भैषज्ये भैषज्ये महाभैषज्ये राज समुद्गते स्वाहा' }
  ],
  manjushri: [
    { type: 'Wisdom Mantra', text: 'Om A Ra Pa Ca Na Dhih', devanagari: 'ॐ अ र प च न धीः' },
    { type: 'Tibetan Variant', text: 'Om Ah Ra Pa Tsa Na Dhih' }
  ],
  padmasambhava: [
    { type: 'Vajra Guru Mantra', text: 'Om Ah Hum Vajra Guru Padma Siddhi Hum', devanagari: 'ॐ आः हूँ वज्र गुरु पद्म सिद्धि हूँ' },
    { type: 'Tibetan Pronunciation', text: 'Om Ah Hung Benza Guru Pema Siddhi Hung' }
  ],
  shakyamuni: [
    { type: 'Heart Mantra', text: 'Om Muni Muni Maha Muniye Soha', devanagari: 'ॐ मुनि मुनि महामुनये स्वाहा' },
    { type: 'Full Mantra', text: 'Om Muni Muni Mahamuni Shakyamuni Svaha', devanagari: 'ॐ मुनि मुनि महामुनि शाक्यमुनि स्वाहा' },
    { type: 'Three Refuges', text: 'Buddham Sharanam Gacchami Dhammam Sharanam Gacchami Sangham Sharanam Gacchami', devanagari: 'बुद्धं शरणं गच्छामि' },
    { type: 'Theravada', text: 'Namo Tassa Bhagavato Arahato Sammasambuddhassa' }
  ],
  amitabha: [
    { type: 'Heart Mantra', text: 'Om Ami Dewa Hrih', devanagari: 'ॐ अमि देवा ह्रीः' },
    { type: 'Pure Land', text: 'Namo Amitabha Buddha' },
    { type: 'East Asian', text: 'Namo Amituofo Namu Amida Butsu' }
  ],
  vajrapani: [
    { type: 'Heart Mantra', text: 'Om Vajrapani Hum', devanagari: 'ॐ वज्रपाणि हूँ' },
    { type: 'Protection Mantra', text: 'Om Vajrapani Hum Phat' },
    { type: 'Tibetan Form', text: 'Om Benza Pani Hung' }
  ],
  vajrasattva: [
    { type: 'Short Mantra', text: 'Om Benza Satto Hum', devanagari: 'ॐ वज्रसत्त्व हूँ' },
    { type: 'Sanskrit Short', text: 'Om Vajrasattva Hum' },
    { type: 'Hundred-Syllable Opening', text: 'Om Vajrasattva Samaya Manupalaya' }
  ],
  dzambhala: [
    { type: 'Yellow Dzambhala', text: 'Om Dzambhala Jalendraye Svaha', devanagari: 'ॐ जम्भल जलेन्द्राय स्वाहा' },
    { type: 'Tibetan Pronunciation', text: 'Om Dzambhala Dzalendraye Soha' },
    { type: 'Krodha Form', text: 'Om Padma Krodha Arya Dzambhala Hum Phat' }
  ],
  mahakala: [
    { type: 'Heart Mantra', text: 'Om Shri Mahakala Hum Phat', devanagari: 'ॐ श्री महाकाल हूँ फट्' },
    { type: 'Short Mantra', text: 'Om Mahakala Hum Phat' }
  ]
};

export function getMantrasForDeity(deityId) {
  return MANTRA_LIBRARY[deityId] || [];
}

export function getTotalMantraCount() {
  return Object.values(MANTRA_LIBRARY).reduce((sum, list) => sum + list.length, 0);
}
