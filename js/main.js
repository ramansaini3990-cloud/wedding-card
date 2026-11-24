/* =====================================================================
   Wedding website — main script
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

  /* ---------------- Helpers ---------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function setText(id, value) { var el = document.getElementById(id); if (el) el.textContent = value || ""; }

  var TZ = (C.wedding && C.wedding.timezone) || "+05:30";
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  /** Turns "2027-02-12" + "19:00" into a real Date in the configured timezone. */
  function toDate(dateStr, timeStr) {
    var t = (timeStr || "00:00").length === 5 ? timeStr + ":00" : timeStr;
    var d = new Date(dateStr + "T" + t + TZ);
    return isNaN(d) ? null : d;
  }
  /** Parts of a "YYYY-MM-DD" string, independent of the visitor's timezone. */
  function dateParts(dateStr) {
    var p = String(dateStr).split("-").map(Number);
    var weekday = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
    return { y: p[0], m: p[1], d: p[2], monthName: MONTHS[p[1] - 1] || "", dayName: DAYS[weekday] || "" };
  }
  function formatLongDate(dateStr) {
    var p = dateParts(dateStr);
    return p.dayName + ", " + p.d + " " + p.monthName + " " + p.y;
  }
  function formatTime(timeStr) {
    if (!timeStr) return "";
    var h = parseInt(timeStr.split(":")[0], 10), m = timeStr.split(":")[1] || "00";
    if (timeStr === "23:59") return "Late";
    var ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + m + " " + ampm;
  }
  function mapsLink(item) {
    if (item.mapLink) return item.mapLink;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((item.venue || item.name || "") + " " + (item.address || ""));
  }
  function coupleNames() {
    var g = C.couple.groom.name, b = C.couple.bride.name;
    return C.couple.nameOrder === "bride-first" ? [b, g] : [g, b];
  }
  function shareUrl() { return (C.site && C.site.url) || location.href.split("#")[0]; }

  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-visible"); }, 2800);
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

  /** Hide images that fail to load, so a broken link never shows a broken icon. */
  function guardImage(img) {
    img.addEventListener("error", function () { img.classList.add("img-failed"); }, { once: true });
  }

  /* ---------------- Render: static bits ---------------- */
  function renderBasics() {
    var names = coupleNames();
    var initials = C.couple.initials || (names[0][0] + " & " + names[1][0]);
    var letters = initials.replace(/[^A-Za-z\u0900-\u097F]/g, "").slice(0, 3);

    if (C.site && C.site.title) document.title = C.site.title;
    if (C.site && C.site.description) {
      var md = $('meta[name="description"]');
      if (md) md.setAttribute("content", C.site.description);
    }

    // Favicon generated from the initials
    var fav = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#6e1423"/>' +
      '<circle cx="32" cy="32" r="27" fill="none" stroke="#c9a14a" stroke-width="1.5"/>' +
      '<text x="32" y="41" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="' + (letters.length > 2 ? 18 : 24) + '" fill="#e8cf8a">' + esc(letters) + "</text></svg>";
    $("#favicon").setAttribute("href", "data:image/svg+xml," + encodeURIComponent(fav));

    // Ornaments
    $$("[data-mandala]").forEach(function (el) { el.innerHTML = mandalaSVG(); });
    $$("[data-divider]").forEach(function (el) { el.innerHTML = DIVIDER_SVG; });
    $("#loaderMandala").innerHTML = mandalaSVG();
    document.documentElement.style.setProperty("--mandala-bg",
      'url("data:image/svg+xml,' + encodeURIComponent(mandalaSVG("#e8cf8a")) + '")');

    setText("loaderInitials", initials);
    setText("navBrand", initials);

    // Hero
    var w = C.wedding, dp = dateParts(w.date);
    setText("heroTagline", C.hero.tagline);
    $("#heroNames").innerHTML = esc(names[0]) + '<span class="amp">&amp;</span>' + esc(names[1]);
    setText("heroSubtitle", C.hero.subtitle);
    setText("heroDate", dp.d + " " + dp.monthName + " " + dp.y);
    setText("heroCity", dp.dayName + (w.city ? "  ·  " + w.city : ""));

    // Footer
    setText("footerNames", names[0] + " & " + names[1]);
    setText("footerHashtag", C.footer.hashtag);
    setText("footerThanks", C.footer.thankYou);
    $("#footerContacts").innerHTML = (C.contacts || []).map(function (c) {
      var tel = String(c.phone || "").replace(/[^\d+]/g, "");
      return '<li><a href="tel:' + esc(tel) + '"><span class="call-icon">' + META_ICONS.phone + "</span>" +
        "<span><strong>" + esc(c.name) + "</strong><small>" + esc(c.role ? c.role + " · " : "") + esc(c.phone) + "</small></span></a></li>";
    }).join("");

    // Calendar card
    setText("calMonth", dp.monthName.slice(0, 3));
    setText("calDay", dp.d);
    setText("calText", formatLongDate(w.date) + " · " + formatTime(w.time) + (C.venue && C.venue.name ? " · " + C.venue.name : ""));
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
      img.onerror = function () { resolve(); }; // maroon gradient stays as fallback
      img.src = src;
    });
  }

  /* ---------------- Countdown ---------------- */
  function startCountdown() {
    var target = toDate(C.wedding.date, C.wedding.time);
    if (!target) return;
    var els = { d: $("#cdDays"), h: $("#cdHours"), m: $("#cdMinutes"), s: $("#cdSeconds") };
    var timer;
    function pad(n) { return n < 10 ? "0" + n : String(n); }
    function tick() {
      var diff = target.getTime() - Date.now();
      if (diff <= 0) {
        clearInterval(timer);
        $("#countdownGrid").hidden = true;
        $("#countdownDone").hidden = false;
        return;
      }
      var s = Math.floor(diff / 1000);
      els.d.textContent = Math.floor(s / 86400);
      els.h.textContent = pad(Math.floor((s % 86400) / 3600));
      els.m.textContent = pad(Math.floor((s % 3600) / 60));
      els.s.textContent = pad(s % 60);
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ---------------- Our Story ---------------- */
  function renderStory() {
    setText("storyIntro", C.story.intro);
    $("#timeline").innerHTML = (C.story.timeline || []).map(function (item, i) {
      return '<li class="timeline__item reveal ' + (i % 2 ? "reveal--right" : "reveal--left") + '">' +
        '<span class="timeline__dot"></span>' +
        '<article class="timeline__card card">' +
        (item.image ? '<div class="timeline__img"><img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" decoding="async"></div>' : "") +
        '<div class="timeline__body"><span class="timeline__date">' + esc(item.date) + "</span>" +
        '<h3 class="timeline__title">' + esc(item.title) + "</h3>" +
        '<p class="timeline__text">' + esc(item.text) + "</p></div></article></li>";
    }).join("");
    $$("#timeline img").forEach(guardImage);
  }

  /* ---------------- Events ---------------- */
  function renderEvents() {
    $("#eventsGrid").innerHTML = (C.events || []).map(function (ev, i) {
      var time = formatTime(ev.start) + (ev.end ? " – " + formatTime(ev.end) : "");
      return '<article class="event card reveal" style="transition-delay:' + (i % 3) * 0.1 + 's">' +
        '<div class="event__icon">' + eventIcon(ev.icon) + "</div>" +
        '<h3 class="event__name">' + esc(ev.name) + "</h3>" +
        (ev.description ? '<p class="event__desc">' + esc(ev.description) + "</p>" : "") +
        '<ul class="event__meta">' +
        "<li>" + META_ICONS.date + "<div><strong>" + esc(formatLongDate(ev.date)) + "</strong></div></li>" +
        "<li>" + META_ICONS.time + "<div><strong>" + esc(time) + "</strong></div></li>" +
        "<li>" + META_ICONS.venue + "<div><strong>" + esc(ev.venue) + "</strong><span>" + esc(ev.address) + "</span></div></li>" +
        (ev.dressCode ? "<li>" + META_ICONS.dress + "<div><strong>Dress code</strong><span>" + esc(ev.dressCode) + "</span></div></li>" : "") +
        "</ul>" +
        '<div class="event__actions">' +
        '<a class="btn btn--gold btn--sm" href="' + esc(mapsLink(ev)) + '" target="_blank" rel="noopener">' + META_ICONS.directions + "Get Directions</a>" +
        '<button type="button" class="btn btn--outline btn--sm" data-ics-event="' + i + '" aria-label="Add ' + esc(ev.name) + ' to calendar">' + META_ICONS.calendar + "Save</button>" +
        "</div></article>";
    }).join("");
  }

  /* ---------------- Venue ---------------- */
  function renderVenue() {
    var v = C.venue;
    setText("venueName", v.name);
    setText("venueAddress", v.address);
    setText("venueNote", v.note);
    $("#venueLink").href = mapsLink({ mapLink: v.mapLink, venue: v.name, address: v.address });
    var embed = v.mapEmbedUrl || ("https://www.google.com/maps?q=" + encodeURIComponent(v.name + " " + v.address) + "&output=embed");
    $("#venueMap").innerHTML = '<iframe src="' + esc(embed) + '" title="Map to ' + esc(v.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  }

  /* ---------------- Gallery + Lightbox ---------------- */
  var gallery = C.gallery || [];
  var lbIndex = 0, lastFocus = null;

  function renderGallery() {
    var grid = $("#galleryGrid");
    grid.innerHTML = gallery.map(function (img, i) {
      return '<button type="button" class="gallery__item reveal" data-index="' + i + '" aria-label="Open photo: ' + esc(img.alt || "photo " + (i + 1)) + '">' +
        '<img src="' + esc(img.thumb || img.src) + '" alt="' + esc(img.alt || "") + '" loading="lazy" decoding="async"></button>';
    }).join("");
    $$(".gallery__item img", grid).forEach(function (img) {
      guardImage(img);
      img.addEventListener("error", function () { img.closest(".gallery__item").hidden = true; }, { once: true });
    });
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest(".gallery__item");
      if (btn) openLightbox(parseInt(btn.getAttribute("data-index"), 10));
    });
  }

  function showLightboxImage(i) {
    if (!gallery.length) return;
    lbIndex = (i + gallery.length) % gallery.length;
    var img = $("#lbImg"), item = gallery[lbIndex];
    img.classList.add("is-switching");
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      img.src = item.src;
      img.alt = item.alt || "";
      img.classList.remove("is-switching");
    };
    pre.src = item.src;
    setText("lbCaption", (item.alt ? item.alt + "  ·  " : "") + (lbIndex + 1) + " / " + gallery.length);
    // Preload neighbours for snappy swiping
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
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLightbox(); // swipe down to close
    }, { passive: true });
  }

  /* ---------------- Family ---------------- */
  function renderFamily() {
    var f = C.family;
    setText("familyMessage", f.message);
    function side(s, person) {
      return '<div class="family__side reveal">' +
        '<h3 class="family__title">' + esc(s.title) + "</h3>" +
        '<p class="family__person">' + esc(person.fullName || person.name) + "</p>" +
        '<p class="family__parents">' + esc(person.parents) + "</p>" +
        '<ul class="family__list">' + (s.members || []).map(function (m) {
          return '<li><span class="family__relation">' + esc(m.relation) + '</span><span class="family__names">' + esc(m.names) + "</span></li>";
        }).join("") + "</ul></div>";
    }
    var groom = side(f.groomSide, C.couple.groom), bride = side(f.brideSide, C.couple.bride);
    var first = C.couple.nameOrder === "bride-first" ? bride : groom;
    var second = C.couple.nameOrder === "bride-first" ? groom : bride;
    $("#familyGrid").innerHTML = first + '<div class="family__amp reveal" aria-hidden="true">&amp;</div>' + second;
  }

  /* ---------------- RSVP (WhatsApp) ---------------- */
  function initRSVP() {
    var r = C.rsvp || {};
    setText("rsvpDeadline", r.deadline);

    var guests = $("#rsvpGuests"), max = r.maxGuests || 10, opts = "";
    for (var n = 1; n <= max; n++) opts += '<option value="' + n + '">' + n + (n === 1 ? " guest" : " guests") + "</option>";
    guests.innerHTML = opts;

    $("#rsvpEvents").innerHTML = (C.events || []).map(function (ev) {
      return '<label class="chip"><input type="checkbox" name="events" value="' + esc(ev.name) + '" checked><span>' + esc(ev.name) + "</span></label>";
    }).join("");

    var attending = $("#rsvpAttending");
    attending.addEventListener("change", function () {
      var yes = attending.value === "yes";
      $$("[data-attending-only]").forEach(function (el) { el.hidden = !yes; });
    });

    if (r.googleFormUrl) {
      var gf = $("#rsvpGoogleForm");
      gf.href = r.googleFormUrl;
      gf.hidden = false;
    }

    var nameField = $("#rsvpName");
    nameField.addEventListener("input", function () { nameField.closest(".field").classList.remove("has-error"); });

    $("#rsvpForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nameField.value.trim();
      if (!name) {
        nameField.closest(".field").classList.add("has-error");
        nameField.focus();
        return;
      }
      var yes = attending.value === "yes";
      var chosen = $$('#rsvpEvents input:checked').map(function (c) { return c.value; });
      var msg = $("#rsvpMessage").value.trim();
      var names = coupleNames();

      var lines = [
        "🙏 *RSVP — " + names[0] + " & " + names[1] + "'s Wedding*",
        "",
        "*Name:* " + name,
        "*Attending:* " + (yes ? "Yes, joyfully! 🎉" : "Sorry, can't make it")
      ];
      if (yes) {
        lines.push("*Guests:* " + guests.value);
        lines.push("*Events:* " + (chosen.length ? chosen.join(", ") : "Not sure yet"));
      }
      if (msg) lines.push("*Message:* " + msg);

      var number = String(r.whatsappNumber || "").replace(/\D/g, "");
      var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
      var win = window.open(url, "_blank");
      if (!win) location.href = url; // popup blocked → open in same tab
      toast("Opening WhatsApp…");
    });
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
    var lines = [
      "BEGIN:VEVENT",
      "UID:" + o.date.replace(/-/g, "") + "-" + idx + "-" + coupleNames().join("").toLowerCase().replace(/\W/g, "") + "@wedding",
      "DTSTAMP:" + icsDate(new Date()),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(end),
      "SUMMARY:" + icsText(o.title),
      "LOCATION:" + icsText(o.location),
      "DESCRIPTION:" + icsText(o.description),
      "URL:" + shareUrl(),
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(o.title + " is tomorrow!"), "END:VALARM",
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
    toast("Calendar file downloaded 📅");
  }
  function eventToIcs(ev, i) {
    var names = coupleNames();
    return vevent({
      date: ev.date, start: ev.start, end: ev.end,
      title: ev.name + " — " + names[0] + " & " + names[1],
      location: ev.venue + ", " + ev.address,
      description: (ev.description || "") + (ev.dressCode ? "\nDress code: " + ev.dressCode : "") + "\nDirections: " + mapsLink(ev)
    }, i);
  }
  function initCalendar() {
    var w = C.wedding;
    $("#calWedding").addEventListener("click", function () {
      downloadICS([vevent({
        date: w.date, start: w.time, end: w.endTime,
        title: w.calendarTitle, location: w.calendarLocation,
        description: (w.calendarDescription || "") + "\n" + shareUrl()
      }, "main")], "wedding.ics");
    });
    $("#calAll").addEventListener("click", function () {
      downloadICS((C.events || []).map(eventToIcs), "wedding-events.ics");
    });
    $("#eventsGrid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-ics-event]");
      if (!b) return;
      var i = parseInt(b.getAttribute("data-ics-event"), 10), ev = C.events[i];
      downloadICS([eventToIcs(ev, i)], ev.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".ics");
    });
  }

  /* ---------------- Background music ---------------- */
  function initMusic() {
    var m = C.music || {};
    var btn = $("#musicBtn");
    if (!m.src) return; // no music configured → keep the button hidden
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
      toast("🎵 Music isn't available right now");
    }

    btn.addEventListener("click", function () {
      if (unavailable) { toast("🎵 Music isn't available right now"); return; }
      if (!audio) {
        // Created only on first tap, so a missing file never slows down the page.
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
          if (err && err.name === "NotAllowedError") { setPlaying(false); toast("Tap again to play music"); }
          else markUnavailable();
        });
      } else {
        audio.pause();
        setPlaying(false);
      }
    });

    // Pause when the guest switches apps/tabs, resume when they return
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
    var data = { title: document.title, text: (C.site && C.site.shareText) || document.title, url: shareUrl() };
    if (navigator.share) {
      navigator.share(data).catch(function (err) {
        if (err && err.name !== "AbortError") fallback();
      });
    } else fallback();
    function fallback() {
      copyText(data.url).then(function () { toast("Link copied! Paste it in WhatsApp 💌"); })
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
    // Close the menu first, then scroll (scrolling is locked while the menu is open)
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var target = document.getElementById(a.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      var wasOpen = menu.classList.contains("is-open");
      if (wasOpen) setMenu(false);
      // A smooth scroll started in the same frame the scroll-lock is removed gets cancelled
      // by some browsers, so wait a moment after closing the menu.
      setTimeout(function () {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", "#" + target.id);
      }, wasOpen ? 80 : 0);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 900 && menu.classList.contains("is-open")) setMenu(false); });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Highlight the menu link of the section currently on screen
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

  /* ---------------- Boot ---------------- */
  function safe(fn) { try { fn(); } catch (err) { if (window.console) console.warn("[wedding] " + fn.name + ":", err); } }

  safe(renderBasics);
  var heroReady = loadHeroImage();
  safe(startCountdown);
  safe(renderStory);
  safe(renderEvents);
  safe(renderVenue);
  safe(renderGallery);
  safe(initLightbox);
  safe(renderFamily);
  safe(initRSVP);
  safe(initCalendar);
  safe(initMusic);
  safe(initNav);
  safe(initReveal);
  $("#shareBtn").addEventListener("click", share);
  $("#shareBtnFooter").addEventListener("click", share);
  hideLoader(heroReady);
})();
