/* FC 1931 Eddersheim – Startseiten-Entwurf
   Baut die Abschnitte aus window.FCE (content.js) und steuert Menü, Karussell und Reiter.
   Inhalte bitte nur in content.js ändern. */
(function () {
  "use strict";
  var C = window.FCE;
  var IMG = "assets/img/";
  var bewegungAus = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helfer ---------- */
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (z) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z];
    });
  }
  function $(id) { return document.getElementById(id); }
  function extern(url) { return /^https?:/.test(url); }
  function linkAttr(url) {
    return 'href="' + esc(url) + '"' + (extern(url) ? ' rel="noopener"' : "");
  }
  function badge(dunkel) { return '<span class="badge' + (dunkel ? " badge--dunkel" : "") + '">Beispiel</span>'; }
  function logoBild(pfad, alt, klasse) {
    return '<img' + (klasse ? ' class="' + klasse + '"' : "") + ' src="' + IMG + pfad + '-400.webp" srcset="' +
      IMG + pfad + "-400.webp 1x, " + IMG + pfad + '-800.webp 2x" alt="' + esc(alt) + '" loading="lazy" decoding="async">';
  }
  function gegnerWappen(wappen, kuerzel, klasse) {
    if (wappen) {
      return '<img class="' + klasse + '" src="' + IMG + "gegner/" + wappen + '-128.webp" srcset="' + IMG + "gegner/" + wappen + "-128.webp 1x, " +
        IMG + "gegner/" + wappen + '-256.webp 2x" alt="" width="128" height="128" loading="lazy" decoding="async">';
    }
    return '<span class="' + klasse + ' kuerzel-rund" aria-hidden="true">' + esc(kuerzel) + "</span>";
  }
  function feld(pfad) {
    return pfad.split(".").reduce(function (o, k) { return o && o[k]; }, C);
  }

  /* ---------- Einfache Textfelder ---------- */
  document.querySelectorAll("[data-feld]").forEach(function (el) { el.textContent = feld(el.getAttribute("data-feld")); });

  /* ---------- Navigation ---------- */
  var navHtml = C.navigation.map(function (n) {
    return '<li><a ' + linkAttr(n.ziel) + ">" + esc(n.text) + "</a></li>";
  }).join("");
  $("hauptnav-liste").innerHTML = navHtml;
  $("menue-liste").innerHTML = navHtml;

  /* ---------- Meta-Leiste: Social-Media-Kanäle ---------- */
  var SYMBOLE = {
    Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0012 2z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 5.5a1 1 0 110 2 1 1 0 010-2z"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2h3a5 5 0 004 4v3a8 8 0 01-4-1.2V15a7 7 0 11-7-7v3.2A3.8 3.8 0 1014 15V2z"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.7 2.7 0 00-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 00-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 001.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 001.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1L10 15.1z"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4v12H3V9zm2-6.5a2.3 2.3 0 110 4.6 2.3 2.3 0 010-4.6zM9.5 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9z"/></svg>'
  };
  var kanaeleHtml = C.social.kanaele.map(function (k) {
    var symbol = SYMBOLE[k.name] || "";
    if (k.url) return '<li><a ' + linkAttr(k.url) + ">" + symbol + "<span>" + esc(k.name) + "</span></a></li>";
    return '<li><a href="#social" class="ist-platzhalter">' + symbol + "<span>" + esc(k.name) + '</span><span class="sr-only"> (Adresse folgt)</span><span class="meta-badge" aria-hidden="true">folgt</span></a></li>';
  }).join("");
  $("metaleiste").innerHTML = kanaeleHtml;
  $("menue-social").innerHTML = kanaeleHtml;

  /* ---------- Einstieg: Variante Karussell oder Imagefilm ---------- */
  var HE = C.hero;
  var param = (location.search.match(/[?&]hero=(video|karussell)/) || [])[1];
  var variante = param || HE.variante;

  if (variante === "video") {
    document.body.classList.add("hero-ist-video");
    var hinweis = document.querySelector(".entwurf-hinweis");
    var hinweisHoehe = function () { document.documentElement.style.setProperty("--hinweis-hoehe", (hinweis ? hinweis.offsetHeight : 0) + "px"); };
    hinweisHoehe(); window.addEventListener("resize", hinweisHoehe);
    var V = HE.video;
    var hero = document.createElement("section");
    hero.className = "hero-video";
    hero.id = "start";
    hero.setAttribute("aria-labelledby", "hero-titel");
    hero.innerHTML =
      '<video class="hero-video__film" id="hero-film" muted loop playsinline preload="auto" poster="' + V.poster +
        (window.matchMedia("(max-width: 899px)").matches ? "-960" : "-2356") + '.webp" aria-hidden="true">' +
        '<source src="' + V.mobil + '" type="video/webm" media="(max-width: 899px)">' +
        '<source src="' + V.desktop + '" type="video/mp4">' +
      "</video>" +
      '<div class="hero-video__abdunklung" aria-hidden="true"></div>' +
      '<div class="hero-video__inhalt">' +
        '<div class="hero-video__text">' +
          '<p class="hero-video__marke">' + esc(HE.marke) + "</p>" +
          '<h2 class="hero-video__titel" id="hero-titel">' + HE.titel.map(function (z, i) {
            return '<span class="hero-video__zeile' + (i === HE.titel.length - 1 ? " hero-video__zeile--gruen" : "") + '">' + esc(z) + "</span>";
          }).join("") + "</h2>" +
          '<p class="hero-video__einleitung">' + esc(HE.text) + "</p>" +
        "</div>" +
        '<img class="hero-video__wappen" src="' + IMG + 'wappen-weiss.svg" alt="" width="806" height="1000">' +
      "</div>" +
      '<button class="hero-video__pause" type="button" id="hero-pause" aria-pressed="false">' +
        '<svg class="symbol-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>' +
        '<svg class="symbol-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>' +
        '<span class="sr-only">Imagefilm anhalten</span></button>';
    var main = $("inhalt");
    main.insertBefore(hero, $("news"));

    /* Film startet nur ohne „Bewegung reduzieren“, lässt sich jederzeit anhalten */
    var film = $("hero-film"), knopfPause = $("hero-pause");
    function setzeStatus(laeuft) {
      knopfPause.setAttribute("aria-pressed", laeuft ? "false" : "true");
      knopfPause.classList.toggle("ist-pausiert", !laeuft);
      knopfPause.querySelector(".sr-only").textContent = laeuft ? "Imagefilm anhalten" : "Imagefilm abspielen";
    }
    knopfPause.addEventListener("click", function () {
      if (film.paused) { film.play(); setzeStatus(true); } else { film.pause(); setzeStatus(false); }
    });
    if (bewegungAus) { setzeStatus(false); }
    else {
      var versuch = film.play();
      if (versuch && versuch.catch) versuch.catch(function () { setzeStatus(false); });
      setzeStatus(true);
    }
  }

  /* ---------- News-Karussell ---------- */
  $("karussell-spur").innerHTML = C.news.map(function (n, i) {
    var b = n.bild;
    var marke = n.platzhalter
      ? '<span class="badge badge--platzhalter folie__badge">' + esc(n.platzhalter) + "</span>"
      : (n.beispiel ? '<span class="folie__badge">' + badge() + "</span>" : "");
    var art = n.kategorie === "Verein" ? "Artikel" : n.kategorie;
    return '<article class="folie karte" role="group" aria-roledescription="Meldung" aria-label="' + (i + 1) + " von " + C.news.length + '" data-index="' + i + '">' +
      '<div class="folie__bild">' +
        '<img src="' + IMG + b + '-800.webp" srcset="' + IMG + b + "-400.webp 400w, " + IMG + b + "-800.webp 800w, " + IMG + b + '-1600.webp 1600w" ' +
        'sizes="(min-width: 1100px) 62vw, 92vw" width="800" height="533" alt="' + esc(n.bildAlt) + '" decoding="async"' +
        (n.bildPosition ? ' style="object-position:' + esc(n.bildPosition) + '"' : "") + ">" +
        marke +
      "</div>" +
      '<div class="folie__text">' +
        '<h3 class="folie__titel">' + esc(n.titel) + "</h3>" +
        '<p class="folie__meta"><span>' + (n.meta ? esc(n.meta) : esc(art) + " vom " + esc(n.datum)) + "</span><span>" + esc(n.mannschaft || "Verein") + "</span></p>" +
        '<p class="folie__teaser">' + esc(n.teaser) + "</p>" +
        '<a class="knopf knopf--weiss" href="' + esc(n.ziel || "#news") + '" aria-label="' + esc(n.button + ": " + n.titel) + '">' + esc(n.button) + "</a>" +
      "</div></article>";
  }).join("");

  $("karussell-punkte").innerHTML = C.news.map(function (n, i) {
    return '<button class="karussell__punkt" type="button" data-index="' + i + '" aria-label="Meldung ' + (i + 1) + ": " + esc(n.titel) + '"></button>';
  }).join("");

  /* Karussell: feste Positionen per transform statt Scrollen.
     Aktive Folie mittig, Nachbarn schauen nur am Bildschirmrand hervor. */
  var spur = $("karussell-spur");
  var karten = Array.prototype.slice.call(spur.querySelectorAll(".karte"));
  var punkte = Array.prototype.slice.call(document.querySelectorAll(".karussell__punkt"));
  var aktiv = 0; /* immer mit der ersten Meldung starten */

  function masse() {
    var cs = getComputedStyle(spur);
    return {
      breite: spur.clientWidth,
      folie: karten[0].offsetWidth,
      rand: parseFloat(cs.columnGap) || 16
    };
  }
  function anordnen() {
    var m = masse();
    karten.forEach(function (k, j) {
      var d = j - aktiv, x;
      if (d === 0) x = (m.breite - m.folie) / 2;
      else if (d === -1) x = m.rand - m.folie;
      else if (d === 1) x = m.breite - m.rand;
      else if (d < 0) x = -m.folie * 1.6;
      else x = m.breite + m.folie * 0.6;
      k.style.setProperty("--x", Math.round(x) + "px");
      k.classList.toggle("ist-aktiv", d === 0);
      k.classList.toggle("ist-links", d < 0);
      k.classList.toggle("ist-rechts", d > 0);
      k.classList.toggle("ist-weit", Math.abs(d) > 1);
      /* Nur die aktive Folie ist per Tastatur und Screenreader erreichbar */
      if (d === 0) k.removeAttribute("aria-hidden"); else k.setAttribute("aria-hidden", "true");
      k.querySelectorAll("a, button").forEach(function (el) { if (d === 0) el.removeAttribute("tabindex"); else el.setAttribute("tabindex", "-1"); });
    });
    punkte.forEach(function (p, j) { p.setAttribute("aria-current", j === aktiv ? "true" : "false"); });
    $("karussell-zurueck").disabled = aktiv === 0;
    $("karussell-weiter").disabled = aktiv === karten.length - 1;
  }
  function zeige(i, ansagen) {
    i = Math.max(0, Math.min(karten.length - 1, i));
    if (i === aktiv) return;
    aktiv = i;
    anordnen();
    if (ansagen) $("karussell-status").textContent = "Meldung " + (i + 1) + " von " + karten.length + ": " + C.news[i].titel;
  }
  $("karussell-zurueck").addEventListener("click", function () { zeige(aktiv - 1, true); });
  $("karussell-weiter").addEventListener("click", function () { zeige(aktiv + 1, true); });
  punkte.forEach(function (p) { p.addEventListener("click", function () { zeige(+p.dataset.index, true); }); });
  $("karussell").addEventListener("keydown", function (e) {
    if (e.target.closest(".reiter")) return;
    if (e.key === "ArrowRight") { zeige(aktiv + 1, true); e.preventDefault(); }
    if (e.key === "ArrowLeft") { zeige(aktiv - 1, true); e.preventDefault(); }
  });
  /* Klick auf eine Vorschau am Rand holt diese Meldung in die Mitte */
  karten.forEach(function (k, j) {
    k.addEventListener("click", function (e) {
      if (j !== aktiv) { e.preventDefault(); zeige(j, true); }
    });
  });
  /* Wischen auf dem Handy */
  var startX = null, startY = 0;
  spur.addEventListener("pointerdown", function (e) { startX = e.clientX; startY = e.clientY; });
  spur.addEventListener("pointerup", function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) zeige(aktiv + (dx < 0 ? 1 : -1), true);
  });
  spur.addEventListener("pointercancel", function () { startX = null; });

  /* Feste Höhe: jede Meldung einmal unsichtbar als aktive Folie messen und die größte Höhe festhalten.
     So ändert sich die Höhe des Abschnitts beim Blättern nicht. */
  function hoeheFixieren() {
    var gemerkt = aktiv, max = 0;
    spur.classList.add("ohne-uebergang");
    spur.style.minHeight = "";
    karten.forEach(function (k, j) { aktiv = j; anordnen(); max = Math.max(max, spur.offsetHeight); });
    aktiv = gemerkt; anordnen();
    spur.style.minHeight = max + "px";
    requestAnimationFrame(function () { requestAnimationFrame(function () { spur.classList.remove("ohne-uebergang"); }); });
  }
  anordnen();
  hoeheFixieren();
  var breiteAlt = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === breiteAlt) return;
    breiteAlt = window.innerWidth;
    hoeheFixieren();
  });
  window.addEventListener("load", hoeheFixieren);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(hoeheFixieren);

  /* ---------- Nächstes Heimspiel ---------- */
  var reiter = C.spieltag.reiter;
  $("reiter").innerHTML = reiter.map(function (r, i) {
    return '<button class="reiter__knopf" type="button" role="tab" id="reiter-' + r.id + '" aria-controls="paneel-' + r.id +
      '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(r.name) + "</button>";
  }).join("");

  function vereinsWappen() {
    return '<img src="' + IMG + 'wappen-weiss.svg" alt="" width="806" height="1000">';
  }
  function paneelSpiel(r) {
    var s = r.spiel, v = C.verein;
    return '<div class="tafel">' +
      '<div class="tafel__links">' +
        '<p class="tafel__liga">' + esc(s.liga) + ", " + esc(s.spieltag) + "</p>" +
        '<p class="tafel__zeit" aria-label="' + esc(s.wochentag + ", " + s.datumLang + ", " + s.uhrzeit + " Uhr, unter Flutlicht") + '">' +
          '<span class="tafel__datum" aria-hidden="true">' + esc(s.wochentagKurz) + " " + esc(s.datum) + "</span>" +
          '<span class="tafel__uhr" aria-hidden="true">' + esc(s.uhrzeit) + " Uhr</span></p>" +
        '<p class="tafel__hinweis">' + esc(s.hinweis) + "</p>" +
        '<div class="knopf-reihe">' +
          '<a class="knopf knopf--hell" href="#news" data-zeige-news="1">Vorbericht lesen</a>' +
          '<button class="knopf knopf--rand-hell" type="button" id="kalender">In den Kalender</button>' +
        "</div>" +
      "</div>" +
      '<div class="spielkarte">' +
        '<div class="begegnung">' +
          '<div class="begegnung__team"><span class="begegnung__wappen">' + vereinsWappen() + '</span><span class="begegnung__name">' + esc(s.heim) + "</span></div>" +
          '<span class="begegnung__gegen">gegen</span>' +
          '<div class="begegnung__team"><span class="begegnung__wappen">' + gegnerWappen(s.gastWappen, s.gastKuerzel, "begegnung__gegner-bild") + '</span><span class="begegnung__name">' + esc(s.gast) + "</span></div>" +
        "</div>" +
        '<p class="spielkarte__ort">' + esc(v.sportplatz) + ", " + esc(v.strasse) + ' <a ' + linkAttr(v.anfahrtUrl) + ">Anfahrt und Parken</a></p>" +
        '<a class="praesentiert" ' + linkAttr(s.sponsor.url) + ">" +
          '<span class="praesentiert__logo">' + logoBild("sponsoren/" + s.sponsor.logo, "") + "</span>" +
          '<span class="praesentiert__text"><span class="praesentiert__label">Spieltagssponsor' + (s.sponsor.beispiel ? " " + badge(true) : "") + "</span>" +
          '<span class="praesentiert__name">Präsentiert von ' + esc(s.sponsor.name) + "</span>" +
          "</span></a>" +
      "</div></div>";
  }
  $("reiter-paneele").innerHTML = reiter.map(function (r, i) {
    var inhalt = r.spiel ? paneelSpiel(r)
      : '<div class="leer"><span class="badge badge--dunkel">Noch keine Daten</span><p>' + esc(r.leer) + "</p></div>";
    return '<div class="reiter__paneel" role="tabpanel" id="paneel-' + r.id + '" aria-labelledby="reiter-' + r.id + '" tabindex="0"' + (i === 0 ? "" : " hidden") + ">" + inhalt + "</div>";
  }).join("");

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".reiter__knopf"));
  function waehle(i, fokus) {
    tabs.forEach(function (t, j) {
      var an = j === i;
      t.setAttribute("aria-selected", an);
      t.tabIndex = an ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !an;
    });
    if (fokus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { waehle(i); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); waehle(n, true); }
    });
  });

  /* Kalendereintrag als .ics, erzeugt im Browser */
  var kal = $("kalender");
  if (kal) kal.addEventListener("click", function () {
    var s = reiter[0].spiel, v = C.verein;
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//FC Eddersheim//Entwurf//DE", "BEGIN:VEVENT",
      "UID:heimspiel-" + s.isoStart + "@fc-eddersheim.de",
      "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, ""),
      "DTSTART;TZID=Europe/Berlin:" + s.isoStart, "DTEND;TZID=Europe/Berlin:" + s.isoEnde,
      "SUMMARY:" + s.heim + " gegen " + s.gast + " (" + s.liga + ")",
      "LOCATION:" + v.sportplatz + "\\, " + v.strasse + "\\, " + v.ort,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "FCE-Heimspiel-" + s.isoStart.slice(0, 8) + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
  });
  document.querySelectorAll("[data-zeige-news]").forEach(function (a) {
    a.addEventListener("click", function () {
      var i = C.news.findIndex(function (n) { return n.kategorie === "Vorbericht"; });
      if (i >= 0) setTimeout(function () { zeige(i, true); }, 50);
    });
  });

  /* ---------- Die letzten Spiele und Aktuelle Tabelle ---------- */
  var L = C.liga;
  var ergebnisText = { S: "Sieg", U: "Unentschieden", N: "Niederlage" };
  var zeileVon = { S: 1, U: 2, N: 3 };
  var spiele = L.letzteSpiele;

  var form = '<div class="form" style="--spiele:' + spiele.length + '" aria-hidden="true">' +
    '<span class="form__achse" style="grid-row:1">S</span><span class="form__achse" style="grid-row:2">U</span><span class="form__achse" style="grid-row:3">N</span>' +
    '<span class="form__linie" style="grid-row:1"></span><span class="form__linie" style="grid-row:2"></span><span class="form__linie" style="grid-row:3"></span>' +
    spiele.map(function (g, i) {
      var spalte = i + 2;
      return '<span class="form__senkrecht" style="grid-column:' + spalte + '"></span>' +
        '<span class="form__gegner' + (g.wappen ? " form__gegner--bild" : "") + '" style="grid-column:' + spalte + ";grid-row:" + zeileVon[g.ergebnis] + '" title="' + esc(g.gegner) + '">' +
          gegnerWappen(g.wappen, g.kuerzel, "form__gegner-bild") + "</span>" +
        '<span class="form__fuss" style="grid-column:' + spalte + '">' +
          '<span class="form__tore form__tore--' + g.ergebnis + '">' + esc(g.tore) + "</span>" +
          '<span class="form__datum">' + esc(g.datum) + "</span>" +
          '<span class="form__ort">' + (g.ort === "H" ? "Heim" : "Auswärts") + "</span>" +
        "</span>";
    }).join("") + "</div>";

  var formTabelle = '<div class="sr-only"><table><caption>Die letzten ' + spiele.length + " Spiele des FC Eddersheim, Beispieldaten</caption>" +
    '<thead><tr><th scope="col">Datum</th><th scope="col">Gegner</th><th scope="col">Ort</th><th scope="col">Ergebnis</th></tr></thead><tbody>' +
    spiele.map(function (g) {
      return "<tr><td>" + esc(g.datum) + "</td><td>" + esc(g.gegner) + "</td><td>" + (g.ort === "H" ? "Heimspiel" : "Auswärtsspiel") +
        "</td><td>" + esc(g.tore) + ", " + ergebnisText[g.ergebnis] + "</td></tr>";
    }).join("") + "</tbody></table></div>";

  var trendZeichen = {
    hoch:   '<span class="trend trend--hoch" aria-hidden="true">▲</span><span class="sr-only">verbessert</span>',
    runter: '<span class="trend trend--runter" aria-hidden="true">▼</span><span class="sr-only">verschlechtert</span>',
    gleich: '<span class="trend" aria-hidden="true">●</span><span class="sr-only">unverändert</span>'
  };
  var tabelle = '<table class="liga-tabelle"><caption class="sr-only">Aktuelle Tabelle ' + esc(L.name) + ", Ausschnitt, Beispieldaten</caption>" +
    "<thead><tr>" +
      '<th scope="col" class="zahl"><abbr title="Platz">Pl.</abbr></th><th scope="col"><span class="sr-only">Trend</span></th><th scope="col" class="links">Team</th>' +
      '<th scope="col" class="zahl"><abbr title="Spiele">Sp.</abbr></th><th scope="col" class="zahl schmal-aus"><abbr title="Siege">S</abbr></th>' +
      '<th scope="col" class="zahl schmal-aus"><abbr title="Unentschieden">U</abbr></th><th scope="col" class="zahl schmal-aus"><abbr title="Niederlagen">N</abbr></th>' +
      '<th scope="col" class="zahl schmal-aus">Tore</th><th scope="col" class="zahl"><abbr title="Tordifferenz">Diff.</abbr></th><th scope="col" class="zahl"><abbr title="Punkte">Pkt.</abbr></th>' +
    "</tr></thead><tbody>" +
    L.tabelle.slice(0, 5).map(function (t) {
      var wappen = t.eigen
        ? '<span class="liga-tabelle__wappen liga-tabelle__wappen--eigen"><img src="' + IMG + 'wappen.svg" alt="" width="806" height="1000"></span>'
        : '<span class="liga-tabelle__wappen' + (t.wappen ? " liga-tabelle__wappen--bild" : "") + '">' + gegnerWappen(t.wappen, t.kuerzel, "") + "</span>";
      return '<tr' + (t.eigen ? ' class="ist-eigen"' : "") + ">" +
        '<td class="zahl">' + t.platz + "</td><td>" + trendZeichen[t.trend] + "</td>" +
        '<th scope="row" class="links"><span class="liga-tabelle__team">' + wappen + "<span>" + esc(t.team) + "</span></span></th>" +
        '<td class="zahl">' + t.sp + '</td><td class="zahl schmal-aus">' + t.s + '</td><td class="zahl schmal-aus">' + t.u + '</td><td class="zahl schmal-aus">' + t.n + "</td>" +
        '<td class="zahl schmal-aus">' + esc(t.tore) + '</td><td class="zahl">' + t.diff + '</td><td class="zahl liga-tabelle__pkt">' + t.pkt + "</td></tr>";
    }).join("") + "</tbody></table>";

  if (L.darstellung === "fussballde") {
    $("widget-raster").classList.add("widget__raster--fussballde");
    $("widget-raster").innerHTML = fussballdeWidget();
    fussballdeReiter();
  } else {
    $("widget-raster").innerHTML =
      '<div class="liga-block"><h3 class="liga-block__titel">Die letzten Spiele</h3>' + form + formTabelle + "</div>" +
      '<div class="liga-block"><h3 class="liga-block__titel">Aktuelle Tabelle</h3>' + tabelle + "</div>";
  }
  $("widget-hinweis").innerHTML = (L.beispiel ? badge() + " " : "") + esc(L.hinweis);

  /* ---------- Vorschau fussball.de-Widget ---------- */
  function fdWappen(eigen, wappen, kuerzel) {
    if (eigen) return '<img class="fd-wappen" src="' + IMG + 'wappen.svg" alt="" width="806" height="1000">';
    return gegnerWappen(wappen, kuerzel, "fd-wappen");
  }
  function fussballdeWidget() {
    var F = L.fussballde;
    var spiele = F.spiele.map(function (g) {
      var eigen = g.heimEigen || g.gastEigen;
      return '<li class="fd-spiel' + (eigen ? " fd-spiel--eigen" : "") + '">' +
        '<p class="fd-spiel__zeit">' + esc(g.zeit) + "</p>" +
        '<div class="fd-spiel__paarung">' +
          '<span class="fd-team">' + fdWappen(g.heimEigen, g.heimWappen, g.heimKuerzel) + '<span class="fd-team__name">' + esc(g.heim) + "</span></span>" +
          '<span class="fd-spiel__mitte"><span class="fd-spiel__anstoss">' + esc(g.zeit.split("/ ")[1].replace(" Uhr", "")) + '</span><span class="fd-spiel__link">Zum Spiel</span></span>' +
          '<span class="fd-team">' + fdWappen(g.gastEigen, g.gastWappen, g.gastKuerzel) + '<span class="fd-team__name">' + esc(g.gast) + "</span></span>" +
        "</div></li>";
    }).join("");
    var zeilen = L.tabelle.map(function (t) {
      var pfeil = { hoch: "↗", runter: "↘", gleich: "→" }[t.trend];
      var marke = t.platz === 1 ? " fd-platz--aufstieg" : (t.platz === 2 ? " fd-platz--relegation" : (t.platz >= 16 ? " fd-platz--abstieg" : ""));
      return '<tr' + (t.eigen ? ' class="fd-eigen"' : "") + ">" +
        '<td><span class="fd-platz' + marke + '"><span aria-hidden="true">' + pfeil + "</span>" + t.platz + "</span></td>" +
        '<th scope="row"><span class="fd-team-zeile">' + fdWappen(t.eigen, t.wappen, t.kuerzel) + "<span>" + esc(t.team) + "</span></span></th>" +
        '<td class="zahl">' + t.sp + '</td><td class="zahl fd-schmal-aus">' + t.s + "-" + t.u + "-" + t.n + '</td><td class="zahl fd-schmal-aus">' + esc(t.tore) +
        '</td><td class="zahl">' + t.diff + '</td><td class="zahl fd-pkt">' + t.pkt + "</td></tr>";
    }).join("");
    return '<div class="fd" role="region" aria-label="Vorschau fussball.de-Widget mit Beispieldaten">' +
      '<div class="fd__marke"><span class="fd__logo" aria-hidden="true"></span>FUSSBALL.DE</div>' +
      '<div class="fd__inhalt">' +
        '<h3 class="fd__titel">' + esc(F.titel) + "</h3>" +
        '<p class="fd__zeile">' + esc(F.zeile) + "</p>" +
        '<div class="fd__reiter" role="tablist" aria-label="Ansicht wählen">' +
          '<button type="button" role="tab" id="fd-tab-spieltag" aria-controls="fd-spieltag" aria-selected="true">Spieltag</button>' +
          '<button type="button" role="tab" id="fd-tab-tabelle" aria-controls="fd-tabelle" aria-selected="false" tabindex="-1">Tabelle</button>' +
        "</div>" +
        '<div role="tabpanel" id="fd-spieltag" aria-labelledby="fd-tab-spieltag" tabindex="0">' +
          '<div class="fd__auswahl"><span>' + esc(F.spieltag) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg></div>' +
          '<ul class="fd__spiele">' + spiele + "</ul>" +
        "</div>" +
        '<div role="tabpanel" id="fd-tabelle" aria-labelledby="fd-tab-tabelle" tabindex="0" hidden>' +
          '<table class="fd-tabelle"><caption class="sr-only">Tabelle ' + esc(L.name) + ", Beispieldaten</caption>" +
            '<thead><tr><th scope="col">Platz</th><th scope="col" class="links">Mannschaft</th><th scope="col" class="zahl"><abbr title="Spiele">Sp.</abbr></th>' +
            '<th scope="col" class="zahl fd-schmal-aus"><abbr title="gewonnen, unentschieden, verloren">G-U-V</abbr></th><th scope="col" class="zahl fd-schmal-aus">Tore</th>' +
            '<th scope="col" class="zahl"><abbr title="Tordifferenz">Diff.</abbr></th><th scope="col" class="zahl"><abbr title="Punkte">Pkt.</abbr></th></tr></thead>' +
            "<tbody>" + zeilen + "</tbody></table>" +
        "</div>" +
      "</div></div>";
  }
  function fussballdeReiter() {
    var t = [$("fd-tab-spieltag"), $("fd-tab-tabelle")];
    function wahl(i, fokus) {
      t.forEach(function (b, j) {
        b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1;
        $(b.getAttribute("aria-controls")).hidden = j !== i;
      });
      if (fokus) t[i].focus();
    }
    t.forEach(function (b, i) {
      b.addEventListener("click", function () { wahl(i); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); wahl(1 - i, true); }
      });
    });
  }

  /* ---------- Website-Partner ---------- */
  var P = C.partner, H = P.hauptsponsor;
  $("partner-oben").innerHTML =
    '<div class="hauptsponsor">' +
      '<a ' + linkAttr(H.url) + ' aria-label="' + esc(H.name) + ' (Website)">' + logoBild("sponsoren/" + H.logo, "Logo " + H.name, "hauptsponsor__logo") + "</a>" +
      "<div>" +
        '<p class="hauptsponsor__rolle">' + esc(H.rolle) + "</p>" +
        '<h3 class="hauptsponsor__name">' + esc(H.name) + "</h3>" +
        "<p>" + esc(H.text) + ' <span class="badge">Beispiel</span></p>' +
        '<p style="margin-top:12px"><a class="text-link" ' + linkAttr(H.url) + ">polyclip.com</a></p>" +
      "</div>" +
    "</div>";

  /* ---------- Sponsoring-Aufruf ---------- */
  var SP = C.sponsoring;
  $("sponsoring-inhalt").innerHTML =
    '<div class="sponsoring__kopf">' +
      '<h2 class="sponsoring__titel" id="sponsoring-titel">' + SP.titel.map(esc).join("<br>") + "</h2>" +
      '<p class="sponsoring__text">' + esc(SP.text) + "</p>" +
    "</div>" +
    '<ul class="sponsoring__karten">' + SP.karten.map(function (k) {
      return '<li class="sp-karte">' +
        '<div class="sp-karte__bild"><img src="' + IMG + k.bild + '-800.webp" srcset="' + IMG + k.bild + "-400.webp 400w, " + IMG + k.bild + "-800.webp 800w, " + IMG + k.bild +
          '-1600.webp 1600w" sizes="(min-width: 900px) 30vw, 92vw" width="800" height="533" alt="" loading="lazy" decoding="async" style="object-position:' + esc(k.position) + '"></div>' +
        "<h3>" + esc(k.titel) + (k.beispiel ? " " + badge(true) : "") + "</h3>" +
        "<p>" + esc(k.text) + "</p></li>";
    }).join("") + "</ul>" +
    '<div class="sponsoring__aktion"><a class="knopf knopf--hell knopf--gross" href="' + esc(SP.ziel) + '">' + esc(SP.button) + "</a>" +
      '<span class="badge badge--dunkel">' + esc(SP.zielHinweis) + "</span></div>";

  $("partner-premium").innerHTML = P.premium.map(function (p) {
    return '<li><a class="logo-karte" ' + linkAttr(p.url) + ">" + logoBild("sponsoren/" + p.logo, p.name) + "</a></li>";
  }).join("");

  $("partner-weitere").innerHTML = P.weitere.map(function (p) {
    return '<li><a class="weitere-karte" ' + linkAttr(p.url) + ">" + logoBild(p.logo, "") +
      '<span><span class="weitere-karte__rolle">' + esc(p.rolle) + '</span><span class="weitere-karte__name">' + esc(p.name) + "</span></span></a></li>";
  }).join("");
  $("partner-alle").innerHTML = "<a " + linkAttr(P.alleUrl) + ">Alle " + P.anzahl + " Partner des FCE ansehen</a>";

  /* ---------- Vereinszeitung ---------- */
  var Z = C.zeitung;
  $("zeitung-inhalt").innerHTML =
    '<div class="heft-stapel" aria-hidden="true">' +
      '<div class="heft heft--hinten"></div>' +
      '<div class="heft">' +
        '<div class="heft__kopf">FCE<br>Aktuell</div>' +
        '<div class="heft__unterzeile">Vereinszeitung des FC 1931 Eddersheim e.V.</div>' +
        '<div class="heft__bild"><img src="' + IMG + 'wappen-weiss.svg" alt=""></div>' +
        '<div class="heft__fuss"><span class="heft__monat">' + esc(Z.ausgabe) + "</span><span>Hessenliga</span></div>" +
      "</div>" +
    "</div>" +
    '<div class="zeitung__text">' +
      '<h2 class="abschnitt-titel" id="zeitung-titel">' + esc(Z.titel) + "</h2>" +
      '<p class="zeitung__ausgabe">Aktuelle Ausgabe: ' + esc(Z.ausgabe) + "</p>" +
      "<p>" + esc(Z.text) + "</p>" +
      '<div class="knopf-reihe">' +
        '<a class="knopf knopf--gruen" ' + linkAttr(Z.aktuellUrl) + ">Aktuelle Ausgabe lesen</a>" +
        '<a class="knopf knopf--rand" href="' + esc(Z.archivUrl) + '" id="zeitung-archiv">Alle Ausgaben</a>' +
      "</div>" +
      '<span class="badge">Archivseite folgt</span>' +
    "</div>";

  /* ---------- Mitmachen ---------- */
  var MIT_ICONS = {
    ball: '<path d="m12 7.055-4.703 3.417-2.905-.944"/><path d="m15.651 21.312 1.051-2.84-1.795-2.471 1.797-5.53L12 7.056V4"/><path d="m16.702 18.472 3.026-.122"/><path d="m16.704 10.472 2.905-.944.819-2.915"/><path d="m19.609 9.528 2.376 1.877"/><path d="m3.573 6.612.819 2.916-2.376 1.877"/><path d="M7.297 10.472 9.094 16h5.813"/><path d="m8.35 21.312-1.052-2.84-3.026-.122"/><path d="m9.094 16-1.796 2.472"/><path d="M9.48 2.32 12 4l2.52-1.68"/><circle cx="12" cy="12" r="10"/>',
    person: '<circle cx="10" cy="8" r="4"/><path d="M3 20.5c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/><path d="M19 8v6M16 11h6"/>',
    hand: '<path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.7a4.3 4.3 0 017.5 2.8c0 5.4-7.5 10-7.5 10z"/>'
  };
  $("mitmachen-raster").innerHTML = C.mitmachen.map(function (m, i) {
    var id = m.ziel.charAt(0) === "#" ? ' id="' + esc(m.ziel.slice(1)) + '"' : "";
    return '<li><article class="mit-karte' + (i === 0 ? " mit-karte--stark" : "") + '"' + id + ">" +
      '<span class="mit-karte__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + MIT_ICONS[m.icon] + "</svg></span>" +
      '<span class="mit-karte__zahltext">' + esc(m.zahlText) + "</span>" +
      (m.beispiel ? badge(i === 0) : "") +
      "<h3>" + esc(m.titel) + "</h3>" +
      "<p>" + esc(m.text) + "</p>" +
      (m.zusatz ? '<p class="mit-karte__zusatz">' + esc(m.zusatz) + "</p>" : "") +
      '<a class="knopf ' + (i === 0 ? "knopf--hell" : "knopf--gruen") + '" ' + linkAttr(m.ziel) + ">" + esc(m.button) + "</a>" +
      "</article></li>";
  }).join("");

  /* ---------- Social Media ---------- */
  var S = C.social;
  var fbIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9H17l.5-4h-4V8.8c0-.5.3-.8.5-.8z"/></svg>';
  var igIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 5.5a1 1 0 110 2 1 1 0 010-2z"/></svg>';
  var B = S.beitrag;
  var herz = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.7a4.3 4.3 0 017.5 2.8c0 5.4-7.5 10-7.5 10z"/></svg>';
  var sprechblase = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>';
  var senden = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l18-8-6 18-3-7z"/></svg>';
  var beispielBeitrag =
    '<article class="ig" aria-label="Beispielbeitrag, Instagram-Vorschau">' +
      '<header class="ig__kopf"><span class="ig__avatar"><img src="' + IMG + 'wappen-weiss.svg" alt=""></span>' +
        '<span class="ig__konto">' + esc(B.konto) + "</span>" + badge(true) + "</header>" +
      '<div class="ig__bild"><img src="' + IMG + B.bild + '-800.webp" srcset="' + IMG + B.bild + "-400.webp 400w, " + IMG + B.bild + "-800.webp 800w, " + IMG + B.bild +
        '-1600.webp 1600w" sizes="(min-width: 900px) 40vw, 92vw" width="800" height="533" alt="" loading="lazy" decoding="async" style="object-position:' + esc(B.position) + '"></div>' +
      '<div class="ig__aktionen" aria-hidden="true">' + herz + sprechblase + senden + "</div>" +
      '<p class="ig__text"><span class="ig__konto">' + esc(B.konto) + "</span> " + esc(B.text) + "</p>" +
    "</article>";
  $("social-inhalt").innerHTML =
    '<div class="social__text">' +
      '<h2 class="abschnitt-titel" id="social-titel">FCE auf Facebook und Instagram</h2>' +
      "<p>Spielfotos, Ergebnisse vom Wochenende und Neues aus der Jugend. Folgt uns, damit ihr nichts verpasst.</p>" +
      '<div class="social__links">' +
        '<a class="knopf knopf--schwarz" ' + linkAttr(S.facebook) + ">" + fbIcon + "Facebook</a>" +
        (S.instagram
          ? '<a class="knopf knopf--schwarz" ' + linkAttr(S.instagram) + ">" + igIcon + "Instagram</a>"
          : '<a class="knopf knopf--rand" href="#social">' + igIcon + 'Instagram</a><span class="badge">Adresse fehlt noch</span>') +
      "</div>" +
    "</div>" +
    '<div class="ig-wrap">' + beispielBeitrag + "</div>";

  /* ---------- Footer ---------- */
  var V = C.verein;
  $("fuss-inhalt").innerHTML =
    '<div class="fuss__raster">' +
      '<div class="fuss__marke"><img src="' + IMG + 'wappen-weiss.svg" alt="" width="806" height="1000">' +
        '<div><p class="fuss__name">' + esc(V.nameLang) + "</p>" +
        "<address>" + esc(V.strasse) + "<br>" + esc(V.ort) + "</address></div></div>" +
      '<div><h2>Kontakt</h2><ul class="fuss__liste">' +
        "<li><a " + linkAttr(V.kontaktUrl) + ">Ansprechpartner</a></li>" +
        "<li><a " + linkAttr(V.anfahrtUrl) + ">Anfahrt und Parken</a></li>" +
        "<li><a " + linkAttr(S.facebook) + ">Facebook</a></li>" +
      "</ul></div>" +
      C.sitemap.map(function (g) {
        return "<div><h2>" + esc(g.titel) + '</h2><ul class="fuss__liste">' +
          g.links.map(function (l) { return "<li><a " + linkAttr(l[1]) + ">" + esc(l[0]) + "</a></li>"; }).join("") + "</ul></div>";
      }).join("") +
    "</div>" +
    '<div class="fuss__unten">' +
      "<span>© 2026 " + esc(V.nameLang) + "</span>" +
      "<a " + linkAttr(V.impressumUrl) + ">Impressum</a>" +
      "<a " + linkAttr(V.datenschutzUrl) + ">Datenschutz</a>" +
      "<span>Entwurf, keine Cookies, kein Tracking</span>" +
    "</div>";

  /* ---------- Kopfbereich: kompakt beim Scrollen, Burger-Menü ---------- */
  var kopf = $("kopf");
  /* Mit Abstand zwischen Ein- und Ausschalten, damit der Kopf an der Schwelle nicht hin- und herspringt */
  window.addEventListener("scroll", function () {
    var y = window.scrollY, kompakt = kopf.classList.contains("ist-kompakt");
    if (!kompakt && y > 80) kopf.classList.add("ist-kompakt");
    else if (kompakt && y < 24) kopf.classList.remove("ist-kompakt");
  }, { passive: true });

  var burger = $("burger"), menue = $("menue");
  function menueZu(fokus) {
    burger.setAttribute("aria-expanded", "false");
    menue.hidden = true;
    kopf.classList.remove("ist-offen");
    if (fokus) burger.focus();
  }
  burger.addEventListener("click", function () {
    var auf = burger.getAttribute("aria-expanded") === "true";
    if (auf) { menueZu(false); return; }
    burger.setAttribute("aria-expanded", "true");
    menue.hidden = false;
    kopf.classList.add("ist-offen");
    var erster = menue.querySelector("a");
    if (erster) erster.focus();
  });
  menue.addEventListener("click", function (e) { if (e.target.closest("a")) menueZu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menue.hidden) menueZu(true); });
})();
