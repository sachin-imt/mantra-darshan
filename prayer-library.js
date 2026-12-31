/**
 * Popular Prayers Library (prayer-library.js)
 *
 * Provides a clean, readable English (transliteration) and Native Script
 * (Hindi/Sanskrit Devanagari, Punjabi Gurmukhi, or Tibetan) version of each
 * deity's most popular prayer for the translucent scrollable overlay sheath.
 */

export const POPULAR_PRAYERS = {
  hanuman: {
    title: 'Hanuman Chalisa',
    nativeTitle: 'श्री हनुमान चालीसा',
    nativeLangLabel: 'हिंदी',
    en: `Shri Guru Charan Saroj Raj, Nij Man Mukur Sudhari
Barnau Raghubar Bimal Jasu, Jo Dayaku Phal Chari
Buddhiheen Tanu Janike, Sumirau Pavan Kumar
Bal Buddhi Vidya Dehu Mohi, Harahu Kalesh Vikar

Jai Hanuman Gyan Gun Sagar
Jai Kapis Tihun Lok Ujagar
Ram Doot Atulit Bal Dhama
Anjani Putra Pavan Sut Nama

Mahabir Bikram Bajrangi
Kumati Nivar Sumati Ke Sangi
Kanchan Baran Biraj Subesa
Kanan Kundal Kunchit Kesa

Hath Bajra Aur Dhwaja Birajai
Kandhe Moonj Janeu Sajai
Shankar Suvan Kesari Nandan
Tej Pratap Maha Jag Bandan

Vidyavan Guni Ati Chatur
Ram Kaj Karibe Ko Aatur
Prabhu Charitra Sunibe Ko Rasiya
Ram Lakhan Sita Man Basiya

Sukshma Roop Dhari Siyahi Dikhava
Bikat Roop Dhari Lanka Jarava
Bhim Roop Dhari Asur Sanhare
Ramachandra Ke Kaj Sanware

Laye Sanjivan Lakhan Jiyaye
Shri Raghubir Harashi Ur Laye
Raghupati Kinhi Bahut Badai
Tum Mama Priya Bharat Hi Sam Bhai

Pavan Tanay Sankat Haran
Mangal Murti Roop
Ram Lakhan Sita Sahit
Hriday Basahu Sur Bhoop`,
    native: `श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।
बरनऊँ रघुबर बिमल जसु, जो दायकु फल चारि॥
बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।
बल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥

जय हनुमान ज्ञान गुन सागर।
जय कपीस तिहुँ लोक उजागर॥
राम दूत अतुलित बल धामा।
अंजनि-पुत्र पवनसुत नामा॥

महाबीर बिक्रम बजरंगी।
कुमति निवार सुमति के संगी॥
कंचन बरन बिराज सुबेसा।
कानन कुंडल कुंचित केसा॥

हाथ बज्र औ ध्वजा बिराजै।
काँधे मूँज जनेऊ साजै॥
संकर सुवन केसरीनंदन।
तेज प्रताप महा जग बंदन॥

बिद्यावान गुनी अति चातुर।
राम काज करिबे को आतुर॥
प्रभु चरित्र सुनिबे को रसिया।
राम लखन सीता मन बसिया॥

सूक्ष्म रूप धरि सियहिं दिखावा।
बिकट रूप धरि लंक जरावा॥
भीम रूप धरि असुर सँहारे।
रामचंद्र के काज सँवारे॥

लाय सजीवन लखन जियाये।
श्रीरघुबीर हरषि उर लाये॥
रघुपति कीन्ही बहुत बड़ाई।
तुम मम प्रिय भरतहि सम भाई॥

पवनतनय संकट हरन, मंगल मूरति रूप।
राम लखन सीता सहित, हृदय बसहु सुर भूप॥`
  },
  shiva: {
    title: 'Om Jai Shiv Omkara',
    nativeTitle: 'शिव आरती एवं महामृत्युंजय मंत्र',
    nativeLangLabel: 'हिंदी',
    en: `Om Tryambakam Yajamahe
Sugandhim Pushtivardhanam
Urvarukamiva Bandhanan
Mrityor Mukshiya Maamritat

Om Jai Shiv Omkara, Swami Jai Shiv Omkara
Brahma Vishnu Sadashiva, Ardhangi Dhara
Om Jai Shiv Omkara

Ekanan Chaturanan, Panchanan Raje
Hamsanan Garudasan, Vrishvahan Saje
Om Jai Shiv Omkara

Do Bhuj Char Chaturbhuj, Dash Bhuj Ati Sohe
Tinon Roop Nirakhta, Tribhuvan Jan Mohe
Om Jai Shiv Omkara

Akshamala Vanmala, Mundmala Dhari
Tripurari Kansari, Kar Mala Dhari
Om Jai Shiv Omkara

Shvetambar Pitambar, Baghambar Ange
Sanakadik Brahmadik, Bhutadik Sange
Om Jai Shiv Omkara

Kar Ke Madhya Kamandalu, Chakra Trishul Dhari
Sukh Karta Dukh Harta, Jag Palan Kari
Om Jai Shiv Omkara`,
    native: `ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।
उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्॥

ॐ जय शिव ओंकारा, स्वामी जय शिव ओंकारा।
ब्रह्मा, विष्णु, सदाशिव, अर्द्धांगी धारा॥
ॐ जय शिव ओंकारा॥

एकानन चतुरानन पंचानन राजे।
हंसासन गरुड़ासन वृषवाहन साजे॥
ॐ जय शिव ओंकारा॥

दो भुज चार चतुर्भुज दसभुज अति सोहे।
तीनों रूप निरखते त्रिभुवन जन मोहे॥
ॐ जय शिव ओंकारा॥

अक्षमाला वनमाला मुण्डमाला धारी।
त्रिपुरारी कंसारी कर माला धारी॥
ॐ जय शिव ओंकारा॥

श्वेताम्बर पीताम्बर बाघम्बर अंगे।
सनकादिक ब्रह्मादिक भूतादिक संगे॥
ॐ जय शिव ओंकारा॥

कर के मध्य कमण्डलु चक्र त्रिशूल धारी।
सुखकर्ता दुखहर्ता जगपालनकारी॥
ॐ जय शिव ओंकारा॥`
  },
  ganesha: {
    title: 'Ganesh Aarti (Jai Ganesh Deva)',
    nativeTitle: 'श्री गणेश आरती',
    nativeLangLabel: 'हिंदी',
    en: `Vakratunda Mahakaya Suryakoti Samaprabha
Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada

Jai Ganesh Jai Ganesh Jai Ganesh Deva
Mata Jaki Parvati, Pita Mahadeva

Ekadant Dayavant Char Bhuja Dhari
Mathe Sindoor Sohe, Muse Ki Savari

Paan Chadhe Phool Chadhe, Aur Chadhe Mewa
Ladduan Ka Bhog Lage, Sant Karein Seva

Andhan Ko Aankh Det, Kodhiyan Ko Kaya
Banjhan Ko Putra Det, Nirdhan Ko Maya

Soor Shyam Sharan Aaye, Safal Kije Seva
Mata Jaki Parvati, Pita Mahadeva
Jai Ganesh Jai Ganesh Jai Ganesh Deva`,
    native: `वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥

जय गणेश, जय गणेश, जय गणेश देवा।
माता जाकी पार्वती, पिता महादेवा॥

एक दन्त दयावन्त, चार भुजा धारी।
माथे सिन्दूर सोहै, मूसे की सवारी॥

पान चढ़े फल चढ़े, और चढ़े मेवा।
लड्डुअन का भोग लगे, सन्त करें सेवा॥

अन्धन को आँख देत, कोढ़ियन को काया।
बाँझन को पुत्र देत, निर्धन को माया॥

सूर श्याम शरण आए, सफल कीजे सेवा।
माता जाकी पार्वती, पिता महादेवा॥
जय गणेश, जय गणेश, जय गणेश देवा॥`
  },
  vishnu: {
    title: 'Om Jai Jagdish Hare',
    nativeTitle: 'ॐ जय जगदीश हरे',
    nativeLangLabel: 'हिंदी',
    en: `Shantakaram Bhujagashayanam Padmanabham Suresham
Vishvadharam Gagana Sadrisham Meghavarnam Shubhangam

Om Jai Jagdish Hare, Swami Jai Jagdish Hare
Bhakt Jano Ke Sankat, Kshan Mein Door Kare

Jo Dhyave Phal Pave, Dukh Binse Man Ka
Sukh Sampati Ghar Aave, Kasht Mite Tan Ka

Mat Pita Tum Mere, Sharan Gahun Main Kiski
Tum Bin Aur Na Dooja, Aas Karun Main Jiski

Tum Puran Paramatma, Tum Antaryami
Para Brahma Parameshwar, Tum Sab Ke Swami

Tum Karuna Ke Sagar, Tum Palankarta
Main Moorakh Khal Kami, Kripa Karo Bharta

Tan Man Dhan Sab Hai Tera, Swami Sab Kuchh Hai Tera
Tera Tujhko Arpan, Kya Lage Mera
Om Jai Jagdish Hare`,
    native: `शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं।
विश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम्॥

ॐ जय जगदीश हरे, स्वामी जय जगदीश हरे।
भक्त जनों के संकट, क्षण में दूर करे॥

जो ध्यावे फल पावे, दुःख बिनसे मन का।
सुख सम्पत्ति घर आवे, कष्ट मिटे तन का॥

मात-पिता तुम मेरे, शरण गहूँ मैं किसकी।
तुम बिन और न दूजा, आस करूँ मैं जिसकी॥

तुम पूरण परमात्मा, तुम अन्तर्यामी।
पारब्रह्म परमेश्वर, तुम सबके स्वामी॥

तुम करुणा के सागर, तुम पालनकर्ता।
मैं मूरख खल कामी, कृपा करो भर्ता॥

तन मन धन सब है तेरा, स्वामी सब कुछ है तेरा।
तेरा तुझको अर्पण, क्या लागे मेरा॥
ॐ जय जगदीश हरे॥`
  },
  krishna: {
    title: 'Aarti Kunj Bihari Ki',
    nativeTitle: 'आरती कुंज बिहारी की',
    nativeLangLabel: 'हिंदी',
    en: `Aarti Kunj Bihari Ki
Shri Girdhar Krishna Murari Ki

Gale Mein Baijanti Mala
Bajave Murli Madhur Bala
Shravan Mein Kundal Jhalakala
Nand Ke Anand Nandlala

Gagan Sam Ang Kanti Kali
Radhika Chamak Rahi Aali
Latan Mein Thadhe Banmali
Bhramar Si Alak Kasturi Tilak
Chandra Si Jhalak, Lalit Chhavi Shyama Pyari Ki

Kanakmaya Mor Mukut Bilasai
Devata Darshan Ko Tarasai
Gagan Son Suman Raasi Barasai
Baje Murchhang Madhur Mridang
Gwalini Sang, Atul Rati Gop Kumari Ki`,
    native: `आरती कुंज बिहारी की।
श्री गिरधर कृष्ण मुरारी की॥

गले में बैजन्ती माला, बजावै मुरली मधुर बाला।
श्रवण में कुण्डल झलकाला, नन्द के आनन्द नन्दलाला॥

गगन सम अंग कान्ति काली, राधिका चमक रही आली।
लतन में ठाढ़े बनमाली, भ्रमर सी अलक, कस्तूरी तिलक।
चन्द्र सी झलक, ललित छवि श्यामा प्यारी की॥

कनकमय मोर मुकुट बिलसै, देवता दरशन को तरसैं।
गगन सों सुमन रासि बरसै, बाजै मुरचंग, मधुर मृदंग।
ग्वालिनी संग, अतुल रति गोप कुमारी की॥`
  },
  durga: {
    title: 'Jai Ambe Gauri (Durga Aarti)',
    nativeTitle: 'जय अम्बे गौरी',
    nativeLangLabel: 'हिंदी',
    en: `Sarva Mangala Mangalye Shive Sarvartha Sadhike
Sharanye Tryambake Gauri Narayani Namostute

Jai Ambe Gauri, Maiya Jai Shyama Gauri
Tumko Nishdin Dhyavat, Hari Brahma Shivri

Maang Sindoor Virajat, Tiko Mrigamad Ko
Ujjval Se Do Naina, Chandravadan Niko

Kanak Saman Kalevar, Raktambar Raje
Raktpushp Gal Mala, Kanthan Par Saje

Kehari Vahan Rajat, Khadag Khappar Dhari
Sur Nar Munijan Sevat, Tinke Dukh Hari

Kanan Kundal Shobhit, Nasagre Moti
Kotik Chandra Divakar, Sam Rajat Jyoti

Shumbh Nishumbh Bidare, Mahishasur Ghati
Dhumra Vilochan Naina, Nishdin Madmati`,
    native: `सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके।
शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥

जय अम्बे गौरी, मैया जय श्यामा गौरी।
तुमको निशदिन ध्यावत, हरि ब्रह्मा शिवरी॥

माँग सिन्दूर विराजत, टीको मृगमद को।
उज्ज्वल से दोउ नैना, चन्द्रवदन नीको॥

कनक समान कलेवर, रक्ताम्बर राजै।
रक्तपुष्प गल माला, कण्ठन पर साजै॥

केहरि वाहन राजत, खड्ग खप्पर धारी।
सुर-नर मुनिजन सेवत, तिनके दुखहारी॥

कानन कुण्डल शोभित, नासाग्रे मोती।
कोटिक चन्द्र दिवाकर, सम राजत ज्योति॥

शुम्भ-निशुम्भ बिदारे, महिषासुर घाती।
धूम्र विलोचन नैना, निशदिन मदमाती॥`
  },
  lakshmi: {
    title: 'Om Jai Lakshmi Mata',
    nativeTitle: 'ॐ जय लक्ष्मी माता',
    nativeLangLabel: 'हिंदी',
    en: `Om Jai Lakshmi Mata, Maiya Jai Lakshmi Mata
Tumko Nishdin Sevat, Hari Vishnu Vidhata

Uma Rama Brahmani, Tum Hi Jag Mata
Surya Chandrama Dhyavat, Narad Rishi Gata

Durga Roop Niranjani, Sukh Sampati Data
Jo Koi Tumko Dhyavat, Riddhi Siddhi Dhan Pata

Tum Patal Nivasini, Tum Hi Shubh Data
Karma Prabhav Prakashini, Bhav Nidhi Ki Trata

Jis Ghar Mein Tum Rahti, Sab Sadgun Aata
Sab Sambhav Ho Jata, Man Nahi Ghabrata`,
    native: `ॐ जय लक्ष्मी माता, मैया जय लक्ष्मी माता।
तुमको निशदिन सेवत, हरि विष्णु विधाता॥

उमा, रमा, ब्रह्माणी, तुम ही जग-माता।
सूर्य-चन्द्रमा ध्यावत, नारद ऋषि गाता॥

दुर्गा रूप निरंजनी, सुख सम्पत्ति दाता।
जो कोई तुमको ध्यावत, ऋद्धि-सिद्धि धन पाता॥

तुम पाताल-निवासिनी, तुम ही शुभदाता।
कर्म-प्रभाव-प्रकाशिनी, भवनिधि की त्राता॥

जिस घर में तुम रहतीं, सब सद्गुण आता।
सब सम्भव हो जाता, मन नहीं घबराता॥`
  },
  rama: {
    title: 'Shri Ramchandra Kripalu (Ram Stuti)',
    nativeTitle: 'श्री रामचन्द्र कृपालु भजुमन',
    nativeLangLabel: 'हिंदी',
    en: `Shri Ramachandra Kripalu Bhajman
Haran Bhav Bhay Darunam
Navkanj Lochan Kanjmukh
Kar Kanj Pad Kanjarunam

Kandarp Aganit Amit Chhavi
Nav Neel Neeraj Sundaram
Pat Peet Manahu Tadit Ruchi Shuchi
Naumi Janak Sutavaram

Bhaju Dinabandhu Dinesh Danava
Daitya Vansha Nikandanam
Raghunand Anand Kand Kaushal
Chand Dasharath Nandanam

Sir Mukut Kundal Tilak Charu
Udaru Anga Vibhushanam
Ajanubhuj Shar Chap Dhar
Sangram Jit Khar Dushanam`,
    native: `श्रीरामचन्द्र कृपालु भजुमन हरण भवभय दारुणम्।
नवकंज लोचन कंजमुख कर कंज पद कंजारुणम्॥

कन्दर्प अगणित अमित छवि नव नील नीरद सुन्दरम्।
पटपीत मानहुँ तडित रुचि शुचि नौमि जनक सुतावरम्॥

भजु दीनबन्धु दिनेश दानव दैत्यवंश निकन्दनम्।
रघुनन्द आनन्दकन्द कोशलचन्द्र दशरथ नन्दनम्॥

सिर मुकुट कुण्डल तिलक चारु उदारु अङ्ग विभूषणम्।
आजानुभुज शर चाप धर संग्राम जित खरदूषणम्॥`
  },
  kaal_bhairav: {
    title: 'Kalabhairavashtakam',
    nativeTitle: 'कालभैरवाष्टकम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Deva Raja Sevyamana Pavana Anghri Pankajam
Vyala Yajna Sutram Indu Shekharam Kripakaram
Naradadi Yogi Vrinda Vanditam Digambaram
Kashika Pura Adhinatha Kalabhairavam Bhaje

Bhanu Koti Bhasvaram Bhavabdhi Tarakam Param
Neela Kantham Ipsitartha Dayakam Trilochanam
Kalakalam Ambujaksham Aksha Shulam Aksharam
Kashika Pura Adhinatha Kalabhairavam Bhaje

Shula Tanka Pasha Danda Pani Madi Karanam
Shyama Kayam Adi Devam Aksharam Niramayam
Bhima Vikramam Prabhum Vichitra Tandava Priyam
Kashika Pura Adhinatha Kalabhairavam Bhaje`,
    native: `देवराजसेव्यमानपावनाङ्घ्रिपङ्कजं
व्यालयज्ञसूत्रमिन्दुशेखरं कृपाकरम्।
नारदादियोगिवृन्दवन्दितं दिगंबरं
काशिकापुराधिनाथकालभैरवं भजे॥

भानुकोटिभास्वरं भवाब्धितारकं परं
नीलकण्ठमीप्सितार्थदायकं त्रिलोचनम्।
कालकालमम्बुजाक्षमक्षशूलमक्षरं
काशिकापुराधिनाथकालभैरवं भजे॥

शूलटङ्कपाददण्डपाणिमादिकारणं
श्यामकायमादिदेवमक्षरं निरामयम्।
भीमविक्रमं प्रभुं विचित्रताण्डवप्रियं
काशिकापुराधिनाथकालभैरवं भजे॥`
  },
  batuk_bhairav: {
    title: 'Batuk Bhairav Apad Uddharana Mantra',
    nativeTitle: 'बटुक भैरव आपदुद्धारण मंत्र',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Om Hreem Batukaya Apad Uddharanaya
Kuru Kuru Batukaya Hreem Om

Karala Danda Dharine Karala Kala Rupine
Trishula Damaru Dhara Namostu Batukaya Te

Om Batuk Bhairavaya Namaha
Apad Uddharanaya Namaha`,
    native: `ॐ ह्रीं बटुकाय आपदुद्धारणाय
कुरु कुरु बटुकाय ह्रीं ॐ॥

कराल दण्ड धारिणे कराल काल रूपिणे।
त्रिशूल डमरू धरा नमोऽस्तु बटुकाय ते॥

ॐ बटुक भैरवाय नमः॥`
  },
  surya: {
    title: 'Gayatri Mantra & Surya Stotram',
    nativeTitle: 'गायत्री महामंत्र एवं सूर्य स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Om Bhur Bhuvah Svah
Tat Savitur Varenyam
Bhargo Devasya Dhimahi
Dhiyo Yo Nah Prachodayat

Japa Kusuma Sankasham
Kashyapeyam Mahadyutim
Tamorim Sarva Papaghnam
Pranatosmi Divakaram

Adideva Namastubhyam Prasida Mama Bhaskara
Divakara Namastubhyam Prabhakara Namostute`,
    native: `ॐ भूर्भुवः स्वः
तत्सवितुर्वरेण्यं
भर्गो देवस्य धीमहि
धियो यो नः प्रचोदयात्॥

जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम्।
तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम्॥

आदिदेव नमस्तुभ्यं प्रसीद मम भास्कर।
दिवाकर नमस्तुभ्यं प्रभाकर नमोऽस्तु ते॥`
  },
  chandra: {
    title: 'Chandra Navagraha Stotram',
    nativeTitle: 'चन्द्र स्तोत्रम्',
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
    title: 'Mangala Navagraha Stotram',
    nativeTitle: 'मंगल स्तोत्रम्',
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
    title: 'Budha Navagraha Stotram',
    nativeTitle: 'बुध स्तोत्रम्',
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
  brihaspati: {
    title: 'Guru Stotram & Brihaspati Verse',
    nativeTitle: 'गुरु स्तोत्रम् एवं बृहस्पति मंत्र',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Gurur Brahma Gurur Vishnuh
Gurur Devo Maheshvarah
Guru Sakshat Para Brahma
Tasmai Shri Gurave Namah

Devanam Cha Rishinam Cha
Gurum Kanchan Sannibham
Buddhi Bhutam Trilokesham
Tam Namami Brihaspatim

Om Gram Greem Graum Sah Gurave Namaha
Om Gum Guruve Namaha`,
    native: `गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः।
गुरुः साक्षात्परं ब्रह्म तस्मै श्रीगुरवे नमः॥

देवानां च ऋषीणां च गुरुं काञ्चनसन्निभम्।
बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम्॥

ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः॥
ॐ गुं गुरुवे नमः॥`
  },
  shukra: {
    title: 'Shukra Navagraha Stotram',
    nativeTitle: 'शुक्र स्तोत्रम्',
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
  shani: {
    title: 'Dasharatha Shani Stotram',
    nativeTitle: 'शनि स्तोत्रम्',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Nilanjana Samabhasam
Raviputram Yamagrajam
Chhaya Martanda Sambhutam
Tam Namami Shanaishcharam

Jayati Jayati Shani Dev Dayala
Karat Sada Bhaktan Pratipala

Om Pram Preem Praum Sah Shanaischaraya Namaha
Om Sham Shanishcharaya Namaha`,
    native: `नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम्।
छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम्॥

जयति जयति शनि देव दयाला।
करत सदा भक्तन प्रतिपाला॥

ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः॥
ॐ शं शनैश्चराय नमः॥`
  },
  rahu: {
    title: 'Rahu Navagraha Stotram',
    nativeTitle: 'राहु स्तोत्रम्',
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
    title: 'Ketu Navagraha Stotram',
    nativeTitle: 'केतु स्तोत्रम्',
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
  waheguru: {
    title: 'Mool Mantar & Japji Sahib',
    nativeTitle: 'ਮੂਲ ਮੰਤਰ — ਜਪੁਜੀ ਸਾਹਿਬ',
    nativeLangLabel: 'ਪੰਜਾਬੀ',
    en: `Ik Onkar Satnam
Karta Purakh Nirbhau Nirvair
Akal Murat Ajuni Saibhang
Gur Prasad

Jap:
Aad Sach Jugad Sach
Hai Bhi Sach Nanak Hosi Bhi Sach

Waheguru Ji Ka Khalsa
Waheguru Ji Ki Fateh`,
    native: `ੴ ਸਤਿ ਨਾਮੁ
ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ
ਅਕਾਲ ਮੂਰਤਿ ਅਜੂਨੀ ਸੈਭੰ
ਗੁਰ ਪ੍ਰਸਾਦਿ ॥

॥ ਜਪੁ ॥
ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥
ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ ॥

ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ
ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਹਿ ॥`
  },
  guru_nanak: {
    title: 'Slok — Pavan Guru Pani Pita',
    nativeTitle: 'ਸਲੋਕੁ — ਪਵਣੁ ਗੁਰੂ ਪਾਣੀ ਪਿਤਾ',
    nativeLangLabel: 'ਪੰਜਾਬੀ',
    en: `Pavan Guru Pani Pita Mata Dharat Mahat
Divas Raat Doi Daya Daya Khelai Sagal Jagat
Changiaiyan Buriaiyan Vachai Dharam Hadur
Karmi Aapo Aapni Ke Nede Ke Door

Dhan Guru Nanak
Satguru Nanak Pargatya Miti Dhundh Jag Chanan Hoa`,
    native: `ਪਵਣੁ ਗੁਰੂ ਪਾਣੀ ਪਿਤਾ ਮਾਤਾ ਧਰਤਿ ਮਹਤੁ ॥
ਦਿਵਸੁ ਰਾਤਿ ਦੁਇ ਦਾਈ ਦਾਇਆ ਖੇਲੈ ਸਗਲ ਜਗਤੁ ॥
ਚੰਗਿਆਈਆ ਬੁਰਿਆਈਆ ਵਾਚੈ ਧਰਮੁ ਹਦੂਰਿ ॥
ਕਰਮੀ ਆਪੋ ਆਪਣੀ ਕੇ ਨੇੜੈ ਕੇ ਦੂਰਿ ॥

ਧੰਨ ਗੁਰੂ ਨਾਨਕ ॥
ਸਤਿਗੁਰ ਨਾਨਕ ਪ੍ਰਗਟਿਆ ਮਿਟੀ ਧੁੰਧੁ ਜਗਿ ਚਾਨਣੁ ਹੋਆ ॥`
  },
  guru_gobind_singh: {
    title: 'Deh Shiva Bar Mohe Ehai',
    nativeTitle: 'ਦੇਹ ਸਿਵਾ ਬਰੁ ਮੋਹਿ ਇਹੈ',
    nativeLangLabel: 'ਪੰਜਾਬੀ',
    en: `Deh Shiva Bar Mohe Ehai
Shubh Karman Te Kabhu Na Taron
Na Daron Ar So Jab Jae Laron
Nishchai Kar Apni Jeet Karon

Ar Sikh Ho Apne Hi Man Kau
Eh Lalach Hau Gun Tau Ucharon
Jab Aav Ki Audh Nidhan Banai
At Hi Ran Mein Tab Jujh Maron

Bole So Nihal — Sat Sri Akal`,
    native: `ਦੇਹ ਸਿਵਾ ਬਰੁ ਮੋਹਿ ਇਹੈ
ਸੁਭ ਕਰਮਨ ਤੇ ਕਬਹੂੰ ਨ ਟਰੋਂ ॥
ਨ ਡਰੋਂ ਅਰਿ ਸੋ ਜਬ ਜਾਇ ਲਰੋਂ
ਨਿਸਚੈ ਕਰਿ ਅਪਨੀ ਜੀਤ ਕਰੋਂ ॥

ਅਰੁ ਸਿਖ ਹੋ ਆਪਨੇ ਹੀ ਮਨ ਕੌ
ਇਹ ਲਾਲਚ ਹਉ ਗੁਨ ਤਉ ਉਚਰੋਂ ॥
ਜਬ ਆਵ ਕੀ ਅਉਧ ਨਿਧਾਨ ਬਨੈ
ਅਤਿ ਹੀ ਰਨ ਮੈ ਤਬ ਜੂਝ ਮਰੋਂ ॥

ਬੋਲੇ ਸੋ ਨਿਹਾਲ — ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ॥`
  },
  harmandir_gurbani: {
    title: 'Tu Mera Pita Tu Hai Mera Mata',
    nativeTitle: 'ਤੂ ਮੇਰਾ ਪਿਤਾ ਤੂਹੈ ਮੇਰਾ ਮਾਤਾ',
    nativeLangLabel: 'ਪੰਜਾਬੀ',
    en: `Tu Mera Pita Tu Hai Mera Mata
Tu Mera Bandhap Tu Mera Bhrata
Tu Mera Rakha Sabhni Thai
Ta Bhau Keha Kara Jio

Tera Kiya Meetha Lage
Har Naam Padarath Nanak Mange
Nanak Naam Chardi Kala
Tere Bhane Sarbat Da Bhala`,
    native: `ਤੂ ਮੇਰਾ ਪਿਤਾ ਤੂਹੈ ਮੇਰਾ ਮਾਤਾ ॥
ਤੂ ਮੇਰਾ ਬੰਧਪੁ ਤੂ ਮੇਰਾ ਭ੍ਰਾਤਾ ॥
ਤੂ ਮੇਰਾ ਰਾਖਾ ਸਭਨੀ ਥਾਈ
ਤਾ ਭਉ ਕੇਹਾ ਕਾੜਾ ਜੀਉ ॥

ਤੇਰਾ ਕੀਆ ਮੀਠਾ ਲਾਗੈ ॥
ਹਰਿ ਨਾਮੁ ਪਦਾਰਥੁ ਨਾਨਕੁ ਮਾਂਗੈ ॥
ਨਾਨਕ ਨਾਮ ਚੜ੍ਹਦੀ ਕਲਾ
ਤੇਰੇ ਭਾਣੇ ਸਰਬੱਤ ਦਾ ਭਲਾ ॥`
  },
  adi_shankaracharya: {
    title: 'Nirvana Shatakam (Shivoham)',
    nativeTitle: 'निर्वाण षटकम् (शिवोऽहम्)',
    nativeLangLabel: 'संस्कृत / हिंदी',
    en: `Mano Buddhi Ahankara Chittani Naham
Na Cha Shrotra Jihve Na Cha Ghrana Netre
Na Cha Vyoma Bhumir Na Tejo Na Vayuh
Chidananda Rupah Shivoham Shivoham

Na Punyam Na Papam Na Saukhyam Na Duhkham
Na Mantro Na Tirtham Na Veda Na Yajnah
Aham Bhojanam Naiva Bhojyam Na Bhokta
Chidananda Rupah Shivoham Shivoham`,
    native: `मनोबुद्ध्यहंकारचित्तानि नाहं
न च श्रोत्रजिह्वे न च घ्राणनेत्रे।
न च व्योम भूमिर्न तेजो न वायुः
चिदानन्दरूपः शिवोऽहं शिवोऽहम्॥

न पुण्यं न पापं न सौख्यं न दुःखं
न मन्त्रो न तीर्थं न वेदा न यज्ञाः।
अहं भोजनं नैव भोज्यं न भोक्ता
चिदानन्दरूपः शिवोऽहं शिवोऽहम्॥`
  },
  sai_baba: {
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
    title: 'Ram Ram — Grace Anchor',
    nativeTitle: 'नीम करोली बाबा — राम राम',
    nativeLangLabel: 'हिंदी',
    en: `Ram Ram
Sub Ek

Close your eyes gently and rest in warm unconditional grace.
Let every breath softly repeat:
Ram Ram — Sub Ek.`,
    native: `राम राम
सब एक

आँखें कोमलता से बंद करें और निश्छल कृपा में विश्राम करें।
हर श्वास के साथ सहज भाव से जपें:
राम राम — सब एक॥`
  },
  meerabai: {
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
    title: 'Sri M — Quiet Oneness Anchor',
    nativeTitle: 'श्री एम — मानव एकता एवं ध्यान',
    nativeLangLabel: 'हिंदी',
    en: `Sit quietly with a straight spine.
Take a slow, gentle breath inward and feel the stillness behind every thought.

We are one humanity beneath the same sky.
Rest in simple awareness:
Om — Peace to all beings.`,
    native: `शांत होकर सीधे बैठें।
धीमी, कोमल श्वास लें और हर विचार के पीछे की निस्तब्धता को अनुभव करें।

एक ही आकाश के नीचे हम सब एक हैं।
सरल सजगता में विश्राम करें:
ॐ — सभी प्राणियों को शान्ति मिले॥`
  }
};

// Extra curated, most-popular categorized prayers (capped at 5 total per deity)
export const EXTRA_PRAYERS = {
  hanuman: [
    {
      id: 'hanuman_aarti',
      tabLabel: 'Aarti',
      title: 'Hanuman Aarti',
      nativeTitle: 'श्री हनुमान आरती',
      nativeLangLabel: 'हिंदी',
      en: `Aarti Kije Hanuman Lala Ki
Dusht Dalan Raghunath Kala Ki

Jake Bal Se Girivar Kampe
Rog Dosh Jake Nikat Na Jhanke

Anjani Putra Maha Baldayi
Santan Ke Prabhu Sada Sahayi

De Bira Raghunath Pathaye
Lanka Jari Siya Sudhi Laye

Lanka So Kot Samudra Si Khai
Jaat Pavan Sut Baar Na Lai

Lanka Jari Asur Sanhare
Siyaram Ji Ke Kaj Sanvare`,
      native: `आरती कीजै हनुमान लला की।
दुष्ट दलन रघुनाथ कला की॥

जाके बल से गिरिवर काँपै।
रोग दोष जाके निकट न झाँपै॥

अंजनि पुत्र महा बलदाई।
संतान के प्रभु सदा सहाई॥

दे बीरा रघुनाथ पठाए।
लंका जारि सिया सुधि लाए॥

लंका सो कोट समुद्र सी खाई।
जात पवनसुत बार न लाई॥

लंका जारि असुर संहारे।
सियाराम जी के काज सँवारे॥`
    },
    {
      id: 'bajrang_baan',
      tabLabel: 'Bajrang Baan',
      title: 'Bajrang Baan',
      nativeTitle: 'श्री बजरंग बाण',
      nativeLangLabel: 'हिंदी',
      en: `Nishchay Prem Prateet Te, Binay Karai Sanman
Tehi Ke Karaj Sakal Shubh, Siddh Karai Hanuman

Jai Hanumant Sant Hitkari
Sun Lije Prabhu Araj Hamari

Jan Ke Kaj Bilamb Na Kije
Aatur Dauri Maha Sukh Dije

Jaise Koodi Sindhu Ke Para
Sursa Badan Paithi Bistara

Aage Jaya Lankini Roka
Marehu Laat Gayi Sur Loka`,
      native: `निश्चय प्रेम प्रतीति ते, बिनय करैं सनमान।
तेहि के कारज सकल शुभ, सिद्ध करैं हनुमान॥

जय हनुमन्त सन्त हितकारी।
सुन लीजै प्रभु अरज हमारी॥

जन के काज बिलम्ब न कीजै।
आतुर दौरि महा सुख दीजै॥

जैसे कूदि सिन्धु के पारा।
सुरसा बदन पैठि बिस्तारा॥

आगे जाय लंकिनी रोका।
मारेहु लात गई सुर लोका॥`
    },
    {
      id: 'sundarkand',
      tabLabel: 'Sundarkand',
      title: 'Sundarkand Opening',
      nativeTitle: 'श्री सुन्दरकाण्ड (प्रारम्भ)',
      nativeLangLabel: 'हिंदी',
      en: `Shantam Shashvatam Aprameyam Anagham
Nirvana Shantipradam

Atulit Baladhamam Hemashailabhadeham
Danujavana Krishanum Gyaninam Agraganyam

Prabisi Nagar Kije Sab Kaja
Hriday Rakhi Kausalpur Raja`,
      native: `शान्तं शाश्वतमप्रमेयमनघं
निर्वाणशान्तिप्रदम्॥

अतुलितबलधामं हेमशैलाभदेहं
दनुजवनकृशानुं ज्ञानिनामग्रगण्यम्॥

प्रबिसि नगर कीजे सब काजा।
हृदयँ राखि कोसलपुर राजा॥`
    },
    {
      id: 'hanuman_beej',
      tabLabel: 'Beej Mantra',
      title: 'Hanuman Beej Mantra',
      nativeTitle: 'श्री हनुमान बीज मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Ham Hanumate Namaha
Om Shri Hanumate Namaha`,
      native: `ॐ हं हनुमते नमः॥
ॐ श्री हनुमते नमः॥`
    }
  ],
  shiva: [
    {
      id: 'mahamrityunjaya',
      tabLabel: 'Mahamrityunjaya',
      title: 'Maha Mrityunjaya Mantra',
      nativeTitle: 'महामृत्युंजय मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Tryambakam Yajamahe
Sugandhim Pushtivardhanam
Urvarukamiva Bandhanan
Mrityor Mukshiya Maamritat`,
      native: `ॐ त्र्यम्बकं यजामहे
सुगन्धिं पुष्टिवर्धनम्।
उर्वारुकमिव बन्धनान्
मृत्योर्मुक्षीय मामृतात्॥`
    },
    {
      id: 'rudrashtakam',
      tabLabel: 'Rudrashtakam',
      title: 'Sri Rudrashtakam',
      nativeTitle: 'श्री रुद्राष्टकम्',
      nativeLangLabel: 'हिंदी',
      en: `Namamisha Mishana Nirvana Rupam
Vibhum Vyapakam Brahma Veda Svarupam

Nijam Nirgunam Nirvikalpam Niriham
Chidakasha Makasha Vasam Bhaje Ham

Nirakara Monkara Mulam Turiyam
Gira Gnana Gotita Misham Girisham`,
      native: `नमामीशमीशान निर्वाणरूपं
विभुं व्यापकं ब्रह्मवेदस्वरूपम्।

निजं निर्गुणं निर्विकल्पं निरीहं
चिदाकाशमाकाशवासं भजेऽहम्॥

निराकारमोंकारमूलं तुरीयं
गिरा ज्ञान गोतीतमीशं गिरीशम्॥`
    },
    {
      id: 'panchakshari',
      tabLabel: 'Panchakshari',
      title: 'Shiva Panchakshari Mantra',
      nativeTitle: 'शिव पंचाक्षरी मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Namah Shivaya

Nagendra Haraya Trilochanaya
Bhasmanga Ragaya Maheshvaraya
Nityaya Shuddhaya Digambaraya
Tasmai Na Karaya Namah Shivaya`,
      native: `ॐ नमः शिवाय॥

नागेन्द्रहाराय त्रिलोचनाय
भस्माङ्गरागाय महेश्वराय।
नित्याय शुद्धाय दिगम्बराय
तस्मै नकाराय नमः शिवाय॥`
    },
    {
      id: 'shiv_tandava',
      tabLabel: 'Shiv Tandava',
      title: 'Shiv Tandava Stotram',
      nativeTitle: 'शिव ताण्डव स्तोत्रम्',
      nativeLangLabel: 'हिंदी',
      en: `Jatatavi Galajjala Pravaha Pavitasthale
Galevalambya Lambitam Bhujangatunga Malikam

Damad Damad Damad Dama Ninada Vadamarvayam
Chakara Chanda Tandavam Tanotu Nah Shivah Shivam`,
      native: `जटाटवीगलज्जलप्रवाहपावितस्थले
गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम्।

डमड्डमड्डमड्डमन्निनादवड्डमर्वयं
चकार चण्डताण्डवं तनोतु नः शिवः शिवम्॥`
    }
  ],
  ganesha: [
    {
      id: 'sukh_karta',
      tabLabel: 'Sukh Karta',
      title: 'Sukh Karta Dukh Harta',
      nativeTitle: 'सुखकर्ता दुखहर्ता आरती',
      nativeLangLabel: 'हिंदी',
      en: `Sukh Karta Dukh Harta, Varta Vighnachi
Nurvi Purvi Prem, Krupa Jayachi

Sarvangi Sundar, Uti Shendurachi
Kanthi Jhalke Mal, Muktafalanchi

Jaidev Jaidev, Jai Mangal Murti
Darshan Matre, Man Kamna Purti`,
      native: `सुखकर्ता दुखहर्ता, वार्ता विघ्नाची।
नुरवी पुरवी प्रेम, कृपा जयाची॥

सर्वांगी सुन्दर, उटी शेंदुराची।
कंठी झळके माळ, मुक्ताफळांची॥

जय देव जय देव, जय मंगल मूर्ति।
दर्शनमात्रे मन कामना पूर्ति॥`
    },
    {
      id: 'ganesh_chalisa',
      tabLabel: 'Chalisa',
      title: 'Ganesh Chalisa',
      nativeTitle: 'श्री गणेश चालीसा',
      nativeLangLabel: 'हिंदी',
      en: `Jai Ganapati Sadgun Sadan, Kavi Var Badan Kripal
Vighna Haran Mangal Karan, Jai Jai Girijalal

Jai Jai Jai Ganapati Ganaraju
Mangal Bharan Karan Shubh Kaju`,
      native: `जय गणपति सदगुण सदन, कविवर बदन कृपाल।
विघ्न हरण मंगल करण, जय जय गिरिजालाल॥

जय जय जय गणपति गणराजू।
मंगल भरण करण शुभ काजू॥`
    },
    {
      id: 'vakratunda',
      tabLabel: 'Vakratunda',
      title: 'Vakratunda Shloka',
      nativeTitle: 'वक्रतुण्ड महाकाय श्लोक',
      nativeLangLabel: 'हिंदी',
      en: `Vakratunda Mahakaya
Suryakoti Samaprabha
Nirvighnam Kuru Me Deva
Sarvakaryeshu Sarvada`,
      native: `वक्रतुण्ड महाकाय
सूर्यकोटि समप्रभ।
निर्विघ्नं कुरु मे देव
सर्वकार्येषु सर्वदा॥`
    },
    {
      id: 'atharvashirsha',
      tabLabel: 'Atharvashirsha',
      title: 'Ganapati Atharvashirsha',
      nativeTitle: 'श्री गणपति अथर्वशीर्ष',
      nativeLangLabel: 'हिंदी',
      en: `Om Namaste Ganapataye
Tvameva Pratyaksham Tattvamasi
Tvameva Kevalam Kartasi
Tvameva Kevalam Dhartasi
Tvameva Kevalam Hartasi`,
      native: `ॐ नमस्ते गणपतये।
त्वमेव प्रत्यक्षं तत्त्वमसि।
त्वमेव केवलं कर्तासि।
त्वमेव केवलं धर्तासि।
त्वमेव केवलं हर्तासि॥`
    }
  ],
  vishnu: [
    {
      id: 'vishnu_sahasranama',
      tabLabel: 'Sahasranama',
      title: 'Vishnu Sahasranamam',
      nativeTitle: 'श्री विष्णु सहस्रनाम',
      nativeLangLabel: 'हिंदी',
      en: `Shuklam Baradharam Vishnum
Shashi Varnam Chaturbhujam
Prasanna Vadanam Dhyayet
Sarva Vighnopa Shantaye

Om Vishvam Vishnur Vashatkaro
Bhuta Bhavya Bhavat Prabhuh`,
      native: `शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम्।
प्रसन्नवदनं ध्यायेत्सर्वविघ्नोपशान्तये॥

ॐ विश्वं विष्णुर्वषट्कारो
भूतभव्यभवत्प्रभुः॥`
    },
    {
      id: 'narayan_mantra',
      tabLabel: 'Narayan',
      title: 'Ashtakshari Narayan Mantra',
      nativeTitle: 'अष्टाक्षरी नारायण मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Namo Narayanaya
Shriman Narayan Narayan Hari Hari`,
      native: `ॐ नमो नारायणाय॥
श्रीमन् नारायण नारायण हरि हरि॥`
    },
    {
      id: 'dwadashakshari',
      tabLabel: 'Vasudevaya',
      title: 'Dwadashakshari Mantra',
      nativeTitle: 'द्वादशाक्षरी मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Namo Bhagavate Vasudevaya`,
      native: `ॐ नमो भगवते वासुदेवाय॥`
    },
    {
      id: 'vishnu_chalisa',
      tabLabel: 'Chalisa',
      title: 'Vishnu Chalisa',
      nativeTitle: 'श्री विष्णु चालीसा',
      nativeLangLabel: 'हिंदी',
      en: `Vishnu Suniye Vinay Sevak Ki Chit Lay
Kirat Kuchh Varnan Karun Dijai Gyan Batay

Namo Namo Vishnu Bhagavana
Nij Bhaktan Ke Tum Hitmana`,
      native: `विष्णु सुनिए विनय सेवक की चित लाय।
कीरत कुछ वर्णन करूँ दीजै ज्ञान बताय॥

नमो नमो विष्णु भगवाना।
निज भक्तन के तुम हितमाना॥`
    }
  ],
  krishna: [
    {
      id: 'hare_krishna',
      tabLabel: 'Hare Krishna',
      title: 'Hare Krishna Mahamantra',
      nativeTitle: 'हरे कृष्ण महामंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Hare Krishna Hare Krishna
Krishna Krishna Hare Hare
Hare Rama Hare Rama
Rama Rama Hare Hare`,
      native: `हरे कृष्ण हरे कृष्ण
कृष्ण कृष्ण हरे हरे।
हरे राम हरे राम
राम राम हरे हरे॥`
    },
    {
      id: 'achyutam',
      tabLabel: 'Achyutam',
      title: 'Achyutam Keshavam',
      nativeTitle: 'अच्युतम केशवम्',
      nativeLangLabel: 'हिंदी',
      en: `Achyutam Keshavam Krishna Damodaram
Rama Narayanam Janaki Vallabham

Kaun Kehte Hain Bhagwan Aate Nahi
Tum Meera Ke Jaise Bulate Nahi`,
      native: `अच्युतं केशवं कृष्ण दामोदरं
राम नारायणं जानकी वल्लभम्॥

कौन कहते हैं भगवान आते नहीं।
तुम मीरा के जैसे बुलाते नहीं॥`
    },
    {
      id: 'madhurashtakam',
      tabLabel: 'Madhurashtakam',
      title: 'Madhurashtakam',
      nativeTitle: 'मधुराष्टकम्',
      nativeLangLabel: 'हिंदी',
      en: `Adharam Madhuram Vadanam Madhuram
Nayanam Madhuram Hasitam Madhuram
Hridayam Madhuram Gamanam Madhuram
Madhuradhipater Akhilam Madhuram`,
      native: `अधरं मधुरं वदनं मधुरं
नयनं मधुरं हसितं मधुरम्।
हृदयं मधुरं गमनं मधुरं
मधुराधिपतेरखिलं मधुरम्॥`
    },
    {
      id: 'krishna_chalisa',
      tabLabel: 'Chalisa',
      title: 'Krishna Chalisa',
      nativeTitle: 'श्री कृष्ण चालीसा',
      nativeLangLabel: 'हिंदी',
      en: `Banshi Shobhit Kar Madhur, Neel Jalad Tan Shyam
Arun Adhar Janu Bimb Phal, Nayan Kamal Abhiram`,
      native: `बंशी शोभित कर मधुर, नील जलद तन श्याम।
अरुण अधर जनु बिम्ब फल, नयन कमल अभिराम॥`
    }
  ],
  durga: [
    {
      id: 'durga_chalisa',
      tabLabel: 'Chalisa',
      title: 'Durga Chalisa',
      nativeTitle: 'श्री दुर्गा चालीसा',
      nativeLangLabel: 'हिंदी',
      en: `Namo Namo Durge Sukh Karni
Namo Namo Ambe Dukh Harni

Nirankar Hai Jyoti Tumhari
Tihun Lok Phaili Ujiyari`,
      native: `नमो नमो दुर्गे सुख करनी।
नमो नमो अम्बे दुःख हरनी॥

निरंकार है ज्योति तुम्हारी।
तिहूँ लोक फैली उजियारी॥`
    },
    {
      id: 'navarna',
      tabLabel: 'Navarna',
      title: 'Navarna Mantra',
      nativeTitle: 'नवार्ण मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Aim Hreem Kleem
Chamundayai Vichche`,
      native: `ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे॥`
    },
    {
      id: 'saptashati',
      tabLabel: 'Saptashati',
      title: 'Durga Saptashati Shloka',
      nativeTitle: 'दुर्गा सप्तशती श्लोक',
      nativeLangLabel: 'हिंदी',
      en: `Ya Devi Sarva Bhuteshu Shakti Rupena Samsthita
Namastasyai Namastasyai Namastasyai Namo Namah

Sarva Mangala Mangalye Shive Sarvartha Sadhike
Sharanye Tryambake Gauri Narayani Namostute`,
      native: `या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता।
नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥

सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके।
शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥`
    },
    {
      id: 'durga_gayatri',
      tabLabel: 'Gayatri',
      title: 'Durga Gayatri Mantra',
      nativeTitle: 'दुर्गा गायत्री मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Katyayanyai Vidmahe
Kanyakumaryai Dheemahi
Tanno Durgah Prachodayat`,
      native: `ॐ कात्यायन्यै विद्महे
कन्याकुमार्यै धीमहि।
तन्नो दुर्गः प्रचोदयात्॥`
    }
  ],
  rama: [
    {
      id: 'ram_aarti',
      tabLabel: 'Aarti',
      title: 'Shri Ram Aarti',
      nativeTitle: 'श्री रामायण जी की आरती',
      nativeLangLabel: 'हिंदी',
      en: `Aarti Shri Ramayan Ji Ki
Kirti Kalit Lalit Siya Pi Ki

Gavat Brahmadik Muni Narad
Valmiki Vigyan Visharad`,
      native: `आरती श्री रामायण जी की।
कीरति कलित ललित सिय पी की॥

गावत ब्रह्मादिक मुनि नारद।
बालमीकि विज्ञान विशारद॥`
    },
    {
      id: 'ram_raksha',
      tabLabel: 'Ram Raksha',
      title: 'Ram Raksha Stotram',
      nativeTitle: 'श्री राम रक्षा स्तोत्रम्',
      nativeLangLabel: 'हिंदी',
      en: `Charitam Raghunathasya Shatakoti Pravistaram
Ekaikam Aksharam Pumsam Mahapataka Nashanam`,
      native: `चरितं रघुनाथस्य शतकोटिप्रविस्तरम्।
एकैकमक्षरं पुंसां महापातकनाशनम्॥`
    },
    {
      id: 'ram_taraka',
      tabLabel: 'Taraka',
      title: 'Taraka Mantra',
      nativeTitle: 'तारक मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Shri Ram Jai Ram Jai Jai Ram`,
      native: `श्री राम जय राम जय जय राम॥`
    },
    {
      id: 'ram_beej',
      tabLabel: 'Beej Mantra',
      title: 'Ram Beej Mantra',
      nativeTitle: 'राम बीज मंत्र',
      nativeLangLabel: 'हिंदी',
      en: `Om Ram Ramaya Namaha
Om Shri Ramaya Namaha`,
      native: `ॐ रां रामाय नमः॥
ॐ श्री रामाय नमः॥`
    }
  ],
  waheguru: [
    {
      id: 'japji_sahib',
      tabLabel: 'Japji Sahib',
      title: 'Japji Sahib Opening',
      nativeTitle: 'ਜਪੁਜੀ ਸਾਹਿਬ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Aad Sach Jugad Sach
Hai Bhi Sach Nanak Hosi Bhi Sach`,
      native: `ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥
ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ ॥`
    },
    {
      id: 'chaupai_sahib',
      tabLabel: 'Chaupai Sahib',
      title: 'Chaupai Sahib',
      nativeTitle: 'ਚੌਪਈ ਸਾਹਿਬ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Hamri Karo Haath Dai Racha
Puran Hoe Chit Ki Ichha`,
      native: `ਹਮਰੀ ਕਰੋ ਹਾਥ ਦੈ ਰਛਾ ॥
ਪੂਰਨ ਹੋਇ ਚਿਤ ਕੀ ਇਛਾ ॥`
    },
    {
      id: 'sukhmani_sahib',
      tabLabel: 'Sukhmani Sahib',
      title: 'Sukhmani Sahib',
      nativeTitle: 'ਸੁਖਮਨੀ ਸਾਹਿਬ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Sukhmani Sukh Amrit Prabh Naam
Bhagat Jana Kai Man Bisram`,
      native: `ਸੁਖਮਨੀ ਸੁਖ ਅੰਮ੍ਰਿਤ ਪ੍ਰਭ ਨਾਮੁ ॥
ਭਗਤ ਜਨਾ ਕੈ ਮਨਿ ਬਿਸ੍ਰਾਮੁ ॥`
    },
    {
      id: 'anand_sahib',
      tabLabel: 'Anand Sahib',
      title: 'Anand Sahib',
      nativeTitle: 'ਅਨੰਦੁ ਸਾਹਿਬ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Anand Bhaya Meri Maye Satguru Main Paya
Satgur Ta Paya Sahaj Seti Man Wajia Wadhaiya`,
      native: `ਅਨੰਦੁ ਭਇਆ ਮੇਰੀ ਮਾਏ ਸਤਿਗੁਰੂ ਮੈ ਪਾਇਆ ॥
ਸਤਿਗੁਰੁ ਤ ਪਾਇਆ ਸਹਜ ਸੇਤੀ ਮਨਿ ਵਜੀਆ ਵਾਧਾਈਆ ॥`
    }
  ],
  guru_gobind_singh: [
    {
      id: 'jaap_sahib',
      tabLabel: 'Jaap Sahib',
      title: 'Jaap Sahib Opening',
      nativeTitle: 'ਜਾਪੁ ਸਾਹਿਬ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Chakkar Chihan Ar Baran Jat Ar Pat Nahin Jih`,
      native: `ਚੱਕ੍ਰ ਚਿਹਨ ਅਰੁ ਬਰਨ ਜਾਤਿ ਅਰੁ ਪਾਤਿ ਨਹਿਨ ਜਿਹ ॥`
    },
    {
      id: 'tav_prasad',
      tabLabel: 'Tav Prasad',
      title: 'Tav Prasad Savaiye',
      nativeTitle: 'ਤ੍ਵ ਪ੍ਰਸਾਦਿ ਸਵੱਯੇ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Sravag Sudh Samuh Sidhan Ke
Dekh Phirio Ghar Jog Jati Ke`,
      native: `ਸ੍ਰਾਵਗ ਸੁੱਧ ਸਮੂਹ ਸਿਧਾਨ ਕੇ
ਦੇਖਿ ਫਿਰਿਓ ਘਰ ਜੋਗ ਜਤੀ ਕੇ ॥`
    },
    {
      id: 'mitar_pyare',
      tabLabel: 'Mitar Pyare',
      title: 'Mitar Pyare Nu',
      nativeTitle: 'ਮਿਤ੍ਰ ਪਿਆਰੇ ਨੂੰ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Mitar Pyare Nu Haal Mureedan Da Kehna`,
      native: `ਮਿਤ੍ਰ ਪਿਆਰੇ ਨੂੰ ਹਾਲ ਮੁਰੀਦਾਂ ਦਾ ਕਹਿਣਾ ॥`
    },
    {
      id: 'ardas',
      tabLabel: 'Ardas',
      title: 'Ardas Opening',
      nativeTitle: 'ਅਰਦਾਸ',
      nativeLangLabel: 'ਪੰਜਾਬੀ',
      en: `Pritham Bhagauti Simar Kai Gur Nanak Layi Dhyaye`,
      native: `ਪ੍ਰਿਥਮ ਭਗੌਤੀ ਸਿਮਰਿ ਕੈ ਗੁਰ ਨਾਨਕ ਲਈਂ ਧਿਆਇ ॥`
    }
  ]
};

