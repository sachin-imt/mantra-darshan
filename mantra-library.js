/**
 * Comprehensive Multi-Mantra & Major Prayers Library (mantra-library.js)
 *
 * Maps all 44 built-in deities to authentic mantras AND opening 5–7 second lines
 * of major Chalisas, Aartis, Stotrams, Kavachas, Sahasranamas, Saptashati,
 * Ashtakams, Navagraha Stotram verses, and Tibetan/Buddhist prayers.
 */

export const MANTRA_LIBRARY = {
  // =========================================================================
  // HINDU GODS & GODDESSES (20)
  // =========================================================================
  hanuman: [
    { type: 'Mool Mantra', text: 'Om Shri Hanumate Namaha', devanagari: 'ॐ श्री हनुमते नमः' },
    { type: 'Beej Mantra', text: 'Om Ham Hanumate Namaha', devanagari: 'ॐ हं हनुमते नमः' },
    { type: 'Hanuman Gayatri', text: 'Om Anjaneyaya Vidmahe Vayuputraya Dheemahi Tanno Hanumat Prachodayat', devanagari: 'ॐ आंजनेयाय विद्महे वायुपुत्राय धीमहि तन्नो हनुमत् प्रचोदयात्' },
    { type: 'Hanuman Chalisa Doha', text: 'Shri Guru Charan Saroj Raj Nij Man Mukur Sudhari Barnau Raghubar Bimal Jasu Jo Dayaku Phal Chari', devanagari: 'श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि' },
    { type: 'Hanuman Chalisa Doha 2', text: 'Buddhiheen Tanu Janike Sumirau Pavan Kumar Bal Buddhi Vidya Dehu Mohi Harahu Kalesh Vikar', devanagari: 'बुद्धिहीन तनु जानिके सुमिरौं पवन कुमार' },
    { type: 'Hanuman Chalisa Chaupai', text: 'Jai Hanuman Gyan Gun Sagar Jai Kapis Tihun Lok Ujagar', devanagari: 'जय हनुमान ज्ञान गुन सागर' },
    { type: 'Bajrang Baan', text: 'Nishchay Prem Prateet Te Binay Karai Sanman Tehi Ke Karaj Sakal Shubh Siddh Karai Hanuman', devanagari: 'निश्चय प्रेम प्रतीति ते बिनय करैं सनमान' },
    { type: 'Bajrang Baan Chaupai', text: 'Jai Hanumant Sant Hitkari Sun Lije Prabhu Araj Hamari', devanagari: 'जय हनुमन्त सन्त हितकारी' },
    { type: 'Hanuman Aarti', text: 'Aarti Kije Hanuman Lala Ki Dusht Dalan Raghunath Kala Ki', devanagari: 'आरती कीजै हनुमान लला की' },
    { type: 'Sankat Mochan Ashtak', text: 'Bal Samay Ravi Bhakshi Liyo Tab Tinhun Lok Bhayo Andhiyaro', devanagari: 'बाल समय रवि भक्षि लियो तब' },
    { type: 'Hanuman Chalisa End', text: 'Pavan Tanay Sankat Haran Mangal Murti Roop Ram Lakhan Sita Sahit Hriday Basahu Sur Bhoop', devanagari: 'पवन तनय संकट हरन मंगल मूरति रूप' },
    { type: 'Sundarkand Invocation', text: 'Shantam Shashvatam Aprameyam Anagham Nirvana Shantipradam', devanagari: 'शान्तं शाश्वतमप्रमेयमनघं निर्वाणशान्तिप्रदम्' },
    { type: 'Sundarkand Invocation 2', text: 'Nanyam Spriha Raghupate Hridaye Asmadiye Satyam Vadami Cha Bhavan Akhilantaratma', devanagari: 'नान्या स्पृहा रघुपते हृदयेऽस्मदीये' },
    { type: 'Sundarkand Atulit Baladhamam', text: 'Atulit Baladhamam Hemashailabhadeham Danujavana Krishanum Gyaninam Agraganyam', devanagari: 'अतुलितबलधामं हेमशैलाभदेहं' },
    { type: 'Sundarkand Opening Chaupai', text: 'Jamvant Ke Bachan Suhae Suni Hanumant Hriday Ati Bhae', devanagari: 'जामवंत के बचन सुहाए सुनि हनुमंत हृदय अति भाए' },
    { type: 'Sundarkand Path', text: 'Prabisi Nagar Kije Sab Kaja Hriday Rakhi Kausalpur Raja', devanagari: 'प्रबिसि नगर कीजे सब काजा हृदय राखि कोसलपुर राजा' },
    { type: 'Sundarkand Departure', text: 'Tab Lagi Mohi Parikhehu Tumh Bhai Sahi Dukh Kand Mool Phal Khai', devanagari: 'तब लगि मोहि परिखेहु तुम्ह भाई' },
    { type: 'Sundarkand', text: 'Sundarkand Path Sundar Kand', devanagari: 'सुन्दरकाण्ड पाठ' },
    { type: 'Maruti Stotra', text: 'Bhimarupi Maharudra Vajra Hanuman Maruti', devanagari: 'भीमरूपी महारुद्रा वज्रहनुमान मारुती' },
    { type: 'Popular Chant', text: 'Jai Bajrang Bali Sankat Mochan', devanagari: 'जय बजरंग बली' },
    { type: 'Puranic Verse', text: 'Manojavam Maruta Tulya Vegam Jitendriyam Buddhimatam Varishtham', devanagari: 'मनोजवं मारुततुल्यवेगं' }
  ],
  shiva: [
    { type: 'Panchakshari', text: 'Om Namah Shivaya', devanagari: 'ॐ नमः शिवाय' },
    { type: 'Beej Mantra', text: 'Om Hraum Namah Shivaya', devanagari: 'ॐ ह्रौं नमः शिवाय' },
    { type: 'Maha Mrityunjaya', text: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat', devanagari: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्' },
    { type: 'Shiva Aarti', text: 'Om Jai Shiv Omkara Swami Jai Shiv Omkara Brahma Vishnu Sadashiva Ardhangi Dhara', devanagari: 'ॐ जय शिव ओंकारा' },
    { type: 'Shiva Tandava Stotram', text: 'Jatatavi Galajjala Pravaha Pavitasthale Galevalambya Lambitam Bhujanga Tunga Malikam', devanagari: 'जटाटवीगलज्जलप्रवाहपावितस्थले' },
    { type: 'Shiva Chalisa', text: 'Jai Ganesh Girija Suvan Mangal Mool Sujan Kahat Ayodhya Das Tum Dehu Abhay Vardan', devanagari: 'जय गणेश गिरिजा सुवन' },
    { type: 'Shiva Chalisa Chaupai', text: 'Jai Girija Pati Deen Dayala Sada Karat Santan Pratipala', devanagari: 'जय गिरिजापति दीन दयाला' },
    { type: 'Rudrashtakam', text: 'Namamisha Mishana Nirvana Rupam Vibhum Vyapakam Brahma Veda Svarupam', devanagari: 'नमामीशमीशान निर्वाणरूपं' },
    { type: 'Rudrashtakam (Variant)', text: 'Namamish Ishan Nirvan Rupam', devanagari: 'नमामीशमीशान निर्वाणरूपं' },
    { type: 'Lingashtakam', text: 'Brahma Murari Surarchita Lingam Nirmala Bhashita Shobhita Lingam', devanagari: 'ब्रह्ममुरारिसुरार्चितलिङ्गं' },
    { type: 'Bilvashtakam', text: 'Tridalam Trigunakaram Trinetram Cha Triyayudham Trijanma Papa Samharam Eka Bilvam Shivarpanam', devanagari: 'त्रिदलं त्रिगुणाकारं त्रिनेत्रं च त्रियायुधम्' },
    { type: 'Shiva Panchakshara', text: 'Nagendra Haraya Trilochanaya Bhasmanga Ragaya Maheshvaraya', devanagari: 'नागेन्द्रहाराय त्रिलोचनाय' },
    { type: 'Jyotirlinga Stotram', text: 'Saurashtre Somnathancha Shri Shaile Mallikarjunam Ujjayinyam Mahakalam', devanagari: 'सौराष्ट्रे सोमनाथं च' },
    { type: 'Rudra Gayatri', text: 'Om Tatpurushaya Vidmahe Mahadevaya Dheemahi Tanno Rudrah Prachodayat', devanagari: 'ॐ तत्पुरुषाय विद्महे महादेवाय धीमहि तन्नो रुद्रः प्रचोदयात्' },
    { type: 'Chant', text: 'Har Har Mahadev Shambho', devanagari: 'हर हर महादेव' },
    { type: 'Karpura Gauram', text: 'Karpura Gauram Karunavataram Sansara Saram Bhujagendra Haram', devanagari: 'कर्पूरगौरं करुणावतारं' }
  ],
  ganesha: [
    { type: 'Beej / Mool', text: 'Om Gam Ganapataye Namaha', devanagari: 'ॐ गं गणपतये नमः' },
    { type: 'Short Mool', text: 'Om Shri Ganeshaya Namaha', devanagari: 'ॐ श्री गणेशाय नमः' },
    { type: 'Ganesh Aarti', text: 'Jai Ganesh Jai Ganesh Jai Ganesh Deva Mata Jaki Parvati Pita Mahadeva', devanagari: 'जय गणेश जय गणेश जय गणेश देवा' },
    { type: 'Sukh Karta Aarti', text: 'Sukh Karta Dukh Harta Varta Vighnachi Nurvi Purvi Prem Krupa Jayachi', devanagari: 'सुखकर्ता दुखहर्ता वार्ता विघ्नाची' },
    { type: 'Jai Dev Mangal Murti Aarti', text: 'Jaidev Jaidev Jai Mangal Murti Darshan Matre Man Kamna Purti', devanagari: 'जय देव जय देव जय मंगल मूर्ति' },
    { type: 'Ganesh Chalisa', text: 'Jai Ganapati Sadgun Sadan Kavi Var Badan Kripal Vighna Haran Mangal Karan Jai Jai Girijalal', devanagari: 'जय गणपति सदगुण सदन' },
    { type: 'Sankat Nashan Stotram', text: 'Pranamya Shirasa Devam Gauri Putram Vinayakam Bhaktavasam Smarennityam Ayuh Kamartha Siddhaye', devanagari: 'प्रणम्य शिरसा देवं गौरीपुत्रं विनायकम्' },
    { type: 'Ganapati Atharvashirsha', text: 'Om Namaste Ganapataye Tvameva Pratyaksham Tattvamasi', devanagari: 'ॐ नमस्ते गणपतये' },
    { type: 'Ganesh Vandana', text: 'Gajananam Bhutaganadi Sevitam Kapittha Jambu Phala Sara Bhakshitam', devanagari: 'गजाननं भूतगणादिसेवितं' },
    { type: 'Ganesha Gayatri', text: 'Om Ekadantaya Vidmahe Vakratundaya Dheemahi Tanno Danti Prachodayat', devanagari: 'ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि तन्नो दन्तिः प्रचोदयात्' },
    { type: 'Shloka', text: 'Vakratunda Mahakaya Suryakoti Samaprabha Nirvighnam Kuru Me Deva', devanagari: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ' },
    { type: 'Popular Chant', text: 'Ganpati Bappa Morya', devanagari: 'गणपति बप्पा मोरया' }
  ],
  krishna: [
    { type: 'Beej Mantra', text: 'Om Kleem Krishnaya Namaha', devanagari: 'ॐ क्लीं कृष्णाय नमः' },
    { type: 'Hare Krishna Mahamantra', text: 'Hare Krishna Hare Krishna Krishna Krishna Hare Hare Hare Rama Hare Rama Rama Rama Hare Hare', devanagari: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे' },
    { type: 'Krishna Aarti', text: 'Aarti Kunj Bihari Ki Shri Girdhar Krishna Murari Ki', devanagari: 'आरती कुंज बिहारी की' },
    { type: 'Madhurashtakam', text: 'Adharam Madhuram Vadanam Madhuram Nayanam Madhuram Hasitam Madhuram', devanagari: 'अधरं मधुरं वदनं मधुरं' },
    { type: 'Achyutam Keshavam', text: 'Achyutam Keshavam Krishna Damodaram Rama Narayanam Janaki Vallabham', devanagari: 'अच्युतं केशवं कृष्ण दामोदरं' },
    { type: 'Krishna Chalisa', text: 'Banshi Shobhit Kar Madhura Neel Jalad Tan Shyam', devanagari: 'बंशी शोभित कर मधुर' },
    { type: 'Govindam Prayer', text: 'Govindam Adi Purusham Tam Aham Bhajami', devanagari: 'गोविन्दमादिपुरुषं तमहं भजामि' },
    { type: 'Krishna Gayatri', text: 'Om Damodaraya Vidmahe Rukmini Vallabhaya Dheemahi Tanno Krishnah Prachodayat', devanagari: 'ॐ दामोदराय विद्महे रुक्मिणी वल्लभाय धीमहि तन्नो कृष्णः प्रचोदयात्' },
    { type: 'Stotram', text: 'Shri Krishna Govinda Hare Murari He Natha Narayana Vasudeva', devanagari: 'श्री कृष्ण गोविन्द हरे मुरारी' },
    { type: 'Bhagavad Gita', text: 'Vasudeva Sutam Devam Kamsa Chanura Mardanam', devanagari: 'वसुदेवसुतं देवं' }
  ],
  durga: [
    { type: 'Beej / Mool', text: 'Om Dum Durgayei Namaha', devanagari: 'ॐ दुं दुर्गायै नमः' },
    { type: 'Navarna Mantra', text: 'Om Aim Hreem Kleem Chamundayai Vichche', devanagari: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे' },
    { type: 'Durga Saptashati / Dhyana', text: 'Sarva Mangala Mangalye Shive Sarvartha Sadhike Sharanye Tryambake Gauri Narayani Namostute', devanagari: 'सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके' },
    { type: 'Durga Saptashati Devi Suktam', text: 'Ya Devi Sarva Bhuteshu Shakti Rupena Samsthita Namastasyai Namastasyai Namastasyai Namo Namah', devanagari: 'या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता' },
    { type: 'Durga Saptashati / Argala', text: 'Jayanti Mangala Kali Bhadrakali Kapalini Durga Kshama Shiva Dhatri Svaha Svadha Namostute', devanagari: 'जयन्ती मङ्गला काली भद्रकाली कपालिनी' },
    { type: 'Durga Saptashati Closing', text: 'Namo Devyai Mahadevyai Shivayai Satatam Namah Namah Prakrityai Bhadrayai Niyatah Pranatah Sma Tam', devanagari: 'नमो देव्यै महादेव्यै शिवायै सततं नमः' },
    { type: 'Mahishasura Mardini Stotram', text: 'Ayi Giri Nandini Nandita Medini Vishva Vinodini Nandinute', devanagari: 'अयि गिरिनन्दिनि नन्दितमेदिनि' },
    { type: 'Durga Aarti', text: 'Jai Ambe Gauri Maiya Jai Shyama Gauri Tumko Nishdin Dhyavat Hari Brahma Shivri', devanagari: 'जय अम्बे गौरी' },
    { type: 'Jagdambe Aarti', text: 'Ambe Tu Hai Jagdambe Kali Jai Durge Khappar Wali', devanagari: 'अम्बे तू है जगदम्बे काली' },
    { type: 'Durga Chalisa', text: 'Namo Namo Durge Sukh Karani Namo Namo Ambe Dukh Harani', devanagari: 'नमो नमो दुर्गे सुख करनी' },
    { type: 'Durga Gayatri', text: 'Om Girijayai Vidmahe Shiva Priyayai Dheemahi Tanno Durga Prachodayat', devanagari: 'ॐ गिरिजायै विद्महे शिवप्रियायै धीमहि तन्नो दुर्गा प्रचोदयात्' }
  ],
  lakshmi: [
    { type: 'Beej / Mool', text: 'Om Shreem Mahalakshmiyei Namaha', devanagari: 'ॐ श्रीं महालक्ष्म्यै नमः' },
    { type: 'Ashtalakshmi', text: 'Om Hreem Shreem Lakshmibhyo Namaha', devanagari: 'ॐ ह्रीं श्रीं लक्ष्मीभ्यो नमः' },
    { type: 'Lakshmi Aarti', text: 'Om Jai Lakshmi Mata Maiya Jai Lakshmi Mata Tumko Nishdin Sevat Hari Vishnu Vidhata', devanagari: 'ॐ जय लक्ष्मी माता' },
    { type: 'Mahalakshmi Ashtakam', text: 'Namastestu Mahamaye Shree Pithe Sura Pujite Shankha Chakra Gada Haste Mahalakshmi Namostute', devanagari: 'नमस्तेऽस्तु महामाये श्रीपीठे सुरपूजिते' },
    { type: 'Kanakadhara Stotram', text: 'Angam Hareh Pulaka Bhushanam Ashrayanti BhringanganEva Mukulabharanam Tamalam', devanagari: 'अङ्गं हरेः पुलकभूषणमाश्रयन्ती' },
    { type: 'Sri Suktam', text: 'Hiranyavarnam Harinim Suvarna Rajata Srajam Chandram Hiranmayim Lakshmim', devanagari: 'हिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम्' },
    { type: 'Lakshmi Chalisa', text: 'Matu Lakshmi Kari Kripa Karahu Hriday Mein Vaas', devanagari: 'मातु लक्ष्मी करि कृपा' },
    { type: 'Lakshmi Gayatri', text: 'Om Mahalakshmyai Cha Vidmahe Vishnu Patnyai Cha Dheemahi Tanno Lakshmi Prachodayat', devanagari: 'ॐ महालक्ष्म्यै च विद्महे विष्णुपत्न्यै च धीमहि तन्नो लक्ष्मीः प्रचोदयात्' },
    { type: 'Kamala Beej', text: 'Om Shreem Hreem Shreem Kamale Kamalalaye Prasida Prasida', devanagari: 'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद' }
  ],
  saraswati: [
    { type: 'Beej / Mool', text: 'Om Aim Saraswatyai Namaha', devanagari: 'ॐ ऐं सरस्वत्यै नमः' },
    { type: 'Saraswati Aarti', text: 'Jai Saraswati Mata Maiya Jai Saraswati Mata Sadgun Vaibhav Shalini Tribhuvan Vikhyata', devanagari: 'जय सरस्वती माता' },
    { type: 'Saraswati Chalisa', text: 'Janak Janani Pad Kamal Raj Nij Mastak Par Dhari', devanagari: 'जनक जननि पद कमल रज' },
    { type: 'Saraswati Gayatri', text: 'Om Saraswatyai Vidmahe Brahmaputryai Dheemahi Tanno Devi Prachodayat', devanagari: 'ॐ सरस्वत्यै विद्महे ब्रह्मपुत्र्यै धीमहि तन्नो देवी प्रचोदयात्' },
    { type: 'Vandana', text: 'Ya Kundendu Tushara Hara Dhavala Ya Shubhra Vastravrita', devanagari: 'या कुन्देन्दु तुषारहार धवला' },
    { type: 'Prayer', text: 'Saraswati Namastubhyam Varade Kamarupini', devanagari: 'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि' }
  ],
  kali: [
    { type: 'Beej / Mool', text: 'Om Krim Kalikayei Namaha', devanagari: 'ॐ क्रीं कालिकायै नमः' },
    { type: 'Maha Kali', text: 'Om Kreem Kreem Kreem Hum Hum Hreem Hreem Dakshine Kalike', devanagari: 'ॐ क्रीं क्रीं क्रीं हूँ हूँ ह्रीं ह्रीं दक्षिणे कालिके' },
    { type: 'Kali Aarti', text: 'Mangal Ki Seva Sun Meri Devi Hath Jod Tere Dwar Khade', devanagari: 'मंगल की सेवा सुन मेरी देवी' },
    { type: 'Kali Chalisa', text: 'Jai Kali Kalkatte Wali Tera Vachan Na Jaye Khali', devanagari: 'जय काली कलकत्ते वाली' },
    { type: 'Kali Gayatri', text: 'Om Kalikayai Vidmahe Smashana Vasinyai Dheemahi Tanno Aghora Prachodayat', devanagari: 'ॐ कालिकायै विद्महे श्मशानवासिन्यै धीमहि तन्नो अघोरः प्रचोदयात्' },
    { type: 'Chant', text: 'Jai Maa Kali Adya Shakti', devanagari: 'जय माँ काली' }
  ],
  rama: [
    { type: 'Mool Mantra', text: 'Om Shri Ramaya Namaha', devanagari: 'ॐ श्री रामाय नमः' },
    { type: 'Beej Mantra', text: 'Om Ram Ramaya Namaha', devanagari: 'ॐ रां रामाय नमः' },
    { type: 'Taraka Mantra', text: 'Shri Ram Jai Ram Jai Jai Ram', devanagari: 'श्री राम जय राम जय जय राम' },
    { type: 'Ram Stuti', text: 'Shri Ramchandra Kripalu Bhajman Haran Bhav Bhay Darunam', devanagari: 'श्रीरामचन्द्र कृपालु भजुमन' },
    { type: 'Ram Aarti', text: 'Aarti Shri Ramayan Ji Ki Kirti Kalit Lalit Siya Pi Ki', devanagari: 'आरती श्री रामायण जी की' },
    { type: 'Ram Raksha Stotram', text: 'Charitam Raghunathasya Shatakoti Pravistaram Ekaikam Aksharam Pumsam Mahapataka Nashanam', devanagari: 'चरितं रघुनाथस्य शतकोटिप्रविस्तरम्' },
    { type: 'Ram Chalisa', text: 'Shri Raghubir Bhakt Hitkari Sun Lije Prabhu Araj Hamari', devanagari: 'श्री रघुबीर भक्त हितकारी' },
    { type: 'Ramashtakam', text: 'Bhaje Vishesha Sundaram Samasta Papa Khandanam', devanagari: 'भजे विशेषसुन्दरं समस्तपापखण्डनम्' },
    { type: 'Rama Gayatri', text: 'Om Dasharathaya Vidmahe Sita Vallabhaya Dheemahi Tanno Ramah Prachodayat', devanagari: 'ॐ दाशरथाय विद्महे सीता वल्लभाय धीमहि तन्नो रामः प्रचोदयात्' },
    { type: 'Bhajan', text: 'Raghupati Raghav Raja Ram Patit Pavan Sita Ram', devanagari: 'रघुपति राघव राजा राम' }
  ],
  vishnu: [
    { type: 'Ashtakshari', text: 'Om Namo Narayanaya', devanagari: 'ॐ नमो नारायणाय' },
    { type: 'Dwadashakshari', text: 'Om Namo Bhagavate Vasudevaya', devanagari: 'ॐ नमो भगवते वासुदेवाय' },
    { type: 'Shriman Narayan Chant', text: 'Shriman Narayan Narayan Hari Hari', devanagari: 'श्रीमन्नारायण नारायण हरि हरि' },
    { type: 'Short Mool', text: 'Om Vishnave Namaha', devanagari: 'ॐ विष्णवे नमः' },
    { type: 'Om Jai Jagdish Aarti', text: 'Om Jai Jagdish Hare Swami Jai Jagdish Hare Bhakt Jano Ke Sankat Dash Jano Ke Sankat Kshan Mein Door Kare', devanagari: 'ॐ जय जगदीश हरे स्वामी जय जगदीश हरे' },
    { type: 'Vishnu Sahasranamam Dhyana', text: 'Shuklam Baradharam Vishnum Shashi Varnam Chaturbhujam Prasanna Vadanam Dhyayet Sarva Vighnopa Shantaye', devanagari: 'शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम्' },
    { type: 'Vishnu Sahasranamam Opening', text: 'Om Vishvam Vishnur Vashatkaro Bhuta Bhavya Bhavat Prabhuh Bhutakrit Bhutabhrit Bhavo Bhutatma Bhutabhavanah', devanagari: 'विश्वं विष्णुर्वषट्कारो भूतभव्यभवत्प्रभुः' },
    { type: 'Sahasranamam Phala', text: 'Yasya Smarana Matrena Janma Samsara Bandhanat Vimuchyate Namastasmai Vishnave Prabha Vishnave', devanagari: 'यस्य स्मरणमात्रेण जन्मसंसारबन्धनात्' },
    { type: 'Dhyana Shloka', text: 'Shantakaram Bhujagashayanam Padmanabham Suresham Vishvadharam Gagana Sadrisham', devanagari: 'शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं' },
    { type: 'Vishnu Chalisa', text: 'Vishnu Suniye Vinay Sevak Ki Chit Lay Kirat Kuchh Varnan Karun Deeje Gyan Batay', devanagari: 'विष्णु सुनिये विनय सेवक की चित लाय' },
    { type: 'Shri Hari Stotram', text: 'Jagajjala Palam Chalat Kantha Malam', devanagari: 'जगज्जालपालं चलत्कण्ठमालं' },
    { type: 'Narayana Gayatri', text: 'Om Narayanaya Vidmahe Vasudevaya Dheemahi Tanno Vishnu Prachodayat', devanagari: 'ॐ नारायणाय विद्महे वासुदेवाय धीमहि तन्नो विष्णुः प्रचोदयात्' }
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
    { type: 'Kanda Sashti Kavacham', text: 'Thuthiporkku Valvinai Pom Thunbam Pom Nenjil', devanagari: 'तुतिप्पोर्क्कु वल्विनै पोम्' },
    { type: 'Subramanya Bhujangam', text: 'Sada Balarupapi Vighnadri Hantri', devanagari: 'सदा बालरूपापि विघ्नाद्रिहन्त्री' },
    { type: 'Popular Chant', text: 'Vel Vel Muruga Vetri Vel Muruga', devanagari: 'वेल वेल मुरुगा' }
  ],
  narasimha: [
    { type: 'Mool Mantra', text: 'Om Namo Bhagavate Narasimhaya', devanagari: 'ॐ नमो भगवते नरसिंहाय' },
    { type: 'Ugram Viram', text: 'Om Ugram Viram Maha Vishnum Jvalantam Sarvato Mukham Nrisimham Bhishanam Bhadram Mrityu Mrityum Namamyaham', devanagari: 'ॐ उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम्' },
    { type: 'Narasimha Aarti', text: 'Om Jai Narasimha Hare Prabhu Jai Narasimha Hare', devanagari: 'ॐ जय नरसिंह हरे' },
    { type: 'Narasimha Gayatri', text: 'Om Vajranakhaya Vidmahe Tikshnadamshtraya Dheemahi Tanno Narasimhah Prachodayat', devanagari: 'ॐ वज्रनखाय विद्महे तीक्ष्णदंष्ट्राय धीमहि तन्नो नरसिंहः प्रचोदयात्' }
  ],
  dattatreya: [
    { type: 'Beej / Mool', text: 'Om Dram Dattatreyaya Namaha', devanagari: 'ॐ द्रां दत्तात्रेयाय नमः' },
    { type: 'Dattatreya Gayatri', text: 'Om Digambaraya Vidmahe Yogirajaya Dheemahi Tanno Dattah Prachodayat', devanagari: 'ॐ दिगम्बराय विद्महे योगिराजाय धीमहि तन्नो दत्तः प्रचोदयात्' },
    { type: 'Popular Chant', text: 'Digambara Digambara Shripad Vallabh Digambara', devanagari: 'दिगम्बरा दिगम्बरा श्रीपाद वल्लभ दिगम्बरा' },
    { type: 'Gurudev Datta', text: 'Shri Gurudev Datta Jai Gurudev Datta', devanagari: 'श्री गुरुदेव दत्त' }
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
    { type: 'Radha Chalisa', text: 'Shri Radhe Rani Jai Jai Vrishabhanu Dulari', devanagari: 'श्री राधे रानी जय जय' },
    { type: 'Popular Chant', text: 'Radhe Radhe Barsane Wali Radhe', devanagari: 'राधे राधे' }
  ],
  gayatri: [
    { type: 'Gayatri Aarti', text: 'Jayati Jay Gayatri Mata Jayati Jay Gayatri Mata', devanagari: 'जयति जय गायत्री माता' },
    { type: 'Gayatri Chalisa', text: 'Hreem Shreem Kleem Medha Prabha Jeevan Jyoti Prachand', devanagari: 'ह्रीं श्रीं क्लीं मेधा प्रभा' }
  ],
  lalita: [
    { type: 'Mool Mantra', text: 'Om Aim Hreem Shreem Lalita Ambikayai Namaha', devanagari: 'ॐ ऐं ह्रीं श्रीं ललिताम्बिकायै नमः' },
    { type: 'Tripura Sundari', text: 'Om Aim Hreem Shreem Tripura Sundaryai Namaha', devanagari: 'ॐ ऐं ह्रीं श्रीं त्रिपुरसुन्दर्यै नमः' },
    { type: 'Lalita Sahasranama', text: 'Shri Mata Shri Maharajni Shrimat Simhasaneshvari', devanagari: 'श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी' },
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
    { type: 'Kalabhairavashtakam', text: 'Deva Raja Sevyamana Pavana Anghri Pankajam Vyala Yajna Sutram Indu Shekharam Kripakaram', devanagari: 'देवराज सेव्यमान पावनांघ्रि पंकजम्' },
    { type: 'Kaal Bhairav Aarti', text: 'Jai Bhairav Deva Prabhu Jai Bhairav Deva', devanagari: 'जय भैरव देवा' }
  ],
  batuk_bhairav: [
    { type: 'Apad Uddharana', text: 'Om Hreem Batukaya Apad Uddharanaya Kuru Kuru Batukaya Hreem Om', devanagari: 'ॐ ह्रीं बटुकाय आपदुद्धारणाय कुरु कुरु बटुकाय ह्रीं ॐ' },
    { type: 'Short Mool', text: 'Om Hreem Batukanathaya Namaha', devanagari: 'ॐ ह्रीं बटुकनाथाय नमः' },
    { type: 'Name Mantra', text: 'Om Batuk Bhairavaya Namaha', devanagari: 'ॐ बटुक भैरवाय नमः' },
    { type: 'Batuk Bhairav Aarti', text: 'Jai Batuk Bhairav Deva', devanagari: 'जय बटुक भैरव देवा' }
  ],
  swarna_bhairav: [
    { type: 'Mool Mantra', text: 'Om Aim Hreem Shreem Swarna Akarshana Bhairavaya Namaha', devanagari: 'ॐ ऐं ह्रीं श्रीं स्वर्णाकर्षण भैरवाय नमः' },
    { type: 'Wealth Mantra', text: 'Om Shreem Hreem Kleem Swarna Akarshana Bhairavaya Mama Daridrya Vinashanaya Phat', devanagari: 'ॐ श्रीं ह्रीं क्लीं स्वर्णाकर्षण भैरवाय' },
    { type: 'Long Mantra', text: 'Om Namo Bhagavate Swarna Akarshana Bhairavaya Dhana Dhanya Vriddhikaraya', devanagari: 'ॐ नमो भगवते स्वर्णाकर्षण भैरवाय' }
  ],

  // =========================================================================
  // NAVAGRAHA — ALL 9 PLANETS (9) + NAVAGRAHA STOTRAM VERSES
  // =========================================================================
  surya: [
    { type: 'Classical Beej', text: 'Om Hram Hreem Hraum Sah Suryaya Namaha', devanagari: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः' },
    { type: 'Short Beej', text: 'Om Ghrini Suryaya Namaha', devanagari: 'ॐ घृणि सूर्याय नमः' },
    { type: 'Puranic / Nama', text: 'Om Suryaya Namaha', devanagari: 'ॐ सूर्याय नमः' },
    { type: 'Aditya Hridaya Stotram', text: 'Tato Yuddha Parishrantam Samare Chintaya Sthitam Ravanam Chagrato Drishtva', devanagari: 'ततो युद्धपरिश्रान्तं समरे चिन्तया स्थितम्' },
    { type: 'Surya Ashtakam', text: 'Adideva Namastubhyam Prasida Mama Bhaskara Divakara Namastubhyam Prabhakara Namostute', devanagari: 'आदिदेव नमस्तुभ्यं प्रसीद मम भास्कर' },
    { type: 'Surya Aarti', text: 'Jai Kashyap Nandan Om Jai Aditya', devanagari: 'जय कश्यप नंदन ॐ जय आदित्य' },
    { type: 'Navagraha Stotram', text: 'Japa Kusuma Sankasham Kashyapeyam Mahadyutim Tamorim Sarva Papaghnam Pranatosmi Divakaram', devanagari: 'जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम्' },
    { type: 'Gayatri Mahamantra', text: 'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat', devanagari: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्' },
    { type: 'Surya Gayatri', text: 'Om Ashwadhwajaya Vidmahe Pashahastaya Dheemahi Tanno Suryah Prachodayat', devanagari: 'ॐ अश्वध्वजाय विद्महे पाशहस्ताय धीमहि तन्नो सूर्यः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Aa Krishnena Rajasa Vartamano Niveshayannamritam Martyam Cha Hiranyayena Savita Rathena', devanagari: 'ॐ आ कृष्णेन रजसा वर्तमानो' }
  ],
  chandra: [
    { type: 'Classical Beej', text: 'Om Shram Shreem Shraum Sah Chandraya Namaha', devanagari: 'ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः' },
    { type: 'Short Beej', text: 'Om Chan Chandraye Namah', devanagari: 'ॐ चं चन्द्राय नमः' },
    { type: 'Short Beej', text: 'Om Som Somaya Namaha', devanagari: 'ॐ सों सोमाय नमः' },
    { type: 'Puranic / Nama', text: 'Om Chandraya Namaha', devanagari: 'ॐ चन्द्राय नमः' },
    { type: 'Navagraha Stotram', text: 'Dadhi Shankha Tusharabham Kshirodarnava Sambhavam Namami Shashinam Somam Shambhor Mukuta Bhushanam', devanagari: 'दधिशङ्खतुषाराभं क्षीरोदार्णवसंभवम्' },
    { type: 'Chandra Gayatri', text: 'Om Padmadhwajaya Vidmahe Hema Roopaya Dheemahi Tanno Chandrah Prachodayat', devanagari: 'ॐ पद्मध्वजाय विद्महे हेमरूपाय धीमहि तन्नो चन्द्रः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Imam Deva Asapatnam Suvadhvam Mahate Kshatraya', devanagari: 'ॐ इमं देवा असपत्नं सुवध्वं' }
  ],
  mangala: [
    { type: 'Short Beej', text: 'Om Mam Mangalaya Namaha', devanagari: 'ॐ मं मंगलाय नमः' },
    { type: 'Short Variant', text: 'Om Mam Mangalay Namah', devanagari: 'ॐ मं मंगलाय नमः' },
    { type: 'Classical Beej', text: 'Om Kram Kreem Kraum Sah Bhaumaya Namaha', devanagari: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः' },
    { type: 'Beej Triplet', text: 'Om Kram Kreem Krom', devanagari: 'ॐ क्रां क्रीं क्रौं' },
    { type: 'Puranic / Nama', text: 'Om Angarakaya Namaha', devanagari: 'ॐ अंगारकाय नमः' },
    { type: 'Navagraha Stotram', text: 'Dharani Garbha Sambhutam Vidyut Kanti Samaprabham Kumaram Shakti Hastam Tam Mangalam Pranamamyaham', devanagari: 'धरणीगर्भसंभूतं विद्युत्कान्तिसमप्रभम्' },
    { type: 'Mangal Chalisa', text: 'Jai Jai Jai Mangal Sukhdata', devanagari: 'जय जय जय मंगल सुखदाता' },
    { type: 'Mangala Gayatri', text: 'Om Veeradhawajaya Vidmahe Vighnahastaya Dheemahi Tanno Bhaumah Prachodayat', devanagari: 'ॐ वीरध्वजाय विद्महे विघ्नहस्ताय धीमहि तन्नो भौमः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Agnimurdha Divah Kakut Patih Prithivya Ayam', devanagari: 'ॐ अग्निमूर्धा दिवः ककुत्पतिः' }
  ],
  budha: [
    { type: 'Classical Beej', text: 'Om Bram Breem Braum Sah Budhaya Namaha', devanagari: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः' },
    { type: 'Short Beej', text: 'Om Bum Budhaya Namaha', devanagari: 'ॐ बुं बुधाय नमः' },
    { type: 'Puranic / Nama', text: 'Om Budhaya Namaha', devanagari: 'ॐ बुधाय नमः' },
    { type: 'Navagraha Stotram', text: 'Priyangu Kalika Shyamam Rupenapratimam Budham Saumyam Saumya Gunopetam Tam Budham Pranamamyaham', devanagari: 'प्रियंगुकलिकाश्यामं रूपेणाप्रतिमं बुधम्' },
    { type: 'Budha Gayatri', text: 'Om Gajadhwajaya Vidmahe Sukhahastaya Dheemahi Tanno Budhah Prachodayat', devanagari: 'ॐ गजध्वजाय विद्महे सुखहस्ताय धीमहि तन्नो बुधः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Udbudhyasvagne Prati Jagrihi Tvam', devanagari: 'ॐ उद्बुध्यस्वाग्ने प्रति जागृहि' }
  ],
  brihaspati: [
    { type: 'Classical Beej', text: 'Om Gram Greem Graum Sah Gurave Namaha', devanagari: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः' },
    { type: 'Short Beej', text: 'Om Brim Brihaspataye Namaha', devanagari: 'ॐ बृं बृहस्पतये नमः' },
    { type: 'Puranic / Nama', text: 'Om Gurave Namaha', devanagari: 'ॐ गुरवे नमः' },
    { type: 'Guru Variant', text: 'Om Guruve Namaha', devanagari: 'ॐ गुरुवे नमः' },
    { type: 'Short Beej (Gum)', text: 'Om Gum Guruve Namah', devanagari: 'ॐ गुं गुरुवे नमः' },
    { type: 'Navagraha Stotram', text: 'Devanam Cha Rishinam Cha Gurum Kanchan Sannibham Buddhi Bhutam Trilokesham Tam Namami Brihaspatim', devanagari: 'देवानां च ऋषीणां च गुरुं काञ्चनसंनिभम्' },
    { type: 'Guru Stotram', text: 'Gurur Brahma Gurur Vishnuh Gurur Devo Maheshvarah Guru Sakshat Para Brahma Tasmai Shri Gurave Namah', devanagari: 'गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः' },
    { type: 'Guru Vandana', text: 'Akhanda Mandalakaram Vyaptam Yena Characharam Tatpadam Darshitam Yena Tasmai Shri Gurave Namah', devanagari: 'अखण्डमण्डलाकारं व्याप्तं येन चराचरम्' },
    { type: 'Brihaspati Aarti', text: 'Om Jai Brihaspati Deva Jai Brihaspati Deva', devanagari: 'ॐ जय बृहस्पति देवा' },
    { type: 'Guru Aarti', text: 'Om Jai Guru Deva', devanagari: 'ॐ जय गुरु देवा' },
    { type: 'Vedic Mantra', text: 'Om Brihaspate Ati Yadaryo Arhad Dyumadvibhati Kratumajjaneshu', devanagari: 'ॐ बृहस्पते अति यदर्यो अर्हद्' },
    { type: 'Guru Gayatri', text: 'Om Vrishabhadwajaya Vidmahe Krunihastaya Dheemahi Tanno Guruh Prachodayat', devanagari: 'ॐ वृषभध्वजाय विद्महे कृणिहस्ताय धीमहि तन्नो गुरुः प्रचोदयात्' }
  ],
  shukra: [
    { type: 'Classical Beej', text: 'Om Dram Dreem Draum Sah Shukraya Namaha', devanagari: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः' },
    { type: 'Short Beej', text: 'Om Shum Shukraya Namaha', devanagari: 'ॐ शुं शुक्राय नमः' },
    { type: 'Puranic / Nama', text: 'Om Shukraya Namaha', devanagari: 'ॐ शुक्राय नमः' },
    { type: 'Navagraha Stotram', text: 'Hima Kunda Mrinalabham Daityanam Paramam Gurum Sarva Shastra Pravaktaram Bhargavam Pranamamyaham', devanagari: 'हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम्' },
    { type: 'Shukra Gayatri', text: 'Om Ashwadhwajaya Vidmahe Dhanurhastaya Dheemahi Tanno Shukrah Prachodayat', devanagari: 'ॐ अश्वध्वजाय विद्महे धनुर्हस्ताय धीमहि तन्नो शुक्रः प्रचोदयात्' }
  ],
  shani: [
    { type: 'Short Beej', text: 'Om Sham Shanishcharaya Namaha', devanagari: 'ॐ शं शनैश्चराय नमः' },
    { type: 'Short Variant', text: 'Om Sam Shanishcharaya Namaha', devanagari: 'ॐ सं शनैश्चराय नमः' },
    { type: 'Classical Beej', text: 'Om Pram Preem Praum Sah Shanaischaraya Namaha', devanagari: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः' },
    { type: 'Shani Chalisa', text: 'Jayati Jayati Shani Dev Dayala Karat Sada Bhaktan Pratipala', devanagari: 'जयति जयति शनि देव दयाला' },
    { type: 'Shani Aarti', text: 'Jai Jai Shri Shani Dev Bhaktan Hitkari', devanagari: 'जय जय श्री शनि देव' },
    { type: 'Shani Gayatri', text: 'Om Kakadhwajaya Vidmahe Khadgahastaya Dheemahi Tanno Mandah Prachodayat', devanagari: 'ॐ काकध्वजाय विद्महे खड्गहस्ताय धीमहि तन्नो मन्दः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Shanno Devirabhishtaya Apo Bhavantu Peetaye', devanagari: 'ॐ शन्नो देवीरभिष्टय आपो भवन्तु पीतये' },
    { type: 'Puranic Stotra', text: 'Nilanjana Samabhasam Raviputram Yamagrajam Chhaya Martanda Sambhutam Tam Namami Shanaishcharam', devanagari: 'नीलाञ्जन समाभासं रविपुत्रं यमाग्रजम्' }
  ],
  rahu: [
    { type: 'Short Beej', text: 'Om Rang Rahave Namaha', devanagari: 'ॐ रां राहवे नमः' },
    { type: 'Short Variant', text: 'Om Ram Rahave Namaha', devanagari: 'ॐ रं राहवे नमः' },
    { type: 'Classical Beej', text: 'Om Bhram Bhreem Bhraum Sah Rahave Namaha', devanagari: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः' },
    { type: 'Puranic / Nama', text: 'Om Rahave Namaha', devanagari: 'ॐ राहवे नमः' },
    { type: 'Navagraha Stotram', text: 'Ardhakayam Mahaviryam Chandraditya Vimardanam Simhika Garbha Sambhutam Tam Rahum Pranamamyaham', devanagari: 'अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम्' },
    { type: 'Rahu Gayatri', text: 'Om Nagadhwajaya Vidmahe Padmahastaya Dheemahi Tanno Rahuh Prachodayat', devanagari: 'ॐ नागध्वजाय विद्महे पद्महस्ताय धीमहि तन्नो राहुः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Kaya Naschitra Abhuvadooti Sadavridhah Sakha', devanagari: 'ॐ कया नश्चित्र आभुवदूती' }
  ],
  ketu: [
    { type: 'Short Beej', text: 'Om Kem Ketave Namaha', devanagari: 'ॐ कें केतवे नमः' },
    { type: 'Short Variant', text: 'Om Kem Ketve Namaha', devanagari: 'ॐ कें केत्वे नमः' },
    { type: 'Classical Beej', text: 'Om Stram Streem Straum Sah Ketave Namaha', devanagari: 'ॐ स्त्रां स्त्रीं स्त्रौं सः केतवे नमः' },
    { type: 'Puranic / Nama', text: 'Om Ketave Namaha', devanagari: 'ॐ केतवे नमः' },
    { type: 'Navagraha Stotram', text: 'Palasha Pushpa Sankasham Tarakagraha Mastakam Raudram Raudratmakam Ghoram Tam Ketum Pranamamyaham', devanagari: 'पलाशपुष्पसंकाशं तारकाग्रहमस्तकम्' },
    { type: 'Ketu Gayatri', text: 'Om Ashwadhwajaya Vidmahe Shoolahastaya Dheemahi Tanno Ketuh Prachodayat', devanagari: 'ॐ अश्वध्वजाय विद्महे शूलहस्ताय धीमहि तन्नो केतुः प्रचोदयात्' },
    { type: 'Vedic Mantra', text: 'Om Ketum Krinvannaketave Pesho Marya Apeshase', devanagari: 'ॐ केतुं कृण्वन्नकेतवे' }
  ],

  // =========================================================================
  // TIBETAN & BUDDHIST DEITIES (12)
  // =========================================================================
  avalokiteshvara: [
    { type: 'Heart Mantra', text: 'Om Mani Padme Hum', devanagari: 'ॐ मणि पद्मे हूँ' },
    { type: 'Tibetan Pronunciation', text: 'Om Mani Peme Hung', devanagari: 'ॐ मणि पेमे हूँ' },
    { type: 'Heart Sutra', text: 'Gate Gate Paragate Parasamgate Bodhi Svaha', devanagari: 'गते गते पारगते पारसंगते बोधि स्वाहा' },
    { type: 'East Asian', text: 'Namo Guan Shi Yin Pusa' }
  ],
  green_tara: [
    { type: 'Heart Mantra', text: 'Om Tare Tuttare Ture Soha', devanagari: 'ॐ तारे तुत्तारे तुरे स्वाहा' },
    { type: 'Sanskrit Form', text: 'Om Tare Tuttare Ture Svaha', devanagari: 'ॐ तारे तुत्तारे तुरे स्वाहा' },
    { type: '21 Taras Praise', text: 'Om Jetsunma Pagma Drolma La Chagtsal Lo' }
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
  ],

  // =========================================================================
  // SIKH / GURBANI (4)
  // =========================================================================
  waheguru: [
    { type: 'Mool Mantar', text: 'Ik Onkar Satnam Karta Purakh Nirbhau Nirvair Akal Murat Ajuni Saibhang Gur Prasad', devanagari: 'ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ ਅਕਾਲ ਮੂਰਤਿ' },
    { type: 'Simran', text: 'Satnam Shri Waheguru Waheguru Ji Ka Khalsa Waheguru Ji Ki Fateh', devanagari: 'ਸਤਿਨਾਮ ਵਾਹਿਗੁਰੂ' },
    { type: 'Japji Sahib Opening', text: 'Jap Aad Sach Jugad Sach Hai Bhi Sach Nanak Hosi Bhi Sach', devanagari: 'ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ' },
    { type: 'Chaupai Sahib', text: 'Hamri Karo Haath Dai Racha Puran Hoe Chit Ki Ichha', devanagari: 'ਹਮਰੀ ਕਰੋ ਹਾਥ ਦੈ ਰੱਛਾ' },
    { type: 'Sukhmani Sahib', text: 'Sukhmani Sukh Amrit Prabh Naam Simrau Simar Simar Sukh Pavau', devanagari: 'ਸੁਖਮਨੀ ਸੁਖ ਅੰਮ੍ਰਿਤ ਪ੍ਰਭ ਨਾਮੁ' },
    { type: 'Anand Sahib', text: 'Anand Bhaya Meri Maye Satguru Main Paya', devanagari: 'ਅਨੰਦੁ ਭਇਆ ਮੇਰੀ ਮਾਏ ਸਤਿਗੁਰੂ ਮੈ ਪਾਇਆ' },
    { type: 'Kirtan Sohila', text: 'Jai Ghar Kirtan Aakhiye Karte Ka Hoe Beechara', devanagari: 'ਜੈ ਘਰਿ ਕੀਰਤਿ ਆਖੀਐ' },
    { type: 'Rehras Sahib', text: 'So Dar Tera Keha So Ghar Keha Jit Beh Sarab Samale', devanagari: 'ਸੋ ਦਰੁ ਤੇਰਾ ਕੇਹਾ' }
  ],
  guru_nanak: [
    { type: 'Dhan Guru Nanak', text: 'Dhan Guru Nanak Satguru Nanak Pargatya Miti Dhundh Jag Chanan Hoa', devanagari: 'ਸਤਿਗੁਰ ਨਾਨਕ ਪ੍ਰਗਟਿਆ ਮਿਟੀ ਧੁੰਧੁ ਜਗਿ ਚਾਨਣੁ ਹੋਆ' },
    { type: 'Nanak Naam', text: 'Nanak Naam Jahaj Hai Chade So Utre Paar', devanagari: 'ਨਾਨਕ ਨਾਮੁ ਜਹਾਜੁ ਹੈ' },
    { type: 'Slok (Japji End)', text: 'Pavan Guru Pani Pita Mata Dharat Mahat', devanagari: 'ਪਵਣੁ ਗੁਰੂ ਪਾਣੀ ਪਿਤਾ ਮਾਤਾ ਧਰਤਿ ਮਹਤੁ' }
  ],
  guru_gobind_singh: [
    { type: 'Deh Shiva Shabad', text: 'Deh Shiva Bar Mohe Ehai Shubh Karman Te Kabhu Na Taron', devanagari: 'ਦੇਹ ਸਿਵਾ ਬਰੁ ਮੋਹਿ ਇਹੈ ਸੁਭ ਕਰਮਨ ਤੇ ਕਬਹੂੰ ਨ ਟਰੋਂ' },
    { type: 'Jaap Sahib', text: 'Chakkar Chihan Ar Baran Jat Ar Pat Nahin Jih', devanagari: 'ਚਕ੍ਰ ਚਿਹਨ ਅਰੁ ਬਰਨ ਜਾਤਿ ਅਰੁ ਪਾਤਿ ਨਹਿਨ ਜਿਹ' },
    { type: 'Chandi Di Var / Ardas', text: 'Pritham Bhagauti Simar Kai Gur Nanak Layi Dhyaye', devanagari: 'ਪ੍ਰਿਥਮ ਭਗੌਤੀ ਸਿਮਰਿ ਕੈ' },
    { type: 'Tav Prasad Savaiye', text: 'Sravag Sudh Samuh Sidhan Ke Dekh Phirio Ghar Jog Jati Ke', devanagari: 'ਸ੍ਰਾਵਗ ਸੁੱਧ ਸਮੂਹ ਸਿਧਾਨ ਕੇ' },
    { type: 'Jaikara', text: 'Bole So Nihal Sat Sri Akal', devanagari: 'ਬੋਲੇ ਸੋ ਨਿਹਾਲ ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ' },
    { type: 'Mitar Pyare Nu', text: 'Mitar Pyare Nu Haal Mureedan Da Kehna', devanagari: 'ਮਿਤ੍ਰ ਪਿਆਰੇ ਨੂੰ ਹਾਲ ਮੁਰੀਦਾਂ ਦਾ ਕਹਿਣਾ' }
  ],
  harmandir_gurbani: [
    { type: 'Shabad', text: 'Tu Mera Pita Tu Hai Mera Mata Tu Mera Bandhap Tu Mera Bhrata', devanagari: 'ਤੂ ਮੇਰਾ ਪਿਤਾ ਤੂਹੈ ਮੇਰਾ ਮਾਤਾ' },
    { type: 'Shabad', text: 'Tera Kiya Meetha Lage Har Naam Padarath Nanak Mange', devanagari: 'ਤੇਰਾ ਕੀਆ ਮੀਠਾ ਲਾਗੈ' },
    { type: 'Shabad', text: 'Aukhi Ghadi Na Dekhan Deyi Apna Birad Samale', devanagari: 'ਅਉਖੀ ਘੜੀ ਨ ਦੇਖਣ ਦੇਈ' },
    { type: 'Ardas Closing', text: 'Nanak Naam Chardi Kala Tere Bhane Sarbat Da Bhala', devanagari: 'ਨਾਨਕ ਨਾਮ ਚੜ੍ਹਦੀ ਕਲਾ ਤੇਰੇ ਭਾਣੇ ਸਰਬੱਤ ਦਾ ਭਲਾ' },
    { type: 'Shabad', text: 'Lakh Khushian Patshahian Je Satguru Nadar Kare', devanagari: 'ਲਖ ਖੁਸੀਆ ਪਾਤਿਸਾਹੀਆ' },
    { type: 'Shabad', text: 'Jo Mange Thakur Apne Te Soi Soi Deve', devanagari: 'ਜੋ ਮਾਗਹਿ ਠਾਕੁਰ ਅਪੁਨੇ ਤੇ' }
  ],

  // =========================================================================
  // SAINTS & SAGES (12)
  // =========================================================================
  vivekananda: [
    { type: 'Upanishadic Call', text: 'Uttishthat Jagrata Prapya Varan Nibodhata', devanagari: 'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत' },
    { type: 'Archetype', text: 'Swami Vivekananda Strength Karma Yoga', devanagari: 'स्वामी विवेकानन्द' }
  ],
  yogananda: [
    { type: 'Kriya Anchor', text: 'Paramahansa Yogananda Kriya Yoga Inner Light', devanagari: 'परमहंस योगानन्द' }
  ],
  ramana_maharshi: [
    { type: 'Self Inquiry', text: 'Ramana Maharshi Who Am I Arunachala Shiva', devanagari: 'श्री रमण महर्षि' }
  ],
  neem_karoli_baba: [
    { type: 'Grace Mantra', text: 'Neem Karoli Baba Maharajji Ram Ram Sub Ek', devanagari: 'नीम करोली बाबा · राम राम' }
  ],
  anandamayi_ma: [
    { type: 'Surrender', text: 'Anandamayi Ma Quiet Peace Surrender', devanagari: 'श्री आनन्दमयी माँ' }
  ],
  ramakrishna: [
    { type: 'Mool', text: 'Om Shri Ramakrishnaya Namaha', devanagari: 'ॐ श्री रामकृष्णाय नमः' }
  ],
  sai_baba: [
    { type: 'Mool', text: 'Om Sai Ram Sabka Malik Ek', devanagari: 'ॐ साईं राम · सबका मालिक एक' },
    { type: 'Shirdi Mantra', text: 'Om Sai Nathaya Namaha Shraddha Saburi', devanagari: 'ॐ साईं नाथाय नमः' }
  ],
  tulsidas: [
    { type: 'Devotion', text: 'Goswami Tulsidas Ramcharitmanas', devanagari: 'गोस्वामी तुलसीदास' }
  ],
  kabir: [
    { type: 'Sahaj', text: 'Sant Kabir Das Direct Truth', devanagari: 'सन्त कबीर दास' }
  ],
  meerabai: [
    { type: 'Bhakti', text: 'Meerabai Mere To Giridhar Gopal', devanagari: 'मेरे तो गिरिधर गोपाल' }
  ],
  adi_shankaracharya: [
    { type: 'Nirvana Shatakam', text: 'Chidananda Rupah Shivoham Shivoham', devanagari: 'चिदानन्दरूपः शिवोऽहं शिवोऽहम्' },
    { type: 'Mahavakya', text: 'Aham Brahmasmi Adi Shankaracharya', devanagari: 'अहं ब्रह्मास्मि' }
  ],
  varkari_saints: [
    { type: 'Abhanga', text: 'Vitthal Vitthal Gyanba Tukaram Sant Dnyaneshwar', devanagari: 'विठ्ठल विठ्ठल · ज्ञानबा तुकाराम' }
  ],
  sri_m: [
    { type: 'Dhyana Anchor', text: 'Sri M Madhukarnath Kriya Yoga Oneness', devanagari: 'श्री एम · हम सब एक हैं' },
    { type: 'Satsang', text: 'Satsang Foundation Manav Ekta Walk of Hope', devanagari: 'मानव एकता · ॐ' }
  ]
};

export function getMantrasForDeity(deityId) {
  return MANTRA_LIBRARY[deityId] || [];
}

export function getTotalMantraCount() {
  return Object.values(MANTRA_LIBRARY).reduce((sum, list) => sum + list.length, 0);
}
