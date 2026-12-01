/*
  Alle Inhalte der Startseite: Texte, Spieldaten, Partner, Links.
  Hier ändern, das Layout (index.html, styles.css, app.js) bleibt unberührt.

  beispiel: true    -> zeigt das Badge „Beispiel“ (erfundene oder ungeprüfte Inhalte)
  platzhalter: "…"  -> zeigt ein deutliches Platzhalter-Badge mit diesem Text
*/
window.FCE = {

  verein: {
    name: "FC 1931 Eddersheim",
    nameLang: "FC 1931 Eddersheim e.V.",
    strasse: "Mönchhofstraße 2",
    ort: "65795 Hattersheim-Eddersheim",
    sportplatz: "Sportplatz an der Staustufe",
    einfahrt: "Einfahrt Mönchhofstraße, Ecke Wiesenweg",
    anfahrtUrl: "https://www.fc-eddersheim.de/anfahrt.html",
    kontaktUrl: "https://www.fc-eddersheim.de/kontakt.html",
    impressumUrl: "https://www.fc-eddersheim.de/impressum.html",
    datenschutzUrl: "https://www.fc-eddersheim.de/datenschutz.html"
  },

  /* Hauptnavigation. Ziele mit # springen auf dieser Seite, die anderen führen zur heutigen Website. */
  navigation: [
    { text: "Verein",       ziel: "https://www.fc-eddersheim.de/chronik.html" },
    { text: "Mannschaften", ziel: "https://www.fc-eddersheim.de/mannschaft_1.html" },
    { text: "Jugend",       ziel: "https://www.fc-eddersheim.de/spielbetrieb_j.html" },
    { text: "Sponsoring",   ziel: "https://www.fc-eddersheim.de/sponsoren.html" },
    { text: "Termine",      ziel: "#heimspiel" },
    { text: "Shop",         ziel: "#shop" },
    { text: "Kontakt",      ziel: "https://www.fc-eddersheim.de/kontakt.html" }
  ],

  /* News-Karussell. Die Karte mit start: true ist beim Laden in der Mitte. */
  /* Einstieg ganz oben. variante: "karussell" (News-Karussell) oder "video" (Imagefilm wie bei Eintracht Stadtallendorf).
     Zum Testen ohne Änderung hier: index.html?hero=video oder index.html?hero=karussell
     (oder die Umschalter in der Entwurfsleiste ganz oben). */
  hero: {
    variante: "video",
    /* Desktop: CapCut-Export unverändert (beste Qualität, H.264, läuft auch in Safari).
       Handy: verkleinerte WebM-Fassung. */
    video: {
      desktop: "assets/video/imagefilm.mp4",
      mobil: "assets/video/imagefilm-mobil.webm",
      poster: "assets/video/imagefilm-poster"
    },
    marke: "Hessenliga seit 2018",
    titel: ["Fußball.", "Eddersheim.", "Seit 1931."],
    text: "Vom Platz an der Staustufe bis in die Hessenliga: 3 Herrenteams, 15 Jugendteams und ein Verein, der zusammenhält."
  },

  /* News-Karussell. Die Karte mit start: true ist beim Laden in der Mitte.
     meta: ersetzt „<Kategorie> vom <Datum>“, z. B. für Veranstaltungen.
     ziel: wohin der Button führt (ohne Angabe: noch kein Artikel).
     bildPosition: Bildausschnitt, z. B. "50% 70%". */
  news: [
    {
      kategorie: "Verein",
      mannschaft: "Verein",
      titel: "GröLaZ: Größtes Lagerfeuer aller Zeiten",
      meta: "Freitag, 27.11., Zündung 19:31 Uhr",
      teaser: "Men only. Eddschem bleibt stabil.",
      button: "Mehr zum GröLaZ",
      bild: "news-lagerfeuer",
      bildPosition: "50% 74%",
      bildAlt: "Großes Lagerfeuer bei Nacht, Funken fliegen in den Himmel, Menschen stehen am Feuer"
    },
    {
      kategorie: "Vorbericht",
      mannschaft: "1. Mannschaft",
      titel: "Freitagabend, Flutlicht, letztes Heimspiel",
      datum: "30.11.2026",
      teaser: "Gegen Unter-Flockenbach verabschieden wir uns in die Winterpause. Kommt vorbei und macht es laut.",
      button: "Zum Vorbericht",
      bild: "team",
      bildAlt: "Die 1. Mannschaft des FC Eddersheim mit Trainerteam auf dem Rasen",
      beispiel: true,
      start: true
    },
    {
      kategorie: "Verein",
      mannschaft: "Aktive",
      titel: "Winter Wonderland: Weihnachtsfeier der Aktiven",
      meta: "Samstag, 12.12.2026, Einlass 18:30 Uhr, Beginn 19:31 Uhr",
      teaser: "In der TSG-Halle, Flörsheimer Str. 43. Eintritt 20 Euro inklusive Freigetränk, reichhaltigem Büfett und buntem Abendprogramm.",
      button: "Per E-Mail anmelden",
      ziel: "mailto:kontakt@fc-eddersheim.de?subject=Anmeldung%20Winter%20Wonderland",
      bild: "news-weihnachten",
      bildPosition: "60% 50%",
      bildAlt: "Fußball als Christbaumkugel an einem verschneiten Tannenzweig"
    }
  ],

  /* Spieltag-Block. Nur die 1. Mannschaft ist befüllt. */
  spieltag: {
    reiter: [
      {
        id: "erste",
        name: "1. Mannschaft",
        spiel: {
          wochentag: "Freitag",
          wochentagKurz: "Fr",
          datum: "04.12.",
          datumLang: "4. Dezember 2026",
          isoStart: "20261204T193000",
          isoEnde: "20261204T213000",
          uhrzeit: "19:30",
          liga: "Hessenliga",
          spieltag: "21. Spieltag",
          heim: "FC Eddersheim",
          gast: "SV Unter-Flockenbach",
          gastKuerzel: "SVU",
          gastWappen: "sv-unter-flockenbach",
          hinweis: "Letztes Heimspiel des Jahres. Danach ist Winterpause bis Februar.",
          /* Spieltagssponsor. beispiel: true, solange nicht mit dem Partner vereinbart */
          sponsor: {
            name: "Globus Hattersheim",
            logo: "globus",
            url: "https://www.globus.de/hattersheim/",
            text: "Globus versorgt die Grillbude bei jedem Heimspiel.",
            beispiel: true
          },
          letztesSpiel: "Zuletzt daheim: 1:0 gegen Eintracht Stadtallendorf am 22.11.2026"
        }
      },
      { id: "zweite",  name: "2. Mannschaft", leer: "Für die 2. Mannschaft sind im Entwurf noch keine Spieldaten hinterlegt. Auf der fertigen Seite kommen sie automatisch von fussball.de." },
      { id: "dritte",  name: "3. Mannschaft", leer: "Für die 3. Mannschaft sind im Entwurf noch keine Spieldaten hinterlegt. Auf der fertigen Seite kommen sie automatisch von fussball.de." },
      { id: "jugend",  name: "Jugend",        leer: "Hier stehen später die Heimspiele aller 15 Jugendteams vom Wochenende, gefiltert nach Altersklasse." }
    ]
  },

  widget: {
    hinweis: "Hier erscheint das fussball.de-Widget (Tabelle und Spielplan) in Vereinsfarben"
  },

  /* Letzte Spiele und Tabelle. Vereinsnamen echt (Hessenliga 2026/27, laut Wikipedia),
     alle Ergebnisse außer dem 1:0 gegen Stadtallendorf und alle Tabellenwerte sind ERFUNDEN. */
  liga: {
    name: "Hessenliga",
    beispiel: true,
    /* "fussballde": Vorschau des eingebetteten fussball.de-Widgets (Reiter Spieltag und Tabelle)
       "eigen": selbst gestaltete Formkurve und Tabelle nach dem Vorbild der Sportfreunde Siegen */
    darstellung: "fussballde",
    hinweis: "Vorschau mit Beispieldaten: echte Vereine und Wappen, erfundene Zahlen und Paarungen. Auf der fertigen Seite steht hier das fussball.de-Widget mit den aktuellen Daten.",
    /* wappen: Datei in assets/img/gegner/<wappen>-128.webp und -256.webp (ohne Wappen erscheint das Kürzel im Rund).
       ergebnis: S = Sieg, U = Unentschieden, N = Niederlage (aus Sicht des FCE). ort: H = Heimspiel, A = Auswärtsspiel.
       tore aus Sicht des FCE: eigene Tore zuerst. */
    letzteSpiele: [
      { datum: "01.11.26", gegner: "Hünfelder SV",                 kuerzel: "HSV", wappen: "huenfelder-sv", ort: "H", tore: "2:0", ergebnis: "S" },
      { datum: "08.11.26", gegner: "VfB Marburg",                  kuerzel: "VfB", wappen: "vfb-marburg", ort: "A", tore: "1:1", ergebnis: "U" },
      { datum: "15.11.26", gegner: "FC Gießen",                    kuerzel: "FCG", wappen: "fc-giessen", ort: "H", tore: "1:2", ergebnis: "N" },
      { datum: "22.11.26", gegner: "TSV Eintracht Stadtallendorf", kuerzel: "TSV", wappen: "eintracht-stadtallendorf", ort: "H", tore: "1:0", ergebnis: "S" },
      { datum: "29.11.26", gegner: "Hanauer SC 1960",              kuerzel: "HSC", wappen: "hanauer-sc", ort: "A", tore: "3:0", ergebnis: "S" }
    ],
    /* Komplette Tabelle (erfunden). Die Siegen-Darstellung zeigt davon die ersten 5 Plätze.
       g-u-v = gewonnen, unentschieden, verloren. trend: hoch, runter oder gleich. */
    tabelle: [
      { platz: 1,  trend: "gleich", team: "TSV Eintracht Stadtallendorf", kuerzel: "TSV", wappen: "eintracht-stadtallendorf", sp: 20, s: 14, u: 3, n: 3,  tore: "44:18", diff: 26,  pkt: 45 },
      { platz: 2,  trend: "gleich", team: "FC Gießen",                    kuerzel: "FCG", wappen: "fc-giessen",               sp: 20, s: 13, u: 4, n: 3,  tore: "41:20", diff: 21,  pkt: 43 },
      { platz: 3,  trend: "hoch",   team: "FC Eddersheim",                eigen: true,                                        sp: 20, s: 12, u: 5, n: 3,  tore: "38:19", diff: 19,  pkt: 41 },
      { platz: 4,  trend: "runter", team: "KSV Baunatal",                 kuerzel: "KSV", wappen: "ksv-baunatal",             sp: 19, s: 11, u: 4, n: 4,  tore: "35:22", diff: 13,  pkt: 37 },
      { platz: 5,  trend: "gleich", team: "FC Bayern Alzenau",            kuerzel: "FCB", wappen: "bayern-alzenau",           sp: 20, s: 10, u: 5, n: 5,  tore: "33:25", diff: 8,   pkt: 35 },
      { platz: 6,  trend: "hoch",   team: "SV Unter-Flockenbach",         kuerzel: "SVU", wappen: "sv-unter-flockenbach",     sp: 20, s: 10, u: 4, n: 6,  tore: "36:30", diff: 6,   pkt: 34 },
      { platz: 7,  trend: "runter", team: "Türk Gücü Friedberg",          kuerzel: "TGF",                                     sp: 20, s: 9,  u: 5, n: 6,  tore: "31:27", diff: 4,   pkt: 32 },
      { platz: 8,  trend: "gleich", team: "VfB 1905 Marburg",             kuerzel: "VfB", wappen: "vfb-marburg",              sp: 19, s: 8,  u: 6, n: 5,  tore: "29:24", diff: 5,   pkt: 30 },
      { platz: 9,  trend: "hoch",   team: "SV Darmstadt 98 II",           kuerzel: "D98",                                     sp: 20, s: 8,  u: 5, n: 7,  tore: "34:31", diff: 3,   pkt: 29 },
      { platz: 10, trend: "runter", team: "FSV 1926 Fernwald",            kuerzel: "FSV",                                     sp: 20, s: 8,  u: 4, n: 8,  tore: "27:28", diff: -1,  pkt: 28 },
      { platz: 11, trend: "gleich", team: "Rot-Weiß Walldorf",            kuerzel: "RWW",                                     sp: 20, s: 7,  u: 5, n: 8,  tore: "28:30", diff: -2,  pkt: 26 },
      { platz: 12, trend: "gleich", team: "SV Rot-Weiß Hadamar",          kuerzel: "RWH",                                     sp: 19, s: 7,  u: 4, n: 8,  tore: "26:29", diff: -3,  pkt: 25 },
      { platz: 13, trend: "hoch",   team: "Hünfelder SV",                 kuerzel: "HSV", wappen: "huenfelder-sv",            sp: 20, s: 6,  u: 6, n: 8,  tore: "24:30", diff: -6,  pkt: 24 },
      { platz: 14, trend: "runter", team: "SV Hummetroth",                kuerzel: "SVH",                                     sp: 20, s: 6,  u: 4, n: 10, tore: "25:34", diff: -9,  pkt: 22 },
      { platz: 15, trend: "gleich", team: "FC TuBa Pohlheim",             kuerzel: "TuBa",                                    sp: 20, s: 5,  u: 5, n: 10, tore: "22:33", diff: -11, pkt: 20 },
      { platz: 16, trend: "gleich", team: "Hanauer SC 1960",              kuerzel: "HSC", wappen: "hanauer-sc",               sp: 20, s: 5,  u: 3, n: 12, tore: "21:37", diff: -16, pkt: 18 },
      { platz: 17, trend: "gleich", team: "CSC 03 Kassel",                kuerzel: "CSC",                                     sp: 19, s: 4,  u: 4, n: 11, tore: "19:35", diff: -16, pkt: 16 },
      { platz: 18, trend: "gleich", team: "KSV Hessen Kassel II",         kuerzel: "KSV",                                     sp: 20, s: 3,  u: 5, n: 12, tore: "18:39", diff: -21, pkt: 14 }
    ],

    /* Vorschau fussball.de-Widget. Nur FCE gegen Unter-Flockenbach (Fr. 19:30) stammt aus dem Briefing,
       alle anderen Paarungen und Anstoßzeiten sind erfunden. */
    fussballde: {
      titel: "Spielplan – Lotto Hessenliga",
      zeile: "Saison 26/27 • Meisterschaften • Herren • Hessenliga • Hessen",
      spieltag: "21. Spieltag",
      spiele: [
        { zeit: "Fr., 04.12.2026 / 19:30 Uhr", heim: "FC Eddersheim", heimEigen: true, gast: "SV Unter-Flockenbach", gastKuerzel: "SVU", gastWappen: "sv-unter-flockenbach" },
        { zeit: "Sa., 05.12.2026 / 14:00 Uhr", heim: "FC Gießen", heimKuerzel: "FCG", heimWappen: "fc-giessen", gast: "KSV Baunatal", gastKuerzel: "KSV", gastWappen: "ksv-baunatal" },
        { zeit: "Sa., 05.12.2026 / 14:00 Uhr", heim: "VfB 1905 Marburg", heimKuerzel: "VfB", heimWappen: "vfb-marburg", gast: "TSV Eintr. Stadtallendorf", gastKuerzel: "TSV", gastWappen: "eintracht-stadtallendorf" },
        { zeit: "Sa., 05.12.2026 / 14:30 Uhr", heim: "SC 1960 Hanau", heimKuerzel: "HSC", heimWappen: "hanauer-sc", gast: "FC Bayern Alzenau", gastKuerzel: "FCB", gastWappen: "bayern-alzenau" },
        { zeit: "Sa., 05.12.2026 / 14:30 Uhr", heim: "FSV Fernwald", heimKuerzel: "FSV", gast: "Hünfelder SV", gastKuerzel: "HSV", gastWappen: "huenfelder-sv" },
        { zeit: "Sa., 05.12.2026 / 15:00 Uhr", heim: "SV Darmstadt 98 II", heimKuerzel: "D98", gast: "Türk Gücü Friedberg", gastKuerzel: "TGF" },
        { zeit: "So., 06.12.2026 / 14:00 Uhr", heim: "SV Rot-Weiß Hadamar", heimKuerzel: "RWH", gast: "CSC 03 Kassel", gastKuerzel: "CSC" },
        { zeit: "So., 06.12.2026 / 14:00 Uhr", heim: "KSV Hessen Kassel II", heimKuerzel: "KSV", gast: "FC TuBa Pohlheim", gastKuerzel: "TuBa" },
        { zeit: "So., 06.12.2026 / 14:30 Uhr", heim: "Rot-Weiß Walldorf", heimKuerzel: "RWW", gast: "SV Hummetroth", gastKuerzel: "SVH" }
      ]
    }
  },

  /* Partner. Logos liegen in assets/img/sponsoren/<logo>-400.webp und -800.webp */
  partner: {
    hauptsponsor: {
      name: "Poly-clip System",
      rolle: "Hauptsponsor",
      logo: "polyclip",
      url: "https://www.polyclip.com/de",
      text: "Seit vielen Jahren an der Seite des FCE, auf der Brust der 1. Mannschaft."
    },
    premium: [
      { name: "Fraport",              logo: "fraport",          url: "https://www.fraport.com/" },
      { name: "Mainova",              logo: "mainova",          url: "https://www.mainova.de/" },
      { name: "Süwag",                logo: "suewag",           url: "https://www.suewag.de/" },
      { name: "Taunus Sparkasse",     logo: "taunus-sparkasse", url: "https://www.taunus-sparkasse.de/" },
      { name: "Globus Hattersheim",   logo: "globus",           url: "https://www.globus.de/hattersheim/" },
      { name: "Globus Baumarkt",      logo: "globus-baumarkt",  url: "https://www.globus-baumarkt.de/info/markt/hofheim/" },
      { name: "Unielektro",           logo: "unielektro",       url: "https://www.unielektro.de" },
      { name: "Milotec",              logo: "milotec",          url: "https://milotec.de/" },
      { name: "Hüttig & Rompf",       logo: "huettig-rompf",    url: "https://www.huettig-rompf.de/" },
      { name: "Piuma",                logo: "piuma",            url: "https://piuma-gmbh.de/" },
      { name: "DachArt Dechert",      logo: "dachart-dechert",  url: "https://www.dachart-dechert.de/" },
      { name: "Mein Palace",          logo: "mein-palace",      url: "http://www.meinpalace24.de/" }
    ],
    weitere: [
      { rolle: "Trikotsponsor 2. und 3. Mannschaft", name: "RM Stahlhandel", logo: "sponsoren/rm-stahlhandel", url: "https://www.rm-stahl.de/" },
      { rolle: "Ausrüster",                          name: "Patrick",        logo: "sponsoren/patrick",        url: "https://www.patrick.eu/de-eu" },
      { rolle: "Clubpartnerschaft",                  name: "1. FSV Mainz 05", logo: "mainz05-clubpartner",     url: "https://www.mainz05.de/clubpartnerschaften" }
    ],
    alleUrl: "https://www.fc-eddersheim.de/sponsoren.html",
    anzahl: 51
  },

  /* Sponsoring-Aufruf nach dem Vorbild des FC Gießen. Ohne direkte Anrede formuliert.
     Die Karte „Präsenz am Spieltag“ nutzt ein Spielfoto (assets/img/praesenz-spieltag-*.webp). */
  sponsoring: {
    titel: ["Sichtbar in der Hessenliga.", "Zu Hause in Eddersheim."],
    text: "Ein Engagement beim FCE verbindet ein Unternehmen mit Hessenliga-Fußball, einer wachsenden Jugendabteilung und einer Gemeinde, die zu ihrem Verein steht. Die Pakete reichen vom Bandenplatz bis zur Spieltagspartnerschaft.",
    karten: [
      { titel: "Präsenz am Spieltag", text: "Bande, Stadiondurchsage und „Präsentiert von“ bei Heimspielen, dazu Website und Social Media des Vereins.", bild: "praesenz-spieltag", position: "50% 100%" },
      { titel: "Verankert in der Region", text: "18 Teams, Fans aus Hattersheim und dem Main-Taunus-Kreis und eine Jugend, in der Familien aus dem ganzen Ort zusammenkommen.", bild: "team", position: "50% 60%" },
      { titel: "Starkes Netzwerk", text: "Über 50 Unternehmen aus der Region unterstützen den FCE. Bei Heimspielen und Vereinsfesten kommen sie zusammen.", bild: "netzwerk", position: "50% 53%", beispiel: true }
    ],
    button: "Sponsoring-Angebot anfordern",
    ziel: "#sponsoring",
    zielHinweis: "Ziel folgt: Kontakt oder Sponsoring-Seite"
  },

  zeitung: {
    titel: "FCE Aktuell",
    ausgabe: "Oktober 2026",
    text: "Die Vereinszeitung des FCE: Spielberichte aller Teams, Neues aus der Jugend, Termine und Gesichter aus dem Verein.",
    aktuellUrl: "https://online.fliphtml5.com/orynk/FCE_Aktuell_Oktober-2026/",
    archivUrl: "#zeitung-archiv"
  },

  mitmachen: [
    {
      icon: "ball",
      zahlText: "15 Jugendteams",
      titel: "Jugend",
      text: "10 Junioren- und 5 Juniorinnen-Teams von den Bambini bis zur A-Jugend. Kommt zum Probetraining und kickt mit.",
      button: "Probetraining anfragen",
      ziel: "https://www.fc-eddersheim.de/probetraining_j.html"
    },
    {
      icon: "person",
      zahlText: "gegründet 1931",
      titel: "Mitglied werden",
      text: "Als Mitglied tragt ihr den Verein mit und seid ganz nah dran. Heute noch per PDF-Antrag, auf der neuen Seite direkt online.",
      button: "Mitgliedsantrag öffnen",
      ziel: "https://www.fc-eddersheim.de/docs/Anmeldung_FCE.pdf",
      zusatz: "PDF, Online-Antrag folgt"
    },
    {
      icon: "hand",
      zahlText: "18 Teams am Ball",
      titel: "Ehrenamt und Helfen",
      text: "Grillbude, Kasse, Ordnerdienst, Training oder Schiedsrichter: Bei 18 Teams wird jede Hand gebraucht. Meldet euch, auch für einzelne Spieltage.",
      button: "Mithelfen",
      ziel: "#ehrenamt",
      beispiel: true
    }
  ],

  social: {
    facebook: "https://www.facebook.com/100063457541347",
    instagram: "https://www.instagram.com/fc1931eddersheim/",
    /* Beispielbeitrag im Instagram-Look rechts. Kein echter Beitrag: Text ist Platzhalter, bleibt mit Badge „Beispiel“.
       Bild aus assets/img/<bild>-400/800/1600.webp */
    beitrag: {
      konto: "FC Eddersheim",
      bild: "praesenz-spieltag",
      position: "50% 100%",
      text: "Beispieltext: Hier stünde der Beitrag vom Wochenende, zum Beispiel ein Spielbericht mit Fotos vom Platz."
    },
    /* Meta-Leiste oben rechts im Kopf. Mögliche Namen mit Symbol: Facebook, Instagram, TikTok, YouTube, LinkedIn.
       Leere url = Platzhalter (wird markiert). Weitere Kanäle einfach ergänzen. */
    kanaele: [
      { name: "Facebook",  url: "https://www.facebook.com/100063457541347" },
      { name: "Instagram", url: "https://www.instagram.com/fc1931eddersheim/" }
    ]
  },

  sitemap: [
    { titel: "Verein", links: [
      ["Chronik", "https://www.fc-eddersheim.de/chronik.html"],
      ["Vorstand", "https://www.fc-eddersheim.de/vorstand.html"],
      ["Sportgelände", "https://www.fc-eddersheim.de/sportgelaende.html"],
      ["Mitgliedschaft", "https://www.fc-eddersheim.de/mitgliedschaft.html"]
    ]},
    { titel: "Mannschaften", links: [
      ["1. Mannschaft", "https://www.fc-eddersheim.de/mannschaft_1.html"],
      ["2. Mannschaft", "https://www.fc-eddersheim.de/mannschaft_2.html"],
      ["3. Mannschaft", "https://www.fc-eddersheim.de/mannschaft_3.html"],
      ["Jugend", "https://www.fc-eddersheim.de/spielbetrieb_j.html"]
    ]},
    { titel: "Mitmachen", links: [
      ["Probetraining", "https://www.fc-eddersheim.de/probetraining_j.html"],
      ["Sponsoring", "https://www.fc-eddersheim.de/sponsoren.html"],
      ["Termine", "https://www.fc-eddersheim.de/termine.html"],
      ["Presse", "https://www.fc-eddersheim.de/presse.html"]
    ]}
  ]
};