export const MAX_PRAYERS_PER_DEITY = 5;

const FILLER_PRAYER_TYPE_RE = /short variant|guru variant|sanskrit variant|tibetan variant|short mantra|long mantra|full mantra|opening line|popular chant|puranic \/ nama|vedic mantra|tibetan pronunciation|sanskrit form|tibetan form|krodha form|pitambara form|east asian|name mantra|wealth mantra|archetype|satsang|dhyana anchor|shirdi mantra|theravada|grace mantra|sanskrit short/i;

function prayerPopularityScore(rawType = '') {
  const s = String(rawType || '');
  if (/chalisa|saptashati|aditya hridaya|sahasranama|atharva|sri suktam|kanakadhara|kanda sashti|subramanya/i.test(s)) return 1;
  if (/aarti|vandana|ashtalakshmi|rudra|mrityunjaya|bhairavashtakam|ugram viram|stuti|ardas|shabad|japji|chaupai|sukhmani|anand|jaap|tav prasad|mitar pyare/i.test(s)) return 2;
  if (/stotram|stotra|ashtak|21 taras|heart sutra|pure land|three refuges|hundred-syllable|panchadashi|swayamvara|gauri mantra|mahavakya/i.test(s)) return 3;
  if (/gayatri|maha kali|tripura sundari|navarna|guru vandana|gurudev datta/i.test(s)) return 4;
  if (/beej|mool|heart mantra|longevity|wisdom|vajra guru|protection|yellow dzambhala|dhan guru nanak|nanak naam/i.test(s)) return 5;
  return 6;
}

