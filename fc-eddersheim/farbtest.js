/* Grüntöne testen. Nur aktiv mit ?farbe=1 in der Adresse, z. B. index.html?farbe=1.
   Die Werte überschreiben die Variablen in :root nur im Browser (localStorage), nicht in styles.css.
   Zum Übernehmen: Textfeld im Kasten kopieren und in styles.css unter :root einfügen.
   Vor Veröffentlichung diese Datei und das script-Tag in index.html entfernen. */
(function () {
  if (!new URLSearchParams(location.search).has("farbe")) return;

  var KEY = "fce-gruen-test";
  var VARS = ["--gruen", "--gruen-hell", "--gruen-dunkel", "--gruen-zart"];
  var LABEL = {
    "--gruen": "Vereinsgrün (Buttons, Links auf Hell)",
    "--gruen-hell": "Grün hell (auf Schwarz)",
    "--gruen-dunkel": "Hover",
    "--gruen-zart": "Hinterlegung (eigene Tabellenzeile)"
  };
  var PALETTEN = {
    "Aktuell": { "--gruen": "#2F7C4E", "--gruen-hell": "#70c583", "--gruen-dunkel": "#23603B", "--gruen-zart": "#E3EFE7" },
    "Tiefer": { "--gruen": "#1F5E3A", "--gruen-hell": "#4FA070", "--gruen-dunkel": "#164A2D", "--gruen-zart": "#E1EEE5" },
    "Frischer": { "--gruen": "#3A8A4F", "--gruen-hell": "#6CC08A", "--gruen-dunkel": "#2C6E3D", "--gruen-zart": "#E6F4EA" },
    "Oliv (alte Seite)": { "--gruen": "#657C2A", "--gruen-hell": "#8AA14F", "--gruen-dunkel": "#4B5D1E", "--gruen-zart": "#EEF2DF" }
  };

  function lade() {
    try { return JSON.parse(localStorage.getItem(KEY)) || PALETTEN["Aktuell"]; } catch (e) { return PALETTEN["Aktuell"]; }
  }
  function speichere(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function setze(o) { VARS.forEach(function (v) { document.documentElement.style.setProperty(v, o[v]); }); }

  /* WCAG-Kontrast */
  function kanal(c) { c = c / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function lum(hex) {
    var n = parseInt(hex.slice(1), 16);
    return 0.2126 * kanal(n >> 16 & 255) + 0.7152 * kanal(n >> 8 & 255) + 0.0722 * kanal(n & 255);
  }
  function kontrast(a, b) {
    var l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function gueltig(hex) { return /^#[0-9A-Fa-f]{6}$/.test(hex); }

  var o = lade();
  setze(o);

  var box = document.createElement("div");
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Grüntöne testen");
  box.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9999;width:min(340px,calc(100vw - 24px));max-height:80vh;overflow:auto;background:#fff;color:#222;border:2px solid #222;border-radius:8px;padding:12px;font:14px/1.4 Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)";

  var html = '<strong style="font-size:16px">Grüntöne testen</strong>';
  html += '<div style="margin:8px 0;display:flex;flex-wrap:wrap;gap:6px">';
  Object.keys(PALETTEN).forEach(function (name) {
    html += '<button type="button" data-palette="' + name + '" style="padding:4px 8px;border:1px solid #222;background:#f4f4f4;border-radius:4px;cursor:pointer">' + name + "</button>";
  });
  html += "</div>";
  VARS.forEach(function (v) {
    html += '<div style="margin:8px 0"><label style="display:block;font-weight:700">' + LABEL[v] + "</label>" +
      '<div style="display:flex;gap:8px;align-items:center;margin-top:4px">' +
      '<input type="color" data-var="' + v + '" value="' + o[v] + '" style="width:44px;height:34px;padding:0;border:0">' +
      '<input type="text" data-hex="' + v + '" value="' + o[v] + '" maxlength="7" style="width:90px;font-family:monospace;padding:4px">' +
      '<span data-kontrast="' + v + '" style="font-size:12px"></span></div></div>';
  });
  html += '<button type="button" data-reset="1" style="margin-top:4px;padding:6px 10px;border:1px solid #222;background:#fff;border-radius:4px;cursor:pointer">Auf „Aktuell“ zurücksetzen</button>';
  html += '<label style="display:block;margin-top:12px;font-weight:700">Zum Übernehmen in styles.css unter :root</label>' +
    '<textarea readonly rows="4" style="width:100%;font-family:monospace;font-size:12px;margin-top:4px"></textarea>';
  box.innerHTML = html;
  document.body.appendChild(box);

  var textfeld = box.querySelector("textarea");

  function kontrastAnzeigen() {
    var weiss = "#FFFFFF", schwarz = "#1A1A1A";
    VARS.forEach(function (v) {
      var hex = o[v];
      var s = box.querySelector('[data-kontrast="' + v + '"]');
      if (v === "--gruen-zart" || v === "--gruen-dunkel") {
        s.textContent = "";
        return;
      }
      if (v === "--gruen-hell") {
        s.textContent = "auf Schwarz " + kontrast(hex, schwarz).toFixed(1) + ":1";
      } else {
        s.textContent = "auf Weiß " + kontrast(hex, weiss).toFixed(1) + ":1";
      }
    });
  }

  function aktualisieren() {
    setze(o);
    speichere(o);
    VARS.forEach(function (v) {
      box.querySelector('[data-var="' + v + '"]').value = o[v];
      box.querySelector('[data-hex="' + v + '"]').value = o[v];
    });
    kontrastAnzeigen();
    textfeld.value = ":root {\n" + VARS.map(function (v) { return "  " + v + ": " + o[v] + ";"; }).join("\n") + "\n}";
  }

  box.addEventListener("click", function (e) {
    var p = e.target.getAttribute("data-palette");
    if (p) {
      o = Object.assign({}, PALETTEN[p]);
      aktualisieren();
    }
    if (e.target.getAttribute("data-reset")) {
      o = Object.assign({}, PALETTEN["Aktuell"]);
      aktualisieren();
    }
  });
  box.addEventListener("input", function (e) {
    var v = e.target.getAttribute("data-var") || e.target.getAttribute("data-hex");
    if (!v) return;
    var hex = e.target.value;
    if (!gueltig(hex)) return;
    o[v] = hex.toLowerCase();
    aktualisieren();
  });

  aktualisieren();
})();
