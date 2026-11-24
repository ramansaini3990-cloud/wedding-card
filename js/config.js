/* =====================================================================
   WEDDING WEBSITE — SINGLE CONFIG FILE
   ---------------------------------------------------------------------
   Every piece of text, date, image, venue and phone number on the site
   comes from THIS file. To turn the demo into the real website, edit
   only the values below (keep the quotes, commas and brackets intact).

   Tips:
   • Text goes inside quotes:  name: "Rahul"
   • Every line inside { } or [ ] ends with a comma (except optionally the last).
   • Dates use the format "YYYY-MM-DD" (e.g. "2027-02-12").
   • Times use 24-hour format "HH:MM" (e.g. "19:30" for 7:30 PM).
   • Image paths can be web links (https://...) OR local files you
     put in the assets/images folder, e.g. "assets/images/hero.jpg".
   • To hide an optional item, set it to an empty string: ""
   ===================================================================== */

const WEDDING_CONFIG = {

  /* ---------------------------------------------------------------
     1. THE COUPLE
     --------------------------------------------------------------- */
  couple: {
    groom: {
      name: "Rahul",                       // Short name shown in big letters
      fullName: "Rahul Sharma",            // Used in the family section
      parents: "Son of Mr. Rajesh Sharma & Mrs. Sunita Sharma"
    },
    bride: {
      name: "Priya",
      fullName: "Priya Agarwal",
      parents: "Daughter of Mr. Anil Agarwal & Mrs. Meena Agarwal"
    },
    // Order of names in the headline: "groom-first" → "Rahul & Priya",
    // "bride-first" → "Priya & Rahul"
    nameOrder: "groom-first",
    // Initials shown on the loading screen and the browser tab icon
    initials: "R & P"
  },

  /* ---------------------------------------------------------------
     2. MAIN WEDDING DATE
     The countdown timer and the "Add to Calendar" button use this.
     --------------------------------------------------------------- */
  wedding: {
    date: "2027-02-12",           // Wedding day  (YYYY-MM-DD)
    time: "19:00",                // Ceremony start time (24h)
    endTime: "23:30",             // Approximate end time (24h)
    timezone: "+05:30",           // India Standard Time. Leave as is for India.
    city: "Jaipur, Rajasthan",    // Shown under the date in the hero
    calendarTitle: "Rahul & Priya's Wedding",   // Title of the calendar entry
    calendarLocation: "Rambagh Palace, Bhawani Singh Rd, Jaipur, Rajasthan 302005",
    calendarDescription: "We can't wait to celebrate with you! Details: see the wedding website."
  },

  /* ---------------------------------------------------------------
     3. WEBSITE / SHARING
     NOTE: WhatsApp link previews read the <meta> tags directly from
     index.html (they don't run JavaScript). After editing these, also
     update the few lines marked "SHARE PREVIEW" at the top of index.html.
     --------------------------------------------------------------- */
  site: {
    title: "Rahul & Priya — Wedding | 12 February 2027",
    description: "Join us in celebrating the wedding of Rahul & Priya in Jaipur, 10–13 February 2027.",
    shareText: "You're invited! 💌 Rahul & Priya are getting married in Jaipur on 12 Feb 2027.",
    // Leave "" to share whatever address the site is opened from
    url: ""
  },

  /* ---------------------------------------------------------------
     4. HERO (first screen)
     --------------------------------------------------------------- */
  hero: {
    tagline: "Save the Date",
    subtitle: "Together with their families, invite you to celebrate their wedding",
    // Background image (a dark overlay is added automatically)
    backgroundImage: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1800&q=75&auto=format&fit=crop"
  },

  /* ---------------------------------------------------------------
     5. OUR STORY (timeline)
     Add or remove items freely — each { ... } block is one moment.
     --------------------------------------------------------------- */
  story: {
    intro: "Two cities, one chance meeting, and a lifetime of chai-fuelled conversations later — here's how it all began.",
    timeline: [
      {
        title: "How We Met",
        date: "March 2021",
        text: "A mutual friend's Holi party in Delhi. Priya threw the first fistful of gulaal; Rahul never stood a chance.",
        image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900&q=70&auto=format&fit=crop"
      },
      {
        title: "The Proposal",
        date: "December 2025",
        text: "At sunset on the ramparts of Nahargarh Fort, overlooking the Pink City, Rahul went down on one knee. She said yes before he could finish!",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&q=70&auto=format&fit=crop"
      },
      {
        title: "The Engagement",
        date: "June 2026",
        text: "Surrounded by family, laughter and far too many sweets, we exchanged rings and made it official.",
        image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=70&auto=format&fit=crop"
      }
    ]
  },

  /* ---------------------------------------------------------------
     6. EVENTS
     Each { ... } block is one event card.
     • date: "YYYY-MM-DD", start/end: 24h "HH:MM"
     • mapLink: a Google Maps link to the venue. If left "", a link is
       built automatically from the address.
     • icon: one of "haldi", "mehndi", "sangeet", "wedding", "reception"
       (controls the little illustration on the card)
     --------------------------------------------------------------- */
  events: [
    {
      name: "Haldi",
      icon: "haldi",
      date: "2027-02-10",
      start: "10:00",
      end: "13:00",
      venue: "Samode Haveli",
      address: "Gangapole, Jaipur, Rajasthan 302002",
      dressCode: "Shades of yellow",
      description: "A morning of turmeric, marigolds and lots of laughter.",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Samode+Haveli+Jaipur"
    },
    {
      name: "Mehndi",
      icon: "mehndi",
      date: "2027-02-10",
      start: "17:00",
      end: "21:00",
      venue: "Samode Haveli — Courtyard",
      address: "Gangapole, Jaipur, Rajasthan 302002",
      dressCode: "Green & floral",
      description: "Henna, folk music and Rajasthani chaat under the stars.",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Samode+Haveli+Jaipur"
    },
    {
      name: "Sangeet",
      icon: "sangeet",
      date: "2027-02-11",
      start: "19:00",
      end: "23:59",
      venue: "Jai Mahal Palace",
      address: "Jacob Rd, Civil Lines, Jaipur, Rajasthan 302006",
      dressCode: "Indo-western glam",
      description: "Dance performances by both families — bring your best moves!",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Jai+Mahal+Palace+Jaipur"
    },
    {
      name: "Wedding (Pheras)",
      icon: "wedding",
      date: "2027-02-12",
      start: "19:00",
      end: "23:30",
      venue: "Rambagh Palace",
      address: "Bhawani Singh Rd, Rambagh, Jaipur, Rajasthan 302005",
      dressCode: "Traditional Indian — reds, pinks & golds",
      description: "Baraat at 7 PM, followed by the varmala and the sacred pheras.",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur"
    },
    {
      name: "Reception",
      icon: "reception",
      date: "2027-02-13",
      start: "19:30",
      end: "23:30",
      venue: "ITC Rajputana",
      address: "Palace Rd, Gopalbari, Jaipur, Rajasthan 302006",
      dressCode: "Formal / Black tie",
      description: "An evening of dinner, music and blessings for the newlyweds.",
      mapLink: "https://www.google.com/maps/search/?api=1&query=ITC+Rajputana+Jaipur"
    }
  ],

  /* ---------------------------------------------------------------
     7. MAIN VENUE (embedded map)
     mapEmbedUrl: easiest format is
       "https://www.google.com/maps?q=YOUR+VENUE+NAME+CITY&output=embed"
     (no API key needed). Or paste the "src" from Google Maps →
     Share → Embed a map.
     --------------------------------------------------------------- */
  venue: {
    name: "Rambagh Palace",
    address: "Bhawani Singh Rd, Rambagh, Jaipur, Rajasthan 302005",
    note: "Valet parking is available. Guests staying at other hotels — shuttles leave every 30 minutes from 6 PM.",
    mapEmbedUrl: "https://www.google.com/maps?q=Rambagh+Palace+Jaipur&output=embed",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur"
  },

  /* ---------------------------------------------------------------
     8. GALLERY
     src = full-size image (opens in the lightbox)
     thumb = smaller version for the grid (optional; src is used if "")
     alt = short description (for accessibility)
     --------------------------------------------------------------- */
  gallery: [
    { src: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?w=600&q=65&auto=format", alt: "Bride in red lehenga" },
    { src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=65&auto=format", alt: "Hawa Mahal, Jaipur" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=65&auto=format", alt: "Holding hands" },
    { src: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?w=600&q=65&auto=format", alt: "Mandap decorations" },
    { src: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?w=600&q=65&auto=format", alt: "Bridal jewellery" },
    { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=65&auto=format", alt: "Wedding rings" },
    { src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=65&auto=format", alt: "Amer Fort, Jaipur" },
    { src: "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=600&q=65&auto=format", alt: "Couple at sunset" },
    { src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&q=65&auto=format", alt: "Floral aisle decor" },
    { src: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=65&auto=format", alt: "Wedding feast" },
    { src: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&q=65&auto=format", alt: "Floral arch" },
    { src: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=1600&q=75&auto=format", thumb: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=600&q=65&auto=format", alt: "Bridal bouquet" }
  ],

  /* ---------------------------------------------------------------
     9. FAMILY
     Each side has a title and a list of { relation, names } rows.
     Add or remove rows as you like.
     --------------------------------------------------------------- */
  family: {
    message: "With the blessings of our elders and the love of our families",
    groomSide: {
      title: "The Groom's Family",
      members: [
        { relation: "Grandparents", names: "Late Shri Ram Prasad Sharma & Smt. Kamla Devi Sharma" },
        { relation: "Parents", names: "Mr. Rajesh Sharma & Mrs. Sunita Sharma" },
        { relation: "Brother & Bhabhi", names: "Rohit & Neha Sharma" },
        { relation: "Sister", names: "Ananya Sharma" }
      ]
    },
    brideSide: {
      title: "The Bride's Family",
      members: [
        { relation: "Grandparents", names: "Shri Gopal Das Agarwal & Smt. Savitri Agarwal" },
        { relation: "Parents", names: "Mr. Anil Agarwal & Mrs. Meena Agarwal" },
        { relation: "Sister & Jiju", names: "Pooja & Vikram Gupta" },
        { relation: "Brother", names: "Aarav Agarwal" }
      ]
    }
  },

  /* ---------------------------------------------------------------
     10. RSVP
     whatsappNumber: country code + number, digits only, no "+" or spaces
       e.g. India +91 98765 43210  →  "919876543210"
     googleFormUrl: optional. Paste a Google Form link to show an extra
       "RSVP via Google Form" button, or leave "" to hide it.
     --------------------------------------------------------------- */
  rsvp: {
    whatsappNumber: "919876543210",
    deadline: "Kindly respond by 15 January 2027",
    googleFormUrl: "",
    maxGuests: 10                 // Highest number in the "guests" dropdown
  },

  /* ---------------------------------------------------------------
     11. CONTACTS (footer, tap-to-call)
     phone: include the country code, e.g. "+91 98765 43210"
     --------------------------------------------------------------- */
  contacts: [
    { name: "Rohit Sharma", role: "Groom's brother", phone: "+91 98765 43210" },
    { name: "Vikram Gupta", role: "Bride's family", phone: "+91 91234 56789" }
  ],

  /* ---------------------------------------------------------------
     12. BACKGROUND MUSIC
     Put an .mp3 in assets/music/ and write its path here.
     Leave "" to hide the music button. If the file is missing,
     the button simply shows a small "music unavailable" note.
     --------------------------------------------------------------- */
  music: {
    src: "assets/music/wedding-song.mp3",
    volume: 0.5                   // 0 (silent) to 1 (full volume)
  },

  /* ---------------------------------------------------------------
     13. FOOTER
     --------------------------------------------------------------- */
  footer: {
    hashtag: "#RahulWedsPriya",
    thankYou: "Thank you for being a part of our journey. Your presence is the greatest gift!"
  }
};