function shortPrayerTabLabel(rawType, index = 0) {
  const s = String(rawType || '').trim();
  if (!s) return `Prayer ${index + 1}`;
  if (/om jai shiv/i.test(s)) return 'Om Jai Shiv';
  if (/om jai jagdish/i.test(s)) return 'Om Jai Jagdish';
  if (/om jai lakshmi|jai lakshmi/i.test(s)) return 'Jai Lakshmi';
  if (/jai ganesh/i.test(s)) return 'Jai Ganesh';
  if (/kunj bihari/i.test(s)) return 'Kunj Bihari';
  if (/ambe gauri/i.test(s)) return 'Jai Ambe Gauri';
  if (/ramchandra|ram stuti/i.test(s)) return 'Ram Stuti';
  if (/kalabhairav/i.test(s)) return 'Bhairavashtakam';
  if (/madhurashtakam/i.test(s)) return 'Madhurashtakam';
  if (/kanakadhara/i.test(s)) return 'Kanakadhara';
  if (/aditya hridaya/i.test(s)) return 'Aditya Hridayam';
  if (/sri suktam/i.test(s)) return 'Sri Suktam';
  if (/ashtalakshmi/i.test(s)) return 'Ashtalakshmi';
  if (/guru vandana/i.test(s)) return 'Guru Vandana';
  if (/apad uddharana/i.test(s)) return 'Apad Uddharana';
  if (/nirvana shatakam/i.test(s)) return 'Nirvana Shatakam';
  if (/hare krishna/i.test(s)) return 'Hare Krishna';
  if (/durga saptashati/i.test(s)) return 'Saptashati';
  if (/shriman narayan/i.test(s)) return 'Shriman Narayan';
  if (/atharva/i.test(s)) return 'Atharvashirsha';
  if (/kanda sashti/i.test(s)) return 'Kanda Sashti';
  if (/subramanya bhuj/i.test(s)) return 'Subramanya';
  if (/pavan guru/i.test(s)) return 'Pavan Guru';
  if (/slok \(japji end\)/i.test(s)) return 'Japji Slok';
  if (/deh shiva/i.test(s)) return 'Deh Shiva';
  if (/tu mera pita/i.test(s)) return 'Tu Mera Pita';
  if (/mool mantar/i.test(s)) return 'Mool Mantar';
  if (/japji sahib/i.test(s)) return 'Japji Sahib';
  if (/ram ram/i.test(s)) return 'Ram Ram';
  if (/shirdi sai/i.test(s)) return 'Sai Invocation';
  if (/giridhar gopal/i.test(s)) return 'Giridhar Gopal';
  if (/sri m/i.test(s)) return 'Quiet Oneness';
  if (/tibetan heart/i.test(s)) return 'Heart Mantra';
  if (/hundred-syllable/i.test(s)) return '100-Syllable';
  if (/guru stotram/i.test(s)) return 'Guru Stotram';
  if (/chalisa/i.test(s)) return 'Chalisa';
  if (/aarti/i.test(s)) return 'Aarti';
  if (/beej/i.test(s)) return 'Beej Mantra';
  if (/mool/i.test(s)) return 'Mool Mantra';
  if (/gayatri/i.test(s)) return 'Gayatri';
  if (/bajrang/i.test(s)) return 'Bajrang Baan';
  if (/sundarkand/i.test(s)) return 'Sundarkand';
  if (/mrityunjaya/i.test(s)) return 'Mahamrityunjaya';
  if (/rudra/i.test(s)) return 'Rudrashtakam';
  if (/sahasra/i.test(s)) return 'Sahasranama';
  if (/shabad/i.test(s)) return 'Shabad';
  if (/ardas/i.test(s)) return 'Ardas';
  if (/stotram|stotra|ashtak/i.test(s)) return 'Stotram';
  if (s.length <= 16) return s;
  const words = s.split(/\s+/);
  let out = '';
  for (const w of words) {
    if ((out ? `${out} ${w}` : w).length > 16) break;
    out = out ? `${out} ${w}` : w;
  }
  return out || s.slice(0, 16);
}

