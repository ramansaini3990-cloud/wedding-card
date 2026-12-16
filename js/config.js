/* =====================================================================
   TWO BROTHERS WEDDING WEBSITE — BILINGUAL CONFIG FILE (EN + HI)
   ---------------------------------------------------------------------
   Every piece of text, date, image, venue and phone number on the site
   comes from THIS file. Text fields support { en: "...", hi: "..." }
   for seamless English & Hindi switching (or plain strings).
   ===================================================================== */

const WEDDING_CONFIG = {

  /* ---------------------------------------------------------------
     1. THE TWO COUPLES (Brother 1 + Bride 1, Brother 2 + Bride 2)
     --------------------------------------------------------------- */
  couples: [
    {
      id: "couple1",
      groom: {
        name: { en: "Nitin", hi: "नितिन" },
        fullName: { en: "Nitin Gotharwal", hi: "चि. नितिन गोठरवाल" }
      },
      bride: {
        name: { en: "Pooja", hi: "पूजा" },
        fullName: { en: "Pooja Maurya", hi: "सौ. का. पूजा मौर्या" },
        parents: {
          en: "Daughter of Smt. Baby Devi & Shri Omprakash Maurya",
          hi: "सुपुत्री- श्रीमती बेबी देवी एवं श्री ओमप्रकाश मौर्या"
        }
      },
      nameOrder: "groom-first",
      initials: "N & P",
      wedding: {
        date: "2027-01-27",
        time: "16:15",
        endTime: "23:30",
        city: { en: "Sanganer, Jaipur", hi: "सांगानेर, जयपुर" },
        venue: { en: "Manbhar Palace", hi: "मनभर पैलेस" },
        address: { en: "Sanganer, Jaipur, Rajasthan", hi: "सांगानेर, जयपुर (राज.)" },
        note: {
          en: "Baraat departs from our residence at Laxmi Vihar, Rampura Road, Sanganer at 4:15 PM by bus for Manbhar Palace. Panigrahan Sanskar as per Shubh Lagna.",
          hi: "बारात हमारे निवास स्थान रामपुरा रोड, सांगानेर से बुधवार, 27 जनवरी 2027 को सायं 4:15 बजे बस द्वारा रवाना होकर मनभर पैलेस (सांगानेर) के लिए प्रस्थान करेगी।"
        },
        mapEmbedUrl: "https://www.google.com/maps?q=Manbhar+Palace+Sanganer+Jaipur&output=embed",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Manbhar+Palace+Sanganer+Jaipur",
        calendarTitle: { en: "Nitin & Pooja's Wedding", hi: "नितिन संग पूजा — शुभ विवाह" },
        calendarLocation: { en: "Manbhar Palace, Sanganer, Jaipur, Rajasthan", hi: "मनभर पैलेस, सांगानेर, जयपुर" },
        calendarDescription: {
          en: "Nikasi & Baraat at 4:15 PM from Laxmi Vihar, Rampura Road, Sanganer to Manbhar Palace. Panigrahan Sanskar as per Shubh Lagna.",
          hi: "निकासी सायं 4:15 बजे एवं पाणिग्रहण संस्कार शुभलग्नानुसार — मनभर पैलेस, सांगानेर।"
        }
      },
      story: {
        intro: {
          en: "With the grace of Maa Shakambhari Devi and blessings of elders, Nitin & Pooja begin their sacred journey together.",
          hi: "राजरानी माँ शाकम्भरी देवी की कृपा एवं बुजुर्गों के आशीष से नितिन और पूजा अपने मंगलमय वैवाहिक जीवन की शुरुआत कर रहे हैं।"
        },
        timeline: [
          {
            title: { en: "Family Blessings & Shubh Lagna", hi: "पीला चावल एवं लग्न-टीका" },
            date: { en: "21 – 23 January 2027", hi: "21 – 23 जनवरी 2027" },
            text: {
              en: "Celebrations begin with Peela Chawal (21 Jan, 7:15 AM) and Lagna-Tika (23 Jan, 4:15 PM) at Laxmi Vihar, Rampura Road, Sanganer.",
              hi: "शुभ वैवाहिक कार्यक्रमों की शुरुआत पीला चावल (21 जनवरी, प्रातः 7:15 बजे) और लग्न-टीका (23 जनवरी, सायं 4:15 बजे) के साथ निवास स्थान सांगानेर में होगी।"
            },
            image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900&q=70&auto=format&fit=crop"
          },
          {
            title: { en: "Mangal Parinay at Manbhar Palace", hi: "मंगल परिणय — मनभर पैलेस" },
            date: { en: "27 January 2027", hi: "बुधवार, 27 जनवरी 2027" },
            text: {
              en: "Following Baan Sakdi, Chak Pujan, Haldi-Mehndi and Bindori, Nitin's Baraat proceeds to Manbhar Palace, Sanganer for the sacred pheras with Pooja.",
              hi: "बान साकड़ी, चाक पूजन, हल्दी-मेहन्दी व बिन्दोरी के पश्चात् 27 जनवरी को बारात मनभर पैलेस, सांगानेर प्रस्थान करेगी एवं शुभलग्नानुसार पाणिग्रहण संस्कार सम्पन्न होगा।"
            },
            image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&q=70&auto=format&fit=crop"
          }
        ]
      }
    },
    {
      id: "couple2",
      groom: {
        name: { en: "Tarun", hi: "तरूण" },
        fullName: { en: "Tarun Gotharwal", hi: "चि. तरूण गोठरवाल" }
      },
      bride: {
        name: { en: "Prachi", hi: "प्राची" },
        fullName: { en: "Prachi Nagar", hi: "सौ. का. प्राची नागर" },
        parents: {
          en: "Daughter of Smt. Maya Devi & Shri Vishnu Nagar",
          hi: "सुपुत्री- श्रीमती माया देवी एवं श्री विष्णु नागर"
        }
      },
      nameOrder: "groom-first",
      initials: "T & P",
      wedding: {
        date: "2027-01-31",
        time: "16:15",
        endTime: "23:30",
        city: { en: "Sanganer, Jaipur", hi: "सांगानेर, जयपुर" },
        venue: { en: "R.C. Dukya Garden", hi: "आर.सी. डुक्या गार्डन" },
        address: { en: "Diggi Road, Sanganer, Jaipur, Rajasthan", hi: "डिग्गी रोड, सांगानेर, जयपुर (राज.)" },
        note: {
          en: "Baraat departs from our residence at Laxmi Vihar, Rampura Road, Sanganer at 4:15 PM by bus for R.C. Dukya Garden. Panigrahan Sanskar as per Shubh Lagna.",
          hi: "बारात हमारे निवास स्थान रामपुरा रोड, सांगानेर से रविवार, 31 जनवरी 2027 को सायं 4:15 बजे बस द्वारा रवाना होकर आर.सी. डुक्या गार्डन, डिग्गी रोड (सांगानेर) के लिए प्रस्थान करेगी।"
        },
        mapEmbedUrl: "https://www.google.com/maps?q=RC+Dukya+Garden+Diggi+Road+Sanganer+Jaipur&output=embed",
        mapLink: "https://www.google.com/maps/search/?api=1&query=R.C.+Dukya+Garden+Diggi+Road+Sanganer+Jaipur",
        calendarTitle: { en: "Tarun & Prachi's Wedding", hi: "तरूण संग प्राची — शुभ विवाह" },
        calendarLocation: { en: "R.C. Dukya Garden, Diggi Road, Sanganer, Jaipur, Rajasthan", hi: "आर.सी. डुक्या गार्डन, डिग्गी रोड, सांगानेर, जयपुर" },
        calendarDescription: {
          en: "Nikasi & Baraat at 4:15 PM from Laxmi Vihar, Rampura Road, Sanganer to R.C. Dukya Garden. Panigrahan Sanskar as per Shubh Lagna.",
          hi: "निकासी सायं 4:15 बजे एवं पाणिग्रहण संस्कार शुभलग्नानुसार — आर.सी. डुक्या गार्डन, डिग्गी रोड, सांगानेर।"
        }
      },
      story: {
        intro: {
          en: "Guided by ancestral blessings and family warmth, Tarun & Prachi unite in a lifelong bond of love and togetherness.",
          hi: "पितृ देवों की कृपा एवं परिवार के स्नेह से तरूण और प्राची परिणय सूत्र में बंधने जा रहे हैं।"
        },
        timeline: [
          {
            title: { en: "Pre-Wedding Rituals", hi: "बान साकड़ी, हल्दी-मेहन्दी एवं भात" },
            date: { en: "29 – 30 January 2027", hi: "29 – 30 जनवरी 2027" },
            text: {
              en: "Festivities commence with Baan Sakdi (29 Jan, 8:15 AM), followed by Chak Pujan, Haldi-Mehndi and Bhaat (Pehrawani) on 30 Jan.",
              hi: "29 जनवरी को बान साकड़ी (प्रातः 8:15 बजे) तथा 30 जनवरी को चाक पूजन, हल्दी-मेहन्दी और भात (पहरावणी) कार्यक्रम सम्पन्न होंगे।"
            },
            image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=900&q=70&auto=format&fit=crop"
          },
          {
            title: { en: "Mangal Parinay at R.C. Dukya Garden", hi: "मंगल परिणय — आर.सी. डुक्या गार्डन" },
            date: { en: "31 January 2027", hi: "रविवार, 31 जनवरी 2027" },
            text: {
              en: "Tarun's Baraat departs Laxmi Vihar at 4:15 PM for R.C. Dukya Garden, Diggi Road, Sanganer for the sacred Panigrahan Sanskar with Prachi.",
              hi: "31 जनवरी को निकासी सायं 4:15 बजे होकर बारात आर.सी. डुक्या गार्डन, डिग्गी रोड प्रस्थान करेगी व शुभलग्नानुसार पाणिग्रहण संस्कार होगा।"
            },
            image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=70&auto=format&fit=crop"
          }
        ]
      }
    }
  ],

  /* ---------------------------------------------------------------
     2. SHARED WEDDING SETTINGS
     --------------------------------------------------------------- */
  wedding: {
    timezone: "+05:30",
    celebrationDates: {
      en: "27 & 31 Jan · Reception 3 Feb 2027",
      hi: "27 व 31 जनवरी · प्रीतिभोज 3 फरवरी 2027"
    },
    city: {
      en: "Gotharwal Family · Sanganer, Jaipur",
      hi: "गोठरवाल परिवार · सांगानेर, जयपुर"
    }
  },

  /* ---------------------------------------------------------------
     3. WEBSITE / SHARING
     --------------------------------------------------------------- */
  site: {
    brand: { en: "N&P · T&P", hi: "नितिन-पूजा · तरूण-प्राची" },
    initials: { en: "N&P · T&P", hi: "शुभ विवाह" },
    faviconInitials: "NP·TP",
    title: {
      en: "Nitin & Pooja · Tarun & Prachi — Shubh Vivah | Gotharwal Family",
      hi: "नितिन संग पूजा · तरूण संग प्राची — शुभ विवाह | गोठरवाल परिवार"
    },
    description: {
      en: "Gotharwal Family cordially invites you to the weddings of Nitin & Pooja (27 Jan 2027), Tarun & Prachi (31 Jan 2027), and Aashirwad & Reception on 3 Feb 2027 at Mangalam Palace, Jaipur.",
      hi: "गोठरवाल परिवार की ओर से नितिन संग पूजा (27 जनवरी 2027), तरूण संग प्राची (31 जनवरी 2027) एवं आशीर्वाद व प्रीतिभोज (3 फरवरी 2027, मंगलम पैलेस) में पधारने का स्नेह भरा निमंत्रण।"
    },
    shareText: {
      en: "🙏 Shubh Vivah Invitation from Gotharwal Family! Celebrate Nitin & Pooja (27 Jan), Tarun & Prachi (31 Jan) & Grand Reception on 3 Feb 2027 at Mangalam Palace, Jaipur.",
      hi: "🙏 गोठरवाल परिवार का स्नेह भरा निमंत्रण! नितिन संग पूजा (27 जनवरी), तरूण संग प्राची (31 जनवरी) एवं आशीर्वाद व प्रीतिभोज (3 फरवरी 2027, मंगलम पैलेस, जयपुर) में सपरिवार पधारने की कृपा करें।"
    },
    url: ""
  },

  /* ---------------------------------------------------------------
     4. HERO (first screen)
     --------------------------------------------------------------- */
  hero: {
    tagline: {
      en: "Shree Ganeshay Namah · Shubh Vivah",
      hi: "|| श्री गणेशाय नमः || · शुभ विवाह"
    },
    subtitle: {
      en: "Smt. Asha Devi & Shri Gopal Lal Gotharwal cordially invite you to celebrate the weddings of their beloved sons",
      hi: "श्रीमती आशा देवी एवं श्री गोपाल लाल गोठरवाल अपने सुपुत्रों के मंगल परिणय के शुभ अवसर पर आपको सस्नेह सादर आमन्त्रित करते हैं"
    },
    backgroundImage: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1800&q=75&auto=format&fit=crop"
  },

  /* ---------------------------------------------------------------
     5. EVENTS (Complete programme from the card)
     --------------------------------------------------------------- */
  events: [
    {
      couple: "couple1",
      name: { en: "Peela Chawal", hi: "पीला चावल" },
      icon: "haldi",
      date: "2027-01-21",
      start: "07:15",
      end: "",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Traditional morning attire", hi: "पारंपरिक परिधान" },
      description: {
        en: "Auspicious Peela Chawal ceremony marking the beginning of Nitin & Pooja's wedding festivities.",
        hi: "नितिन संग पूजा के वैवाहिक कार्यक्रमों का शुभारंभ — प्रातः 7:15 बजे।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "couple1",
      name: { en: "Lagna-Tika", hi: "लग्न-टीका" },
      icon: "wedding",
      date: "2027-01-23",
      start: "16:15",
      end: "",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Festive traditional wear", hi: "उत्सव पारंपरिक परिधान" },
      description: {
        en: "Sacred Lagna-Tika ceremony for Nitin & Pooja amidst elders' blessings.",
        hi: "नितिन संग पूजा का शुभ लग्न-टीका समारोह — सायं 4:15 बजे।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "couple1",
      name: { en: "Baan Sakdi", hi: "बान साकड़ी" },
      icon: "haldi",
      date: "2027-01-25",
      start: "08:15",
      end: "",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Yellow & bright ethnic", hi: "पीला व मांगलिक परिधान" },
      description: {
        en: "Morning Baan Sakdi ritual for Nitin.",
        hi: "नितिन का मांगलिक बान साकड़ी कार्यक्रम — प्रातः 8:15 बजे।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "couple1",
      name: { en: "Chak, Haldi & Bindori", hi: "चाक पूजन, हल्दी व बिन्दोरी" },
      icon: "mehndi",
      date: "2027-01-26",
      start: "10:15",
      end: "21:30",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Shades of yellow & floral green", hi: "पीला व हरा उत्सव परिधान" },
      description: {
        en: "Chak Pujan at 10:15 AM · Haldi & Mehndi at 1:15 PM · Bindori at 7:15 PM.",
        hi: "चाक पूजन प्रातः 10:15 बजे · हल्दी मेहन्दी दोपहर 1:15 बजे · बिन्दोरी सायं 7:15 बजे।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "couple1",
      name: { en: "Nikasi & Wedding", hi: "निकासी एवं पाणिग्रहण संस्कार" },
      icon: "wedding",
      date: "2027-01-27",
      start: "16:15",
      end: "23:30",
      venue: { en: "Manbhar Palace", hi: "मनभर पैलेस" },
      address: { en: "Sanganer, Jaipur, Rajasthan", hi: "सांगानेर, जयपुर (राज.)" },
      dressCode: { en: "Royal Indian traditional", hi: "राजसी पारंपरिक भारतीय परिधान" },
      description: {
        en: "Nikasi & Baraat departs Laxmi Vihar at 4:15 PM by bus for Manbhar Palace; Panigrahan Sanskar as per Shubh Lagna.",
        hi: "निकासी सायं 4:15 बजे निवास स्थान रामपुरा रोड से बस द्वारा मनभर पैलेस प्रस्थान · पाणिग्रहण संस्कार शुभलग्नानुसार।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Manbhar+Palace+Sanganer+Jaipur"
    },
    {
      couple: "couple2",
      name: { en: "Baan Sakdi", hi: "बान साकड़ी" },
      icon: "haldi",
      date: "2027-01-29",
      start: "08:15",
      end: "",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Yellow & traditional ethnic", hi: "पीला व मांगलिक परिधान" },
      description: {
        en: "Morning Baan Sakdi ritual for Tarun.",
        hi: "तरूण का मांगलिक बान साकड़ी कार्यक्रम — प्रातः 8:15 बजे।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "couple2",
      name: { en: "Chak, Haldi & Bhaat", hi: "चाक, हल्दी एवं भात (पहरावणी)" },
      icon: "mehndi",
      date: "2027-01-30",
      start: "10:15",
      end: "19:30",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Marigold yellow & festive attire", hi: "पीला व मांगलिक पारंपरिक परिधान" },
      description: {
        en: "Chak Pujan at 10:15 AM · Haldi & Mehndi at 1:15 PM · Bhaat (Pehrawani) at 4:15 PM.",
        hi: "चाक पूजन प्रातः 10:15 बजे · हल्दी मेहन्दी दोपहर 1:15 बजे · भात (पहरावणी) सायं 4:15 बजे।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "couple2",
      name: { en: "Nikasi & Wedding", hi: "निकासी एवं पाणिग्रहण संस्कार" },
      icon: "wedding",
      date: "2027-01-31",
      start: "16:15",
      end: "23:30",
      venue: { en: "R.C. Dukya Garden", hi: "आर.सी. डुक्या गार्डन" },
      address: { en: "Diggi Road, Sanganer, Jaipur, Rajasthan", hi: "डिग्गी रोड, सांगानेर, जयपुर (राज.)" },
      dressCode: { en: "Royal Indian traditional", hi: "राजसी पारंपरिक भारतीय परिधान" },
      description: {
        en: "Nikasi & Baraat departs Laxmi Vihar at 4:15 PM by bus for R.C. Dukya Garden; Panigrahan Sanskar as per Shubh Lagna.",
        hi: "निकासी सायं 4:15 बजे निवास स्थान रामपुरा रोड से बस द्वारा आर.सी. डुक्या गार्डन प्रस्थान · पाणिग्रहण संस्कार शुभलग्नानुसार।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=R.C.+Dukya+Garden+Diggi+Road+Sanganer+Jaipur"
    },
    {
      couple: "both",
      name: { en: "Mahila Sangeet", hi: "महिला संगीत" },
      icon: "sangeet",
      date: "2027-02-03",
      start: "10:15",
      end: "14:00",
      venue: { en: "Gotharwal Residence", hi: "गोठरवाल निवास स्थान" },
      address: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर" },
      dressCode: { en: "Vibrant festive ethnic", hi: "रंग-बिरंगे उत्सव परिधान" },
      description: {
        en: "A joyful morning of folk songs, music and dance celebrating both couples from 10:15 AM onwards.",
        hi: "प्रातः 10:15 बजे से दोनों वर-वधु के सम्मान में मंगल गीत व महिला संगीत समारोह।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Laxmi+Vihar+Rampura+Road+Sanganer+Jaipur"
    },
    {
      couple: "both",
      name: { en: "Aashirwad & Pritibhoj", hi: "आशीर्वाद समारोह एवं प्रीतिभोज" },
      icon: "reception",
      date: "2027-02-03",
      start: "19:15",
      end: "23:30",
      venue: { en: "Mangalam Palace", hi: "मंगलम पैलेस" },
      address: { en: "ISKCON Road, Muhana Mandi Road, Mansarovar, Jaipur", hi: "इस्कॉन रोड, मुहाना मण्डी रोड, मानसरोवर, जयपुर" },
      dressCode: { en: "Formal / Traditional festive attire", hi: "पारंपरिक एवं औपचारिक उत्सव परिधान" },
      description: {
        en: "Aashirwad Samaroh & Grand Reception dinner from 7:15 PM onwards blessing Nitin & Pooja and Tarun & Prachi.",
        hi: "सायं 7:15 बजे से आशीर्वाद समारोह एवं प्रीतिभोज — कृपया पधार कर नवदम्पत्तियों को स्नेहाशीष प्रदान करें।"
      },
      mapLink: "https://www.google.com/maps/search/?api=1&query=Mangalam+Palace+Mansarovar+Jaipur"
    }
  ],

  /* ---------------------------------------------------------------
     6. RECEPTION VENUE (embedded map provided by user)
     --------------------------------------------------------------- */
  venue: {
    badge: {
      en: "Aashirwad & Pritibhoj · 3 Feb 2027",
      hi: "आशीर्वाद समारोह एवं प्रीतिभोज · 3 फरवरी 2027"
    },
    name: { en: "Mangalam Palace", hi: "मंगलम पैलेस" },
    address: {
      en: "ISKCON Road, Muhana Mandi Road, Mansarovar, Jaipur, Rajasthan",
      hi: "इस्कॉन रोड, मुहाना मण्डी रोड, मानसरोवर, जयपुर (राज.)"
    },
    note: {
      en: "Join us on Wednesday, 3 February 2027 from 7:15 PM onwards for the Aashirwad Samaroh & Pritibhoj celebrating both newlywed couples.",
      hi: "बुधवार, 3 फरवरी 2027 को सायं 7:15 बजे से मंगलम पैलेस में आशीर्वाद समारोह एवं प्रीतिभोज में सपरिवार पधारने की कृपा करें।"
    },
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.397462779118!2d75.75059727366781!3d26.827307763758782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db57c0d4c0135%3A0x6db78e971e7479!2sMangalam%20Palace!5e0!3m2!1sen!2sin!4v1797420596797!5m2!1sen!2sin",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Mangalam+Palace+Mansarovar+Jaipur"
  },

  /* ---------------------------------------------------------------
     7. GALLERY
     --------------------------------------------------------------- */
  gallery: [
    { src: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=600&q=65&auto=format", alt: { en: "Bridal elegance in crimson lehenga", hi: "राजसी वधु श्रृंगार" } },
    { src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=65&auto=format", alt: { en: "Jaipur heritage", hi: "गुलाबी नगरी जयपुर" } },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=65&auto=format", alt: { en: "Tarun & Prachi — forever together", hi: "तरूण एवं प्राची — जीवनभर का साथ" } },
    { src: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=600&q=65&auto=format", alt: { en: "Royal mandap decorations", hi: "भव्य विवाह मंडप सजावट" } },
    { src: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=600&q=65&auto=format", alt: { en: "Traditional bridal jewellery", hi: "पारंपरिक आभूषण" } },
    { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=65&auto=format", alt: { en: "Wedding rings", hi: "सगाई की अंगूठियाँ" } },
    { src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=65&auto=format", alt: { en: "Amer Fort, Jaipur", hi: "आमेर दुर्ग, जयपुर" } },
    { src: "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=600&q=65&auto=format", alt: { en: "Nitin & Pooja — sunset portrait", hi: "नितिन एवं पूजा — मंगल पल" } },
    { src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&q=65&auto=format", alt: { en: "Floral aisle decor", hi: "पुष्प सजावट" } },
    { src: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=65&auto=format", alt: { en: "Royal reception feast", hi: "आशीर्वाद एवं प्रीतिभोज" } },
    { src: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&q=65&auto=format", alt: { en: "Floral mandap arch", hi: "पुष्प तोरण द्वार" } },
    { src: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=600&q=65&auto=format", alt: { en: "Celebration florals", hi: "उत्सव के रंग" } }
  ],

  /* ---------------------------------------------------------------
     8. FAMILY
     --------------------------------------------------------------- */
  family: {
    message: {
      en: "With the grace of Maa Shakambhari Devi, blessings of elders and warmth of loved ones",
      hi: "राजरानी माँ शाकम्भरी देवी, पितृ देवों की कृपा एवं बुजुर्गों के आशीष से"
    },
    groomSide: {
      title: { en: "Gotharwal Family", hi: "गोठरवाल परिवार" },
      parents: {
        en: "Grandsons of Late Smt. Lali Devi & Late Shri Gajanand Gotharwal · Sons of Smt. Asha Devi & Shri Gopal Lal Gotharwal",
        hi: "सुपौत्र- स्व. श्रीमती लाली देवी एवं स्व. श्री गजानन्द गोठरवाल · सुपुत्र- श्रीमती आशा देवी एवं श्री गोपाल लाल गोठरवाल"
      },
      members: [
        {
          relation: { en: "Parents & Uttarankakshi", hi: "माता-पिता एवं उत्तराकांक्षी" },
          names: { en: "Smt. Asha Devi & Shri Gopal Lal Gotharwal", hi: "श्रीमती आशा देवी एवं श्री गोपाल लाल गोठरवाल" }
        },
        {
          relation: { en: "Residence", hi: "निवास स्थान" },
          names: { en: "Laxmi Vihar, Rampura Road, Sanganer, Jaipur (Raj.)", hi: "लक्ष्मी विहार, रामपुरा रोड, सांगानेर, जयपुर (राज.)" }
        },
        {
          relation: { en: "Nanihal Paksh (Medatwal Family)", hi: "ननिहाल पक्ष (मेडतवाल परिवार)" },
          names: {
            en: "Late Shibbal Lal – Pancho Devi, Ghanshyam – Laltes Devi, Laxminarayan – (Late Meera Devi), Jagmohan – Rita Devi, Hemant – Sunita Devi, Tanish & Medatwal Family",
            hi: "(स्व. शिब्बल लाल - पाँचो देवी), घनश्याम जी - ललतेस देवी, लक्ष्मीनारायण जी - (स्व. मीरा देवी), जगमोहन जी - रीता देवी, हेमन्त जी - सुनीता देवी, तनिश एवं समस्त मेडतवाल परिवार"
          }
        },
        {
          relation: { en: "Swagatatur", hi: "स्वागतातुर्" },
          names: {
            en: "Jitendra – Laxmi, Devendra – Diksha, Piyush – Mamta",
            hi: "जितेन्द्र - लक्ष्मी, देवेन्द्र - दिक्षा, पीयूष - ममता"
          }
        },
        {
          relation: { en: "Vishesh Aagrah", hi: "विशेष आग्रह" },
          names: {
            en: "Smt. Prem Devi – Raghunandan Ji, Smt. Rekha Devi – Vishnu Ji",
            hi: "श्रीमती प्रेम देवी - रघुनन्दन जी, श्रीमती रेखा देवी - विष्णु जी"
          }
        },
        {
          relation: { en: "Darshanabhilashi", hi: "दर्शनाभिलाषी" },
          names: {
            en: "Shri Radheshyam – Shakuntala Devi, Shri Satish – Birma Devi, Shri Nagpal – Saroj Devi, Shri Mukesh – Pinki Devi, Shri Raju, Sitaram Ji, Laxman – Komal, Dinesh – Sunita, Devendra – Khushbu, Bablu – Keshu, Yogesh, Golu, Bittu & Gotharwal Family",
            hi: "श्री राधेश्याम - शकुन्तला देवी, श्री सतीश - बिरमा देवी, श्री नागपाल - सरोज देवी, श्री मुकेश - पिंकी देवी, श्री राजु, सीताराम जी, लक्ष्मण - कोमल, दिनेश - सुनीता, देवेन्द्र - खुशबु, बबलु - केशु, योगेश, गोलू, बिट्टू एवं समस्त गोठरवाल परिवार"
          }
        },
        {
          relation: { en: "Baal Manuhar (Little Ones)", hi: "बाल मनुहार" },
          names: {
            en: "Niharika, Rohan, Jatin, Bharat, Laxmi, Kapil, Shivam, Bhuvnesh & Aryan",
            hi: "निहारिका, रोहन, जतिन, भरत, लक्ष्मी, कपिल, शिवम, भुवनेष, आर्यन"
          }
        }
      ]
    },
    brideSides: [
      {
        coupleId: "couple1",
        title: { en: "Maurya Family (Pooja)", hi: "मौर्या परिवार (पूजा)" },
        members: [
          {
            relation: { en: "Grandparents", hi: "सुपौत्री (दादा-दादी)" },
            names: { en: "Late Smt. Kamla Devi & Late Shri Mahaveer Prasad Maurya", hi: "स्व. श्रीमती कमला देवी एवं स्व. श्री महावीर प्रसाद मौर्या" }
          },
          {
            relation: { en: "Parents", hi: "माता-पिता" },
            names: { en: "Smt. Baby Devi & Shri Omprakash Maurya", hi: "श्रीमती बेबी देवी एवं श्री ओमप्रकाश मौर्या" }
          },
          {
            relation: { en: "Residence", hi: "निवासी" },
            names: { en: "Sanganer, Jaipur (Raj.)", hi: "सांगानेर, जयपुर (राज.)" }
          },
          {
            relation: { en: "Shubh Vivah", hi: "शुभ विवाह" },
            names: { en: "Wednesday, 27 January 2027 · Manbhar Palace", hi: "बुधवार, 27 जनवरी 2027 · मनभर पैलेस" }
          }
        ]
      },
      {
        coupleId: "couple2",
        title: { en: "Nagar Family (Prachi)", hi: "नागर परिवार (प्राची)" },
        members: [
          {
            relation: { en: "Grandparents", hi: "सुपौत्री (दादा-दादी)" },
            names: { en: "Late Smt. Shanti Devi & Late Shri Mohan Lal Nagar", hi: "स्व. श्रीमती शांति देवी एवं स्व. श्री मोहन लाल नागर" }
          },
          {
            relation: { en: "Parents", hi: "माता-पिता" },
            names: { en: "Smt. Maya Devi & Shri Vishnu Nagar", hi: "श्रीमती माया देवी एवं श्री विष्णु नागर" }
          },
          {
            relation: { en: "Residence", hi: "निवासी" },
            names: { en: "Sanganer, Jaipur (Raj.)", hi: "सांगानेर, जयपुर (राज.)" }
          },
          {
            relation: { en: "Shubh Vivah", hi: "शुभ विवाह" },
            names: { en: "Sunday, 31 January 2027 · R.C. Dukya Garden", hi: "रविवार, 31 जनवरी 2027 · आर.सी. डुक्या गार्डन" }
          }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------
     9. CONTACTS (footer, tap-to-call — Preshak numbers from card)
     --------------------------------------------------------------- */
  contacts: [
    { name: { en: "Gopal Lal Gotharwal", hi: "गोपाल लाल गोठरवाल" }, role: { en: "Grooms' Father", hi: "प्रेषक / पिता" }, phone: "+91 87419 72874" },
    { name: { en: "Radheshyam Gotharwal", hi: "राधेश्याम गोठरवाल" }, role: { en: "Gotharwal Family", hi: "गोठरवाल परिवार" }, phone: "+91 91662 30996" },
    { name: { en: "Satish Gotharwal", hi: "सतीश गोठरवाल" }, role: { en: "Gotharwal Family", hi: "गोठरवाल परिवार" }, phone: "+91 96640 11916" },
    { name: { en: "Family Contact", hi: "परिवार संपर्क" }, role: { en: "Sanganer, Jaipur", hi: "सांगानेर, जयपुर" }, phone: "+91 70146 79461" }
  ],

  /* ---------------------------------------------------------------
     11. BACKGROUND MUSIC
     --------------------------------------------------------------- */
  music: {
    src: "assets/music/wedding-song.mp3",
    volume: 0.5
  },

  /* ---------------------------------------------------------------
     12. FOOTER
     --------------------------------------------------------------- */
  footer: {
    hashtag: {
      en: "#GotharwalFamily  ·  #NitinWedsPooja  ·  #TarunWedsPrachi",
      hi: "गोठरवाल परिवार का स्नेह भरा निमंत्रण  ·  #NitinWedsPooja  ·  #TarunWedsPrachi"
    },
    thankYou: {
      en: "Kripya padhar kar var-vadhu ko snehashish aashirwad pradan kar anugrahit karein. Your presence is our greatest blessing!",
      hi: "कृपया पधार कर वर-वधु को स्नेहाशीष आशीर्वाद प्रदान कर अनुगृहीत करें। आपकी उपस्थिति ही हमारा सबसे बड़ा उपहार है!"
    }
  }
};
