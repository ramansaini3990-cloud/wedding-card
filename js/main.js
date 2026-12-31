/* =====================================================================
   Two Brothers Wedding website — bilingual main script (EN + HI)
   Renders every section from WEDDING_CONFIG (js/config.js).
   You shouldn't need to edit this file to change content.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.WEDDING_CONFIG || (typeof WEDDING_CONFIG !== "undefined" ? WEDDING_CONFIG : null);
  if (!C) {
    document.body.classList.remove("is-loading");
    document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">Could not read js/config.js — please check it for a missing comma or quote.</p>';
    return;
  }

  /* ---------------- Helpers & i18n ---------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function setText(id, value) { var el = document.getElementById(id); if (el) el.textContent = value || ""; }

  function detectInitialLang() {
    try {
      var m = /[?&]lang=(en|hi)\b/i.exec(location.search);
      if (m) return m[1].toLowerCase();
      var saved = localStorage.getItem("wedding_lang");
      if (saved === "hi" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  var LANG = detectInitialLang();
  var storyFilterKey = "all";
  var eventFilterKey = "all";
  var countdownTimer = null;

  /** Resolves either a plain string or { en: "...", hi: "..." } in the active language. */
  function t(val) {
    if (val == null) return "";
    if (typeof val === "object" && !Array.isArray(val)) {
      return val[LANG] != null ? val[LANG] : (val.en != null ? val.en : (val.hi || ""));
    }
    return String(val);
  }

  var UI_TEXT = {
    en: {
      navStory: "Our Stories",
      navEvents: "Events",
      navVenues: "Venues",
      navGallery: "Gallery",
      navFamily: "Family",
      scroll: "Scroll",
      countdownEyebrow: "Counting down to forever",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      countdownDone: "Happily Married! Thank you for celebrating with us. ❤",
      storyEyebrow: "How it began",
      storyTitle: "Our Stories",
      allMoments: "All Moments",
      eventsEyebrow: "Join the festivities",
      eventsTitle: "Wedding Events",
      allEvents: "All Events",
      jointCelebration: "Joint Celebration",
      jointCelebrations: "Joint Celebrations",
      jointShort: "Joint",
      dressCode: "Dress code",
      getDirections: "Get Directions",
      saveEvent: "Save",
      venueEyebrow: "Where the magic happens",
      venueSingle: "The Venue",
      venuePlural: "The Venues",
      celebrationVenue: "Celebration Venue",
      openMaps: "Open in Google Maps",
      galleryEyebrow: "Moments to cherish",
      galleryTitle: "Gallery",
      familyTitle: "Our Families",
      welcomingBrides: "Welcoming Our Brides",
      brideOfPrefix: "Bride of ",
      calTitle: "Don't Miss It!",
      calAddAll: "Add All Events",
      calAddSinglePrefix: "Add ",
      calAddSingleSuffix: "'s Wedding",
      calAddShared: "Add Weddings to Calendar",
      shareBtn: "Share this invitation",
      footerSmall: "Made with love ❤",
      footerPromoPrefix: "For similar wedding website, card & video, contact:",
      toastCalendar: "Calendar file downloaded 📅",
      toastCopied: "Link copied! Paste it in WhatsApp 💌",
      toastMusicUnavailable: "🎵 Music isn't available right now",
      toastMusicTap: "Tap again to play music"
    },
    hi: {
      navStory: "हमारी कहानी",
      navEvents: "कार्यक्रम",
      navVenues: "विवाह स्थल",
      navGallery: "गैलरी",
      navFamily: "परिवार",
      scroll: "नीचे देखें",
      countdownEyebrow: "शुभ घड़ी की उलटी गिनती",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      countdownDone: "शुभ विवाह संपन्न! आप सभी के आशीर्वाद और स्नेह के लिए हार्दिक धन्यवाद। ❤",
      storyEyebrow: "शुभ शुरुआत",
      storyTitle: "हमारी कहानी",
      allMoments: "सभी पल",
      eventsEyebrow: "उत्सव में सपरिवार पधारें",
      eventsTitle: "वैवाहिक कार्यक्रम",
      allEvents: "सभी कार्यक्रम",
      jointCelebration: "संयुक्त कार्यक्रम",
      jointCelebrations: "संयुक्त कार्यक्रम",
      jointShort: "संयुक्त",
      dressCode: "परिधान",
      getDirections: "रास्ता देखें",
      saveEvent: "सेव करें",
      venueEyebrow: "मंगलम वेला व स्थान",
      venueSingle: "विवाह स्थल",
      venuePlural: "विवाह एवं प्रीतिभोज स्थल",
      celebrationVenue: "समारोह स्थल",
      openMaps: "Google Maps में देखें",
      galleryEyebrow: "यादगार पल",
      galleryTitle: "गैलरी",
      familyTitle: "हमारा परिवार",
      welcomingBrides: "वधु पक्ष का हार्दिक स्वागत",
      brideOfPrefix: "जीवनसंगिनी · ",
      calTitle: "तिथि याद रखें!",
      calAddAll: "सभी कार्यक्रम जोड़ें",
      calAddSinglePrefix: "",
      calAddSingleSuffix: " — कैलेंडर में जोड़ें",
      calAddShared: "विवाह तिथि कैलेंडर में जोड़ें",
      shareBtn: "निमंत्रण साझा करें",
      footerSmall: "सस्नेह निमंत्रण · गोठरवाल परिवार ❤",
      footerPromoPrefix: "ऐसे ही वेबसाइट, कार्ड और वीडियो बनवाने के लिए संपर्क करें:",
      toastCalendar: "कैलेंडर फ़ाइल डाउनलोड हो गई 📅",
      toastCopied: "लिंक कॉपी हो गया! WhatsApp पर शेयर करें 💌",
      toastMusicUnavailable: "🎵 संगीत अभी उपलब्ध नहीं है",
      toastMusicTap: "संगीत चलाने के लिए फिर से दबाएँ"
    }
  };

  function ui(key) {
    return (UI_TEXT[LANG] && UI_TEXT[LANG][key]) || UI_TEXT.en[key] || "";
  }

  var TZ = (C.wedding && C.wedding.timezone) || "+05:30";
  var MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    hi: ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितम्बर", "अक्टूबर", "नवम्बर", "दिसम्बर"]
  };
  var MONTHS_SHORT = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    hi: ["जन", "फर", "मार्च", "अप्रैल", "मई", "जून", "जुल", "अग", "सित", "अक्टू", "नव", "दिस"]
  };
  var DAYS = {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    hi: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"]
  };

  function getCouples() {
    if (Array.isArray(C.couples) && C.couples.length) return C.couples;
    if (C.couple) {
      return [{
        id: "couple1",
        groom: C.couple.groom,
        bride: C.couple.bride,
        nameOrder: C.couple.nameOrder,
        initials: C.couple.initials,
        wedding: C.wedding || {},
        story: C.story || {}
      }];
    }
    return [];
  }

  var COUPLES = getCouples();

  function coupleNames(couple) {
    var g = t(couple.groom && couple.groom.name);
    var b = t(couple.bride && couple.bride.name);
    return couple.nameOrder === "bride-first" ? [b, g] : [g, b];
  }
  function coupleDisplay(couple) {
    var n = coupleNames(couple);
    return n[0] + (LANG === "hi" ? " संग " : " & ") + n[1];
  }
  function coupleById(id) {
    for (var i = 0; i < COUPLES.length; i++) {
      if (COUPLES[i].id === id) return COUPLES[i];
    }
    return null;
  }
  function eventCoupleInfo(ev) {
    if (ev.couple && ev.couple !== "both") {
      var cp = coupleById(ev.couple);
      if (cp) return { key: cp.id, label: t(ev.coupleLabel) || coupleDisplay(cp), isBoth: false };
    }
    return { key: "both", label: t(ev.coupleLabel) || ui("jointCelebration"), isBoth: true };
  }

  /** Turns "2027-01-27" + "16:15" into a real Date in the configured timezone. */
  function toDate(dateStr, timeStr) {
    if (!dateStr) return null;
    var tm = (timeStr || "00:00").length === 5 ? timeStr + ":00" : timeStr;
    var d = new Date(dateStr + "T" + tm + TZ);
    return isNaN(d) ? null : d;
  }
  /** Parts of a "YYYY-MM-DD" string, independent of the visitor's timezone. */
  function dateParts(dateStr) {
    var p = String(dateStr).split("-").map(Number);
    var weekday = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
    return {
      y: p[0], m: p[1], d: p[2],
      monthName: (MONTHS[LANG] || MONTHS.en)[p[1] - 1] || "",
      monthShort: (MONTHS_SHORT[LANG] || MONTHS_SHORT.en)[p[1] - 1] || "",
      dayName: (DAYS[LANG] || DAYS.en)[weekday] || ""
    };
  }
  function formatLongDate(dateStr) {
    var p = dateParts(dateStr);
    return p.dayName + ", " + p.d + " " + p.monthName + " " + p.y;
  }
  function formatShortDate(dateStr) {
    var p = dateParts(dateStr);
    return p.d + " " + p.monthShort + " " + p.y;
  }
  function formatTime(timeStr) {
    if (!timeStr) return "";
    var h = parseInt(timeStr.split(":")[0], 10), m = timeStr.split(":")[1] || "00";
    if (LANG === "hi") {
      if (timeStr === "23:59") return "रात्रि तक";
      var period = h < 12 ? "प्रातः" : (h < 16 ? "दोपहर" : (h < 20 ? "सायं" : "रात्रि"));
      var h12 = h % 12 || 12;
      return period + " " + h12 + ":" + m + " बजे";
    }
    if (timeStr === "23:59") return "Late";
    var ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + m + " " + ampm;
  }
  function mapsLink(item) {
    if (item.mapLink) return item.mapLink;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((item.venue || item.name || "") + " " + (item.address || ""));
  }
  function shareUrl() { return (C.site && C.site.url) || location.href.split("#")[0]; }

  function sameDateTime(a, b) {
    return a && b && a.date === b.date && a.time === b.time;
  }
  function sameVenue(a, b) {
    return a && b && t(a.venue) === t(b.venue) && t(a.address) === t(b.address);
  }

  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2800);
  }

  /* ---------------- SVG ornaments (no image files needed) ---------------- */
  function mandalaSVG(color) {
    var stroke = color || "currentColor";
    var g = "";
    var i;
    for (i = 0; i < 16; i++) {
      g += '<path transform="rotate(' + (i * 22.5) + ' 100 100)" d="M100 42C91 31 92 19 100 11C108 19 109 31 100 42Z"/>';
      g += '<circle transform="rotate(' + (i * 22.5 + 11.25) + ' 100 100)" cx="100" cy="24" r="2" fill="' + stroke + '"/>';
    }
    for (i = 0; i < 12; i++) {
      g += '<path transform="rotate(' + (i * 30) + ' 100 100)" d="M100 78C89 67 90 54 100 44C110 54 111 67 100 78Z"/>';
      g += '<path transform="rotate(' + (i * 30 + 15) + ' 100 100)" d="M100 70C97 64 97 58 100 52C103 58 103 64 100 70Z"/>';
    }
    for (i = 0; i < 8; i++) {
      g += '<path transform="rotate(' + (i * 45) + ' 100 100)" d="M100 92C96 88 96 82 100 78C104 82 104 88 100 92Z"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none" stroke="' + stroke + '" stroke-width="1">' +
      '<circle cx="100" cy="100" r="97"/><circle cx="100" cy="100" r="92" stroke-dasharray="1.5 4"/>' +
      '<circle cx="100" cy="100" r="58"/><circle cx="100" cy="100" r="44" stroke-dasharray="1 3"/>' +
      '<circle cx="100" cy="100" r="22"/><circle cx="100" cy="100" r="6" fill="' + stroke + '"/>' + g + "</svg>";
  }
  var DIVIDER_SVG =
    '<svg viewBox="0 0 220 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">' +
    '<path d="M4 12H82"/><path d="M138 12H216"/>' +
    '<path d="M82 12c6-6 10-6 14 0-4 6-8 6-14 0z"/><path d="M138 12c-6-6-10-6-14 0 4 6 8 6 14 0z"/>' +
    '<path d="M110 2l9 10-9 10-9-10z"/><circle cx="110" cy="12" r="2.5" fill="currentColor"/>' +
    '<circle cx="4" cy="12" r="1.6" fill="currentColor"/><circle cx="216" cy="12" r="1.6" fill="currentColor"/></svg>';

  var DIAMOND_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0l2.5 5.5L16 8l-5.5 2.5L8 16l-2.5-5.5L0 8l5.5-2.5z"/></svg>';

  var EVENT_ICONS = {
    haldi: '<path d="M7 24h34c0 9-7.6 15-17 15S7 33 7 24z"/><path d="M12 24c2-4 6-6 12-6s10 2 12 6"/><circle cx="24" cy="21" r="3"/><path d="M24 6v4M14 9l2 3.5M34 9l-2 3.5M9 15l3.5 2M39 15l-3.5 2"/>',
    mehndi: '<path d="M17 42V27l-4.5-7.5a2.3 2.3 0 014-2.3L20 23V9a2.3 2.3 0 014.6 0v11V7a2.3 2.3 0 014.6 0v13V9.5a2.3 2.3 0 014.6 0V21v-7a2.3 2.3 0 014.6 0v15c0 8-5 13-12 13h-4c-3 0-5-1-5-1z"/><circle cx="27" cy="31" r="3.5"/><circle cx="27" cy="31" r="1" fill="currentColor"/><path d="M22 23.5h2M30 23.5h2M27 25.5v1.5"/>',
    sangeet: '<path d="M18 35V13l21-5v22"/><path d="M18 19l21-5"/><ellipse cx="13.5" cy="35" rx="4.5" ry="3.5"/><ellipse cx="34.5" cy="30" rx="4.5" ry="3.5"/><path d="M8 10l2 2M7 17h2.5"/>',
    wedding: '<path d="M7 31h34c-2 6-9 9-17 9S9 37 7 31z"/><path d="M24 27c-5-3.5-5-9 0-16 5 7 5 12.5 0 16z"/><path d="M24 23c-1.6-1.4-1.6-3.6 0-6 1.6 2.4 1.6 4.6 0 6z"/><path d="M11 22l2.5 2M37 22l-2.5 2M16 14l1.5 2.5M32 14l-1.5 2.5"/>',
    reception: '<path d="M10 8h10l-1 10a4 4 0 01-8 0z"/><path d="M15 22v13M10.5 35h9"/><path d="M28 8h10l-1 10a4 4 0 01-8 0z"/><path d="M33 22v13M28.5 35h9"/><path d="M11 13h8M29 13h8"/><path d="M24 4v3M21 5.5l1.2 1.5M27 5.5L25.8 7"/>'
  };
  function eventIcon(name) {
    var p = EVENT_ICONS[name] || EVENT_ICONS.wedding;
    return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }
  var META_ICONS = {
    date: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10z"/></svg>',
    time: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/></svg>',
    venue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>',
    dress: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 2l-1.5 3h-5L8 2 3 5l2 5 2-1v13h10V9l2 1 2-5-5-3z"/></svg>',
    directions: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.7 11.3l-9-9a1 1 0 00-1.4 0l-9 9a1 1 0 000 1.4l9 9a1 1 0 001.4 0l9-9a1 1 0 000-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 011-1h5V7.5l3.5 3.5-3.5 3.5z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm-8-8h2v3h3v2h-3v3h-2v-3H8v-2h3v-3z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.2 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.3.2 2.5.6 3.6a1 1 0 01-.3 1l-2.2 2.2z"/></svg>'
  };

  function guardImage(img) {
    img.addEventListener("error", function () { img.classList.add("img-failed"); }, { once: true });
  }

  /* ---------------- Static UI text & language switch ---------------- */
  function renderStaticUI() {
    document.documentElement.lang = LANG;
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = ui(key);
      if (val) el.textContent = val;
    });

    $$(".lang-switch__btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === LANG;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  /* ---------------- Render: ornaments (run once) ---------------- */
  function renderOrnaments() {
    $$("[data-mandala]").forEach(function (el) { el.innerHTML = mandalaSVG(); });
    $$("[data-divider]").forEach(function (el) { el.innerHTML = DIVIDER_SVG; });
    $("#loaderMandala").innerHTML = mandalaSVG();
    document.documentElement.style.setProperty("--mandala-bg",
      'url("data:image/svg+xml,' + encodeURIComponent(mandalaSVG("#e8cf8a")) + '")');
  }

  /* ---------------- Render: basics ---------------- */
  function renderBasics() {
    var defaultInitials = COUPLES.map(function (c) {
      var n = coupleNames(c);
      return c.initials || (n[0][0] + "&" + n[1][0]);
    }).join(" · ");
    var initials = t(C.site && C.site.initials) || defaultInitials;
    var brand = t(C.site && C.site.brand) || initials;
    var favText = t(C.site && C.site.faviconInitials) || "NP·TP";

    if (C.site && C.site.title) document.title = t(C.site.title);
    if (C.site && C.site.description) {
      var md = $('meta[name="description"]');
      if (md) md.setAttribute("content", t(C.site.description));
    }

    var fav = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#6e1423"/>' +
      '<circle cx="32" cy="32" r="27" fill="none" stroke="#c9a14a" stroke-width="1.5"/>' +
      '<text x="32" y="39" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="' + (favText.length > 3 ? 15 : 22) + '" fill="#e8cf8a">' + esc(favText) + "</text></svg>";
    $("#favicon").setAttribute("href", "data:image/svg+xml," + encodeURIComponent(fav));

    setText("loaderInitials", initials);
    setText("navBrand", brand);

    // Hero — equal dual-couple lockup
    setText("heroTagline", t(C.hero.tagline));
    var heroEl = $("#heroNames");
    var joinWord = LANG === "hi" ? "संग" : "&amp;";
    if (COUPLES.length > 1) {
      heroEl.classList.add("hero__names--dual");
      heroEl.innerHTML = COUPLES.map(function (c) {
        var n = coupleNames(c);
        var w = c.wedding || {};
        var metaParts = [];
        if (w.date) metaParts.push(formatShortDate(w.date));
        if (t(w.venue)) metaParts.push(t(w.venue));
        return '<span class="hero__couple">' +
          '<span class="hero__couple-names">' + esc(n[0]) + ' <span class="amp">' + joinWord + "</span> " + esc(n[1]) + "</span>" +
          (metaParts.length ? '<span class="hero__couple-meta">' + esc(metaParts.join(" · ")) + "</span>" : "") +
          "</span>";
      }).join('<span class="hero__couple-sep" aria-hidden="true">' + DIAMOND_SVG + "</span>");
    } else if (COUPLES.length === 1) {
      heroEl.classList.remove("hero__names--dual");
      var n1 = coupleNames(COUPLES[0]);
      heroEl.innerHTML = esc(n1[0]) + '<span class="amp">' + joinWord + "</span>" + esc(n1[1]);
    }

    setText("heroSubtitle", t(C.hero.subtitle));
    var wShared = C.wedding || {};
    var firstW = (COUPLES[0] && COUPLES[0].wedding) || {};
    var celebrationText = t(wShared.celebrationDates) || (firstW.date ? formatShortDate(firstW.date) : "");
    var cityText = t(wShared.city) || t(firstW.city) || "";
    setText("heroDate", celebrationText);
    setText("heroCity", cityText);

    // Footer
    $("#footerNames").innerHTML = COUPLES.map(function (c) {
      return "<span>" + esc(coupleDisplay(c)) + "</span>";
    }).join('<span class="footer__sep" aria-hidden="true">·</span>');
    setText("footerHashtag", t(C.footer.hashtag));
    setText("footerThanks", t(C.footer.thankYou));
    $("#footerContacts").innerHTML = (C.contacts || []).map(function (c) {
      var tel = String(c.phone || "").replace(/[^\d+]/g, "");
      var role = t(c.role);
      return '<li><a href="tel:' + esc(tel) + '"><span class="call-icon">' + META_ICONS.phone + "</span>" +
        "<span><strong>" + esc(t(c.name)) + "</strong><small>" + esc(role ? role + " · " : "") + esc(c.phone) + "</small></span></a></li>";
    }).join("");

    renderCalendarSummary();
  }

  function renderCalendarSummary() {
    var badgesEl = $("#calBadges"), summaryEl = $("#calText"), actionsEl = $("#calActions");
    if (!badgesEl || !summaryEl || !actionsEl) return;
    var c1 = COUPLES[0], c2 = COUPLES[1];
    var same = c1 && c2 && sameDateTime(c1.wedding, c2.wedding) && sameVenue(c1.wedding, c2.wedding);
    var list = same ? [c1] : COUPLES;

    badgesEl.innerHTML = list.map(function (c) {
      var w = c.wedding || {};
      if (!w.date) return "";
      var dp = dateParts(w.date);
      var label = same ? COUPLES.map(function (x) { return x.initials || coupleDisplay(x); }).join(" · ") : (c.initials || coupleDisplay(c));
      return '<div class="calendar__icon">' +
        '<span class="calendar__month">' + esc(dp.monthShort) + "</span>" +
        '<span class="calendar__day">' + esc(dp.d) + "</span>" +
        '<span class="calendar__couple">' + esc(label) + "</span>" +
        "</div>";
    }).join("");

    summaryEl.innerHTML = list.map(function (c) {
      var w = c.wedding || {};
      var prefix = same ? COUPLES.map(coupleDisplay).join(" · ") : coupleDisplay(c);
      var vName = t(w.venue);
      var line = prefix + ": " + formatLongDate(w.date) + " · " + formatTime(w.time) + (vName ? " · " + vName : "");
      return "<p>" + esc(line) + "</p>";
    }).join("");

    var btns = list.map(function (c, idx) {
      var label = same ? ui("calAddShared") : ui("calAddSinglePrefix") + coupleDisplay(c) + ui("calAddSingleSuffix");
      return '<button type="button" class="btn btn--gold" data-ics-couple="' + idx + '">' +
        META_ICONS.calendar + esc(label) + "</button>";
    });
    btns.push('<button type="button" class="btn btn--outline" id="calAll">' + esc(ui("calAddAll")) + "</button>");
    actionsEl.innerHTML = btns.join("");
  }

  /* ---------------- Hero background ---------------- */
  function loadHeroImage() {
    return new Promise(function (resolve) {
      var src = C.hero.backgroundImage;
      if (!src) return resolve();
      var img = new Image();
      img.onload = function () {
        $("#heroBg").style.backgroundImage = 'url("' + src.replace(/"/g, "%22") + '")';
        resolve();
      };
      img.onerror = function () { resolve(); };
      img.src = src;
    });
  }

  /* ---------------- Countdown ---------------- */
  function startCountdown() {
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    var container = $("#countdownCouples");
    if (!container || !COUPLES.length) return;
    var c1 = COUPLES[0], c2 = COUPLES[1];
    var singleMode = COUPLES.length === 1 || (c1 && c2 && sameDateTime(c1.wedding, c2.wedding));
    var items = singleMode
      ? [{ label: COUPLES.map(coupleDisplay).join("  ·  "), wedding: c1.wedding }]
      : COUPLES.map(function (c) { return { label: coupleDisplay(c), wedding: c.wedding || {} }; });

    container.classList.toggle("countdown__couples--single", singleMode);

    container.innerHTML = items.map(function (item, idx) {
      var w = item.wedding || {};
      var dateSub = w.date ? formatLongDate(w.date) + (w.time ? " · " + formatTime(w.time) : "") : "";
      return '<div class="countdown__block">' +
        '<h3 class="countdown__couple-name">' + esc(item.label) + "</h3>" +
        (dateSub ? '<p class="countdown__couple-date">' + esc(dateSub) + "</p>" : "") +
        '<div class="countdown__grid" id="cdGrid' + idx + '">' +
        '<div class="countdown__item"><span class="countdown__num" id="cdDays' + idx + '">0</span><span class="countdown__label">' + esc(ui("days")) + "</span></div>" +
        '<div class="countdown__item"><span class="countdown__num" id="cdHours' + idx + '">00</span><span class="countdown__label">' + esc(ui("hours")) + "</span></div>" +
        '<div class="countdown__item"><span class="countdown__num" id="cdMinutes' + idx + '">00</span><span class="countdown__label">' + esc(ui("minutes")) + "</span></div>" +
        '<div class="countdown__item"><span class="countdown__num" id="cdSeconds' + idx + '">00</span><span class="countdown__label">' + esc(ui("seconds")) + "</span></div>" +
        "</div>" +
        '<p class="countdown__done" id="cdDone' + idx + '" hidden>' + esc(ui("countdownDone")) + "</p>" +
        "</div>";
    }).join("");

    var targets = items.map(function (item, idx) {
      return {
        target: toDate(item.wedding.date, item.wedding.time),
        grid: $("#cdGrid" + idx),
        done: $("#cdDone" + idx),
        d: $("#cdDays" + idx),
        h: $("#cdHours" + idx),
        m: $("#cdMinutes" + idx),
        s: $("#cdSeconds" + idx)
      };
    });

    function pad(n) { return n < 10 ? "0" + n : String(n); }
    function tick() {
      var now = Date.now();
      var anyActive = false;
      targets.forEach(function (item) {
        if (!item.target) return;
        var diff = item.target.getTime() - now;
        if (diff <= 0) {
          item.grid.hidden = true;
          item.done.hidden = false;
          return;
        }
        anyActive = true;
        var s = Math.floor(diff / 1000);
        item.d.textContent = Math.floor(s / 86400);
        item.h.textContent = pad(Math.floor((s % 86400) / 3600));
        item.m.textContent = pad(Math.floor((s % 3600) / 60));
        item.s.textContent = pad(s % 60);
      });
      if (!anyActive && countdownTimer) clearInterval(countdownTimer);
    }
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  /* ---------------- Our Stories ---------------- */
  function applyStoryFilter(key) {
    storyFilterKey = key || "all";
    var introsEl = $("#storyIntros"), filterEl = $("#storyFilter"), timelineEl = $("#timeline");
    $$("[data-story-filter]", filterEl).forEach(function (b) {
      var active = b.getAttribute("data-story-filter") === storyFilterKey;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    $$("[data-story-intro]", introsEl).forEach(function (card) {
      card.hidden = storyFilterKey !== "all" && card.getAttribute("data-story-intro") !== storyFilterKey;
    });
    $$(".timeline__item", timelineEl).forEach(function (li) {
      var show = storyFilterKey === "all" || li.getAttribute("data-couple") === storyFilterKey;
      li.hidden = !show;
      if (show) li.classList.add("is-visible");
    });
  }

  function renderStory() {
    var introsEl = $("#storyIntros"), filterEl = $("#storyFilter"), timelineEl = $("#timeline");
    if (!timelineEl) return;

    introsEl.innerHTML = COUPLES.map(function (c) {
      var intro = t(c.story && c.story.intro);
      return '<div class="story-intro card" data-story-intro="' + esc(c.id) + '">' +
        '<h3 class="story-intro__couple">' + esc(coupleDisplay(c)) + "</h3>" +
        (intro ? '<p class="story-intro__text">' + esc(intro) + "</p>" : "") +
        "</div>";
    }).join("");

    var lists = COUPLES.map(function (c) {
      return ((c.story && c.story.timeline) || []).map(function (item) {
        return { coupleId: c.id, coupleLabel: coupleDisplay(c), item: item };
      });
    });
    var merged = [], maxLen = lists.reduce(function (m, l) { return Math.max(m, l.length); }, 0);
    for (var k = 0; k < maxLen; k++) {
      for (var cIdx = 0; cIdx < lists.length; cIdx++) {
        if (lists[cIdx][k]) merged.push(lists[cIdx][k]);
      }
    }

    timelineEl.innerHTML = merged.map(function (entry, i) {
      var item = entry.item;
      var title = t(item.title), dateText = t(item.date), bodyText = t(item.text);
      return '<li class="timeline__item reveal is-visible ' + (i % 2 ? "reveal--right" : "reveal--left") + '" data-couple="' + esc(entry.coupleId) + '">' +
        '<span class="timeline__dot"></span>' +
        '<article class="timeline__card card">' +
        (item.image ? '<div class="timeline__img"><img src="' + esc(item.image) + '" alt="' + esc(entry.coupleLabel + " — " + title) + '" loading="lazy" decoding="async"></div>' : "") +
        '<div class="timeline__body">' +
        '<div class="timeline__meta">' +
        '<span class="couple-badge">' + esc(entry.coupleLabel) + "</span>" +
        '<span class="timeline__date">' + esc(dateText) + "</span>" +
        "</div>" +
        '<h3 class="timeline__title">' + esc(title) + "</h3>" +
        '<p class="timeline__text">' + esc(bodyText) + "</p></div></article></li>";
    }).join("");
    $$("#timeline img").forEach(guardImage);

    if (COUPLES.length > 1) {
      var pills = [{ key: "all", label: ui("allMoments") }].concat(COUPLES.map(function (c) {
        return { key: c.id, label: coupleDisplay(c) };
      }));
      filterEl.hidden = false;
      filterEl.innerHTML = pills.map(function (p) {
        return '<button type="button" class="filter-pill" role="tab" data-story-filter="' + esc(p.key) + '">' + esc(p.label) + "</button>";
      }).join("");
      applyStoryFilter(storyFilterKey);
    } else {
      filterEl.hidden = true;
    }
  }

  /* ---------------- Events ---------------- */
  function applyEventFilter(key) {
    eventFilterKey = key || "all";
    var grid = $("#eventsGrid"), filterEl = $("#eventsFilter");
    $$("[data-event-filter]", filterEl).forEach(function (b) {
      var active = b.getAttribute("data-event-filter") === eventFilterKey;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    $$(".event", grid).forEach(function (card) {
      var cKey = card.getAttribute("data-couple");
      var show = eventFilterKey === "all" || cKey === eventFilterKey;
      card.hidden = !show;
      if (show) card.classList.add("is-visible");
    });
  }

  function renderEvents() {
    var grid = $("#eventsGrid"), filterEl = $("#eventsFilter");
    var events = C.events || [];

    grid.innerHTML = events.map(function (ev, i) {
      var time = formatTime(ev.start) + (ev.end ? " – " + formatTime(ev.end) : "");
      var info = eventCoupleInfo(ev);
      var evName = t(ev.name), evDesc = t(ev.description), evVenue = t(ev.venue), evAddr = t(ev.address), evDress = t(ev.dressCode);
      return '<article class="event card reveal is-visible" data-couple="' + esc(info.key) + '" style="transition-delay:' + (i % 3) * 0.08 + 's">' +
        '<span class="couple-badge event__badge' + (info.isBoth ? " couple-badge--both" : "") + '">' + esc(info.label) + "</span>" +
        '<div class="event__icon">' + eventIcon(ev.icon) + "</div>" +
        '<h3 class="event__name">' + esc(evName) + "</h3>" +
        (evDesc ? '<p class="event__desc">' + esc(evDesc) + "</p>" : "") +
        '<ul class="event__meta">' +
        "<li>" + META_ICONS.date + "<div><strong>" + esc(formatLongDate(ev.date)) + "</strong></div></li>" +
        "<li>" + META_ICONS.time + "<div><strong>" + esc(time) + "</strong></div></li>" +
        "<li>" + META_ICONS.venue + "<div><strong>" + esc(evVenue) + "</strong><span>" + esc(evAddr) + "</span></div></li>" +
        (evDress ? "<li>" + META_ICONS.dress + "<div><strong>" + esc(ui("dressCode")) + "</strong><span>" + esc(evDress) + "</span></div></li>" : "") +
        "</ul>" +
        '<div class="event__actions">' +
        '<a class="btn btn--gold btn--sm" href="' + esc(mapsLink({ mapLink: ev.mapLink, venue: evVenue, address: evAddr })) + '" target="_blank" rel="noopener">' + META_ICONS.directions + esc(ui("getDirections")) + "</a>" +
        '<button type="button" class="btn btn--outline btn--sm" data-ics-event="' + i + '" aria-label="' + esc(evName) + '">' + META_ICONS.calendar + esc(ui("saveEvent")) + "</button>" +
        "</div></article>";
    }).join("");

    var keys = {};
    events.forEach(function (ev) { keys[eventCoupleInfo(ev).key] = true; });
    if (COUPLES.length > 1 && Object.keys(keys).length > 1) {
      var pills = [{ key: "all", label: ui("allEvents") }]
        .concat(COUPLES.map(function (c) { return { key: c.id, label: coupleDisplay(c) }; }));
      if (keys.both) pills.push({ key: "both", label: ui("jointCelebrations") });
      filterEl.hidden = false;
      filterEl.innerHTML = pills.map(function (p) {
        return '<button type="button" class="filter-pill" role="tab" data-event-filter="' + esc(p.key) + '">' + esc(p.label) + "</button>";
      }).join("");
      applyEventFilter(eventFilterKey);
    } else {
      filterEl.hidden = true;
    }
  }

  /* ---------------- Venues ---------------- */
  function renderVenue() {
    var grid = $("#venuesGrid");
    if (!grid) return;

    var list = [];
    var seen = {};
    function pushVenue(badge, v) {
      if (!v) return;
      var name = t(v.venue) || t(v.name);
      var addr = t(v.address);
      var embed = v.mapEmbedUrl || "";
      if (!name && !embed) return;
      var key = (name + "|" + addr + "|" + embed).toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      list.push({ badge: badge, v: v });
    }

    var c1 = COUPLES[0], c2 = COUPLES[1];
    if (c1 && c2 && sameVenue(c1.wedding, c2.wedding) && (t(c1.wedding.venue) || c1.wedding.mapEmbedUrl)) {
      pushVenue(COUPLES.map(coupleDisplay).join(" · "), c1.wedding);
    } else {
      COUPLES.forEach(function (c) {
        var w = c.wedding || {};
        if (!t(w.venue) && !w.mapEmbedUrl) return;
        var badge = coupleDisplay(c) + (w.date ? " · " + formatShortDate(w.date) : "");
        pushVenue(badge, w);
      });
    }

    if (C.venue && (t(C.venue.name) || t(C.venue.venue) || C.venue.mapEmbedUrl)) {
      pushVenue(t(C.venue.badge) || ui("celebrationVenue"), C.venue);
    }

    setText("venueSectionTitle", list.length > 1 ? ui("venuePlural") : ui("venueSingle"));
    grid.innerHTML = list.map(function (item) {
      var v = item.v;
      var name = t(v.venue) || t(v.name);
      var addr = t(v.address);
      var note = t(v.note);
      var embed = v.mapEmbedUrl || ("https://www.google.com/maps?q=" + encodeURIComponent(name + " " + addr) + "&output=embed");
      return '<div class="venue reveal is-visible">' +
        '<div class="venue__info">' +
        (item.badge ? '<span class="venue__couple">' + esc(item.badge) + "</span>" : "") +
        '<h3 class="venue__name">' + esc(name) + "</h3>" +
        (addr ? '<p class="venue__address">' + esc(addr) + "</p>" : "") +
        (note ? '<p class="venue__note">' + esc(note) + "</p>" : "") +
        '<a class="btn btn--gold" href="' + esc(mapsLink({ mapLink: v.mapLink, venue: name, address: addr })) + '" target="_blank" rel="noopener">' +
        META_ICONS.venue + esc(ui("openMaps")) + "</a>" +
        "</div>" +
        '<div class="venue__map"><iframe src="' + esc(embed) + '" title="' + esc(name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>' +
        "</div>";
    }).join("");
  }

  /* ---------------- Gallery + Lightbox ---------------- */
  var gallery = C.gallery || [];
  var lbIndex = 0, lastFocus = null;

  function renderGallery() {
    var grid = $("#galleryGrid");
    grid.innerHTML = gallery.map(function (img, i) {
      var alt = t(img.alt) || ("photo " + (i + 1));
      return '<button type="button" class="gallery__item reveal is-visible" data-index="' + i + '" aria-label="' + esc(alt) + '">' +
        '<img src="' + esc(img.thumb || img.src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"></button>';
    }).join("");
    $$(".gallery__item img", grid).forEach(function (img) {
      guardImage(img);
      img.addEventListener("error", function () { img.closest(".gallery__item").hidden = true; }, { once: true });
    });
  }

  function showLightboxImage(i) {
    if (!gallery.length) return;
    lbIndex = (i + gallery.length) % gallery.length;
    var img = $("#lbImg"), item = gallery[lbIndex];
    var alt = t(item.alt);
    img.classList.add("is-switching");
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      img.src = item.src;
      img.alt = alt;
      img.classList.remove("is-switching");
    };
    pre.src = item.src;
    setText("lbCaption", (alt ? alt + "  ·  " : "") + (lbIndex + 1) + " / " + gallery.length);
    [lbIndex + 1, lbIndex - 1].forEach(function (n) {
      var g = gallery[(n + gallery.length) % gallery.length];
      if (g) { var p = new Image(); p.src = g.src; }
    });
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    $("#lightbox").hidden = false;
    document.body.classList.add("no-scroll");
    showLightboxImage(i);
    $("#lbClose").focus();
  }
  function closeLightbox() {
    $("#lightbox").hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  function initLightbox() {
    $("#galleryGrid").addEventListener("click", function (e) {
      var btn = e.target.closest(".gallery__item");
      if (btn) openLightbox(parseInt(btn.getAttribute("data-index"), 10));
    });
    var lb = $("#lightbox");
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", function () { showLightboxImage(lbIndex - 1); });
    $("#lbNext").addEventListener("click", function () { showLightboxImage(lbIndex + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox__figure")) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showLightboxImage(lbIndex + 1);
      else if (e.key === "ArrowLeft") showLightboxImage(lbIndex - 1);
    });
    var startX = 0, startY = 0;
    lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showLightboxImage(lbIndex + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLightbox();
    }, { passive: true });
  }

  /* ---------------- Family ---------------- */
  function renderFamily() {
    var f = C.family || {};
    setText("familyMessage", t(f.message));
    var gSide = f.groomSide || {};
    var ampWord = LANG === "hi" ? "एवं" : "&amp;";
    var groomNamesHtml = COUPLES.map(function (c) {
      var g = c.groom || {};
      return '<p class="family__person">' + esc(t(g.fullName) || t(g.name)) + "</p>";
    }).join('<span class="family__grooms-amp" aria-hidden="true">' + ampWord + "</span>");

    var gParents = t(gSide.parents);
    var hostHtml = '<div class="family__side family__side--host reveal is-visible">' +
      '<h3 class="family__title">' + esc(t(gSide.title) || "The Grooms' Family") + "</h3>" +
      '<div class="family__grooms">' + groomNamesHtml + "</div>" +
      (gParents ? '<p class="family__parents">' + esc(gParents) + "</p>" : "") +
      '<ul class="family__list family__list--host">' + (gSide.members || []).map(function (m) {
        return '<li><span class="family__relation">' + esc(t(m.relation)) + '</span><span class="family__names">' + esc(t(m.names)) + "</span></li>";
      }).join("") + "</ul></div>";

    var brideSides = Array.isArray(f.brideSides) && f.brideSides.length
      ? f.brideSides
      : (f.brideSide ? [{ coupleId: COUPLES[0] && COUPLES[0].id, title: f.brideSide.title, members: f.brideSide.members }] : []);

    var bridesHtml = brideSides.map(function (bs, idx) {
      var cp = coupleById(bs.coupleId) || COUPLES[idx] || {};
      var bride = cp.bride || {};
      var groom = cp.groom || {};
      var groomName = t(groom.name);
      var brideName = t(bride.fullName) || t(bride.name);
      var brideParents = t(bride.parents);
      var tagText = groomName ? (LANG === "hi" ? groomName + " संग " + t(bride.name) : ui("brideOfPrefix") + groomName) : "";
      return '<div class="family__side reveal is-visible">' +
        '<h3 class="family__title">' + esc(t(bs.title) || (t(bride.name) + "'s Family")) + "</h3>" +
        (tagText ? '<span class="family__couple-tag">' + esc(tagText) + "</span>" : "") +
        '<p class="family__person">' + esc(brideName) + "</p>" +
        (brideParents ? '<p class="family__parents">' + esc(brideParents) + "</p>" : "") +
        '<ul class="family__list">' + (bs.members || []).map(function (m) {
          return '<li><span class="family__relation">' + esc(t(m.relation)) + '</span><span class="family__names">' + esc(t(m.names)) + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("");

    $("#familyGrid").innerHTML = hostHtml +
      (bridesHtml ? '<div class="family__connector reveal is-visible" aria-hidden="true"><span>' + esc(ui("welcomingBrides")) + '</span></div><div class="family__brides">' + bridesHtml + "</div>" : "");
  }

  /* ---------------- Add to Calendar (.ics) ---------------- */
  function icsDate(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function icsText(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;"); }
  function icsFold(line) {
    var out = [];
    while (line.length > 74) { out.push(line.slice(0, 74)); line = " " + line.slice(74); }
    out.push(line);
    return out.join("\r\n");
  }
  function vevent(o, idx) {
    var start = toDate(o.date, o.start), end = toDate(o.date, o.end || o.start);
    if (!start) return "";
    if (!end || end <= start) end = new Date(start.getTime() + 3 * 3600 * 1000);
    var uidSlug = "twobrotherswedding";
    var lines = [
      "BEGIN:VEVENT",
      "UID:" + o.date.replace(/-/g, "") + "-" + idx + "-" + uidSlug + "@wedding",
      "DTSTAMP:" + icsDate(new Date()),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(end),
      "SUMMARY:" + icsText(o.title),
      "LOCATION:" + icsText(o.location),
      "DESCRIPTION:" + icsText(o.description),
      "URL:" + shareUrl(),
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(o.title), "END:VALARM",
      "END:VEVENT"
    ];
    return lines.map(icsFold).join("\r\n");
  }
  function downloadICS(events, filename) {
    var body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Website//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"]
      .join("\r\n") + "\r\n" + events.filter(Boolean).join("\r\n") + "\r\nEND:VCALENDAR\r\n";
    var blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast(ui("toastCalendar"));
  }
  function eventToIcs(ev, i) {
    var info = eventCoupleInfo(ev);
    var suffix = info.isBoth ? COUPLES.map(coupleDisplay).join(" · ") : info.label;
    var evName = t(ev.name), evVenue = t(ev.venue), evAddr = t(ev.address), evDesc = t(ev.description), evDress = t(ev.dressCode);
    return vevent({
      date: ev.date, start: ev.start, end: ev.end,
      title: evName + " — " + suffix,
      location: evVenue + (evAddr ? ", " + evAddr : ""),
      description: (evDesc || "") + (evDress ? "\n" + ui("dressCode") + ": " + evDress : "") + "\n" + mapsLink({ mapLink: ev.mapLink, venue: evVenue, address: evAddr })
    }, i);
  }
  function initCalendar() {
    var actions = $("#calActions");
    if (actions) {
      actions.addEventListener("click", function (e) {
        var cBtn = e.target.closest("[data-ics-couple]");
        if (cBtn) {
          var idx = parseInt(cBtn.getAttribute("data-ics-couple"), 10);
          var cp = COUPLES[idx];
          if (!cp || !cp.wedding) return;
          var w = cp.wedding;
          downloadICS([vevent({
            date: w.date, start: w.time, end: w.endTime,
            title: t(w.calendarTitle) || coupleDisplay(cp),
            location: t(w.calendarLocation) || (t(w.venue) + (t(w.address) ? ", " + t(w.address) : "")),
            description: (t(w.calendarDescription) || "") + "\n" + shareUrl()
          }, "main-" + idx)], "wedding-" + (idx + 1) + ".ics");
          return;
        }
        if (e.target.closest("#calAll")) {
          downloadICS((C.events || []).map(eventToIcs), "wedding-events.ics");
        }
      });
    }
    $("#eventsGrid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-ics-event]");
      if (!b) return;
      var i = parseInt(b.getAttribute("data-ics-event"), 10), ev = C.events[i];
      downloadICS([eventToIcs(ev, i)], "event-" + (i + 1) + ".ics");
    });
  }

  /* ---------------- Background music ---------------- */
  function initMusic() {
    var m = C.music || {};
    var btn = $("#musicBtn");
    if (!m.src) return;
    btn.hidden = false;
    var audio = null, unavailable = false, resumeOnReturn = false;

    function setPlaying(on) {
      btn.classList.toggle("is-playing", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Pause music" : "Play music");
    }
    function markUnavailable() {
      unavailable = true;
      setPlaying(false);
      btn.classList.add("is-unavailable");
      toast(ui("toastMusicUnavailable"));
    }

    btn.addEventListener("click", function () {
      if (unavailable) { toast(ui("toastMusicUnavailable")); return; }
      if (!audio) {
        audio = new Audio();
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = typeof m.volume === "number" ? m.volume : 0.5;
        audio.addEventListener("error", markUnavailable);
        audio.src = m.src;
      }
      if (audio.paused) {
        var p = audio.play();
        setPlaying(true);
        if (p && p.catch) p.catch(function (err) {
          if (err && err.name === "NotAllowedError") { setPlaying(false); toast(ui("toastMusicTap")); }
          else markUnavailable();
        });
      } else {
        audio.pause();
        setPlaying(false);
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (!audio) return;
      if (document.hidden && !audio.paused) { resumeOnReturn = true; audio.pause(); }
      else if (!document.hidden && resumeOnReturn) { resumeOnReturn = false; audio.play().catch(function () { setPlaying(false); }); }
    });
  }

  /* ---------------- Share ---------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  function share() {
    var data = { title: document.title, text: t(C.site && C.site.shareText) || document.title, url: shareUrl() };
    if (navigator.share) {
      navigator.share(data).catch(function (err) {
        if (err && err.name !== "AbortError") fallback();
      });
    } else fallback();
    function fallback() {
      copyText(data.url).then(function () { toast(ui("toastCopied")); })
        .catch(function () { toast(data.url); });
    }
  }

  /* ---------------- Navbar ---------------- */
  function initNav() {
    var nav = $("#nav"), toggle = $("#navToggle"), menu = $("#navMenu");
    function onScroll() { nav.classList.toggle("is-solid", window.scrollY > 40 || menu.classList.contains("is-open")); }
    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("no-scroll", open);
      onScroll();
    }
    toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var target = document.getElementById(a.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      var wasOpen = menu.classList.contains("is-open");
      if (wasOpen) setMenu(false);
      setTimeout(function () {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", "#" + target.id);
      }, wasOpen ? 80 : 0);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 900 && menu.classList.contains("is-open")) setMenu(false); });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      var links = $$("a", menu);
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------------- Filter & Language listeners (bound once) ---------------- */
  function initFilterListeners() {
    var sf = $("#storyFilter"), ef = $("#eventsFilter"), ls = $("#langSwitch");
    if (sf) {
      sf.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-story-filter]");
        if (btn) applyStoryFilter(btn.getAttribute("data-story-filter"));
      });
    }
    if (ef) {
      ef.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-event-filter]");
        if (btn) applyEventFilter(btn.getAttribute("data-event-filter"));
      });
    }
    if (ls) {
      ls.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-lang]");
        if (!btn) return;
        var next = btn.getAttribute("data-lang");
        if (next === LANG) return;
        LANG = next;
        try { localStorage.setItem("wedding_lang", LANG); } catch (err) {}
        renderAll(false);
      });
    }
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Loader ---------------- */
  function hideLoader(heroReady) {
    var minShow = new Promise(function (r) { setTimeout(r, 900); });
    var pageLoaded = new Promise(function (r) {
      if (document.readyState === "complete") r(); else window.addEventListener("load", r, { once: true });
    });
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var maxWait = new Promise(function (r) { setTimeout(r, 3500); });
    Promise.race([Promise.all([minShow, heroReady, fonts]).then(function () { return Promise.race([pageLoaded, new Promise(function (r) { setTimeout(r, 600); })]); }), maxWait])
      .then(function () {
        $("#loader").classList.add("is-hidden");
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
      });
  }

  /* ---------------- Boot & Render ---------------- */
  function safe(fn) { try { fn(); } catch (err) { if (window.console) console.warn("[wedding] " + fn.name + ":", err); } }

  function renderAll(isFirstBoot) {
    safe(renderStaticUI);
    safe(renderBasics);
    safe(startCountdown);
    safe(renderStory);
    safe(renderEvents);
    safe(renderVenue);
    safe(renderGallery);
    safe(renderFamily);
    if (!isFirstBoot) {
      $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  safe(renderOrnaments);
  renderAll(true);
  var heroReady = loadHeroImage();
  safe(initLightbox);
  safe(initCalendar);
  safe(initFilterListeners);
  safe(initMusic);
  safe(initNav);
  safe(initReveal);
  $("#shareBtn").addEventListener("click", share);
  $("#shareBtnFooter").addEventListener("click", share);
  hideLoader(heroReady);
})();