export function getPopularPrayerForDeity(deity) {
  if (!deity) return null;
  if (POPULAR_PRAYERS[deity.id]) return POPULAR_PRAYERS[deity.id];
  const isSikh = deity.category === 'sikh';
  const isTibetan = deity.category === 'buddhist';
  const nativeScript = (deity.devanagariMantra || deity.sanskritName || '').split('·')[0].trim();
  return {
    title: `${deity.name} Mantra`,
    nativeTitle: deity.sanskritName || deity.name,
    nativeLangLabel: isSikh ? 'ਪੰਜਾਬੀ' : isTibetan ? 'བོད་ཡིག / हिंदी' : 'हिंदी',
    en: [deity.primaryMantra, ...(deity.sampleChants || []).filter((c) => c !== deity.primaryMantra)].join('\n\n'),
    native: nativeScript || deity.primaryMantra
  };
}

/**
 * Returns up to 5 most popular categorized prayers & mantras for each deity
 * (e.g., Chalisa, Aarti, Bajrang Baan, Sundarkand, Beej Mantra) with clean
 * non-truncated tab labels and zero duplicates.
 */
export function getPrayersListForDeity(deity, canonicalMantras = []) {
  if (!deity) return [];
  const isSikh = deity.category === 'sikh' || deity.isRecitation;
  const isTibetan = deity.category === 'buddhist';
  const defaultLangLabel = isSikh ? 'ਪੰਜਾਬੀ' : isTibetan ? 'བོད་ཡིག / हिंदी' : 'हिंदी';

  const items = [];
  const seenLabels = new Set();
  const seenNorm = new Set();

  const register = (item) => {
    const label = shortPrayerTabLabel(item.tabLabel || item.title, items.length);
    const key = label.toLowerCase();
    const norm = key.replace(/[^a-z0-9]/g, '');
    if (seenLabels.has(key) || seenNorm.has(norm)) return false;
    if (norm === 'stotram' && items.some((x) => /stotram|ashtak/i.test(x.tabLabel))) return false;
    // Skip duplicate generic "Aarti" when main prayer is already that deity's signature aarti
    if (norm === 'aarti' && main && /om jai|jai lakshmi|jai ganesh|kunj bihari|ambe gauri/i.test(main.title)) return false;
    seenLabels.add(key);
    seenNorm.add(norm);
    items.push({ ...item, tabLabel: label });
    return true;
  };

  const main = POPULAR_PRAYERS[deity.id];
  if (main) {
    register({ id: 'main', ...main });
  }

  for (const extra of EXTRA_PRAYERS[deity.id] || []) {
    if (items.length >= MAX_PRAYERS_PER_DEITY) break;
    register(extra);
  }

  // Only add genuinely popular remaining prayers/mantras (skip filler variants!)
  if (items.length < MAX_PRAYERS_PER_DEITY) {
    const grouped = new Map();
    canonicalMantras.forEach((m, idx) => {
      const rawType = String(m.type || '').trim();
      if (!rawType || FILLER_PRAYER_TYPE_RE.test(rawType)) return;
      if (deity.category === 'saints' && items.length >= 1) return;
      const label = shortPrayerTabLabel(rawType, idx);
      const norm = label.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (seenLabels.has(label.toLowerCase()) || seenNorm.has(norm)) return;
      if (!grouped.has(label)) grouped.set(label, { list: [], score: prayerPopularityScore(rawType) });
      grouped.get(label).list.push(m);
    });

    const ranked = Array.from(grouped.entries()).sort((a, b) => a[1].score - b[1].score);
    for (const [label, { list }] of ranked) {
      if (items.length >= MAX_PRAYERS_PER_DEITY) break;
      register({
        id: `lib_${label.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
        tabLabel: label,
        title: `${deity.name} · ${label}`,
        nativeTitle: `${(deity.sanskritName || deity.name).split('·')[0].trim()} · ${label}`,
        nativeLangLabel: main?.nativeLangLabel || defaultLangLabel,
        en: list.map((m) => m.text).filter(Boolean).join('\n\n'),
        native: list.map((m) => m.devanagari || m.text).filter(Boolean).join('\n\n')
      });
    }
  }

  if (!items.length) {
    const fb = getPopularPrayerForDeity(deity);
    items.push({ id: 'fallback', tabLabel: 'Mantra', ...fb });
  }
  return items.slice(0, MAX_PRAYERS_PER_DEITY);
}
