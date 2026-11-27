/* Skrypt strony CNC Harbut. Tego pliku nie trzeba zmieniać –
   zdjęcia i linki edytuje się w pliku ustawienia.js */
(function () {
  "use strict";

  /* eslint-disable no-undef */
  var ust = (typeof USTAWIENIA !== "undefined" && USTAWIENIA) || {};
  var zdjecia = ((typeof ZDJECIA !== "undefined" && ZDJECIA) || []).filter(function (z) { return z && z.plik; });

  /* ---------- Menu na telefonie ---------- */
  var menuBtn = document.querySelector(".menu-przycisk");
  var menu = document.getElementById("menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var otwarte = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!otwarte));
      menu.classList.toggle("menu--otwarte", !otwarte);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menuBtn.setAttribute("aria-expanded", "false");
        menu.classList.remove("menu--otwarte");
      }
    });
  }

  /* ---------- Adres ---------- */
  if (ust.adres) {
    document.querySelectorAll("[data-adres]").forEach(function (el) { el.textContent = ust.adres; });
  }
  var adresMapy = ust.adresMapy || ust.adres || "Gronkowska 19, 34-406 Leśnica";
  ["mapa-link", "mapa-rysunek"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(adresMapy);
  });

  /* ---------- Brakujące zdjęcia: pokaż czytelną ramkę ---------- */
  function obsluzBrak(img, tekst) {
    img.addEventListener("error", function () {
      var ramka = document.createElement("span");
      ramka.className = "brak-zdjecia";
      ramka.textContent = tekst || "Brak zdjęcia";
      img.replaceWith(ramka);
    }, { once: true });
  }
  document.querySelectorAll("img[data-zapas]").forEach(function (img) {
    obsluzBrak(img, img.getAttribute("data-zapas"));
    if (img.getAttribute("src") && img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
  });
  var szkic = document.getElementById("projekt-szkic");
  var gotowy = document.getElementById("projekt-gotowy");
  if (szkic) { if (ust.projektSzkic) szkic.src = ust.projektSzkic; else szkic.dispatchEvent(new Event("error")); }
  if (gotowy) { if (ust.projektGotowy) gotowy.src = ust.projektGotowy; else gotowy.dispatchEvent(new Event("error")); }
  var porownanie = document.querySelector(".porownanie");
  if (porownanie) {
    ["contextmenu", "dragstart"].forEach(function (ev) { porownanie.addEventListener(ev, function (e) { e.preventDefault(); }); });
  }

  /* ---------- Ikony ---------- */
  var ikony = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3c.4 2.3 1.9 3.8 4 4v3.2c-1.5 0-2.9-.4-4-1.1V15a6 6 0 1 1-6-6h.5v3.3H10a2.7 2.7 0 1 0 2.7 2.7V3H16z"/></svg>',
    pinterest: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.3 2C6.8 2 4 5.9 4 9.2c0 2 .8 3.7 2.4 4.4.3.1.5 0 .6-.3l.2-1c.1-.3 0-.4-.2-.7-.5-.6-.8-1.3-.8-2.4 0-3.1 2.3-5.8 6-5.8 3.3 0 5.1 2 5.1 4.7 0 3.5-1.6 6.5-3.9 6.5-1.3 0-2.2-1-1.9-2.3.4-1.5 1.1-3.2 1.1-4.3 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.5c-.4 1.9-.1 4.3 0 4.5 0 .1.2.2.3.1.1-.1 1.4-1.8 1.9-3.4l.7-2.8c.4.7 1.4 1.3 2.6 1.3 3.4 0 5.7-3.1 5.7-7.3C20 5 17 2 12.3 2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.4-.7-2.4-1.3-3.3-2.9-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 8.2c-.2-1.6-1-2.6-2.6-2.8C17 5 12 5 12 5s-5 0-7.4.4C3 5.6 2.2 6.6 2 8.2 1.8 9.5 1.8 12 1.8 12s0 2.5.2 3.8c.2 1.6 1 2.6 2.6 2.8C7 19 12 19 12 19s5 0 7.4-.4c1.6-.2 2.4-1.2 2.6-2.8.2-1.3.2-3.8.2-3.8s0-2.5-.2-3.8zM10 15V9l5.2 3L10 15z"/></svg>'
  };

  /* ---------- Galeria ---------- */
  var galeria = document.getElementById("galeria");
  var filtry = document.getElementById("filtry");
  var wiecejBtn = document.getElementById("galeria-pokaz");
  var NA_START = 12;                       // ile zdjęć widać od razu w „Wszystkie”
  var widoczne = zdjecia.slice();
  var kolejnosc = (typeof KATEGORIE !== "undefined" && KATEGORIE) || [];
  var kategorie = kolejnosc.slice();
  zdjecia.forEach(function (z) {
    if (z.kategoria && kategorie.indexOf(z.kategoria) === -1) kategorie.push(z.kategoria);
  });

  function przemieszaj() {                  // „Wszystkie”: po jednym zdjęciu z każdej kategorii na zmianę
    var grupy = kategorie.map(function (k) { return zdjecia.filter(function (z) { return z.kategoria === k; }); });
    var bez = zdjecia.filter(function (z) { return !z.kategoria; });
    var wynik = [], i = 0, dalej = true;
    while (dalej) {
      dalej = false;
      grupy.forEach(function (g) { if (g[i]) { wynik.push(g[i]); dalej = true; } });
      i++;
    }
    return wynik.concat(bez);
  }

  function rysujGalerie(kat, wszystkie) {
    widoczne = kat ? zdjecia.filter(function (z) { return z.kategoria === kat; }) : przemieszaj();
    var ile = (!kat && !wszystkie) ? Math.min(NA_START, widoczne.length) : widoczne.length;
    galeria.innerHTML = "";
    widoczne.slice(0, ile).forEach(function (z, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "galeria__element";
      btn.setAttribute("aria-label", "Powiększ zdjęcie " + (i + 1));
      var img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = (z.kategoria ? z.kategoria + " – " : "") + "realizacja CNC Harbut";
      if (z.w && z.h) { img.width = z.w; img.height = z.h; }
      obsluzBrak(img, z.plik.split("/").pop());
      img.src = z.plik;
      btn.appendChild(img);
      btn.addEventListener("click", function () { otworzPodglad(i); });
      li.appendChild(btn);
      galeria.appendChild(li);
    });
    if (wiecejBtn) {
      wiecejBtn.hidden = ile >= widoczne.length;
      wiecejBtn.textContent = "Pokaż wszystkie zdjęcia (" + widoczne.length + ")";
    }
  }

  if (galeria) {
    if (kategorie.length > 1) {
      [""].concat(kategorie).forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = k || "Wszystkie";
        b.setAttribute("aria-pressed", k ? "false" : "true");
        b.addEventListener("click", function () {
          filtry.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          rysujGalerie(k);
        });
        filtry.appendChild(b);
      });
    }
    if (wiecejBtn) wiecejBtn.addEventListener("click", function () { rysujGalerie("", true); });
    rysujGalerie("");

    var fb = ust.social && ust.social.facebook;
  var pasekFb = document.getElementById("pasek-facebook");
  if (pasekFb && fb) pasekFb.href = fb;
    var wiecej = document.getElementById("galeria-wiecej");
    if (fb && wiecej) {
      var pin = ust.social.pinterest;
      wiecej.innerHTML = 'Więcej realizacji i nowości: <a class="ramka ramka--fb" href="' + fb + '" target="_blank" rel="noopener">' + ikony.facebook + 'Facebook</a>' +
        (pin ? ' <a class="ramka ramka--pin" href="' + pin + '" target="_blank" rel="noopener">' + ikony.pinterest + 'Pinterest</a>' : '');
    }
  }

  /* ---------- Podgląd zdjęcia ---------- */
  var podglad = document.getElementById("podglad");
  var pImg = document.getElementById("podglad-img");
  var pOpis = document.getElementById("podglad-opis");
  var aktualne = 0;

  function pokaz(i) {
    if (!widoczne.length) return;
    aktualne = (i + widoczne.length) % widoczne.length;
    var z = widoczne[aktualne];
    pImg.src = z.duze || z.plik;
    pImg.alt = (z.kategoria ? z.kategoria + " – " : "") + "realizacja CNC Harbut";
    pOpis.textContent = (aktualne + 1) + " / " + widoczne.length;
  }
  function otworzPodglad(i) {
    pokaz(i);
    if (podglad.showModal) podglad.showModal(); else podglad.setAttribute("open", "");
  }
  if (podglad) {
    document.getElementById("podglad-zamknij").addEventListener("click", function () { podglad.close(); });
    document.getElementById("podglad-wstecz").addEventListener("click", function () { pokaz(aktualne - 1); });
    document.getElementById("podglad-dalej").addEventListener("click", function () { pokaz(aktualne + 1); });
    podglad.addEventListener("click", function (e) { if (e.target === podglad) podglad.close(); });
    podglad.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") pokaz(aktualne - 1);
      if (e.key === "ArrowRight") pokaz(aktualne + 1);
    });
  }

  /* ---------- Media społecznościowe ---------- */
  var nazwy = { facebook: "Facebook", tiktok: "TikTok", pinterest: "Pinterest", whatsapp: "WhatsApp", instagram: "Instagram", youtube: "YouTube" };
  var naglowekSoc = document.getElementById("social-naglowek");
  if (naglowekSoc && ust.social) {
    Object.keys(nazwy).forEach(function (k) {
      var url = ust.social[k];
      if (!url) return;
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.className = "ikona ikona--" + k; a.setAttribute("aria-label", nazwy[k]); a.title = nazwy[k];
      a.innerHTML = ikony[k];
      naglowekSoc.appendChild(a);
    });
  }
  ["social-kontakt", "social-stopka"].forEach(function (id) {
    var ul = document.getElementById(id);
    if (!ul || !ust.social) return;
    Object.keys(nazwy).forEach(function (k) {
      var url = ust.social[k];
      if (!url) return;
      var li = document.createElement("li");
      li.innerHTML = '<a href="' + url + '" target="_blank" rel="noopener">' + ikony[k] + '<span>' + nazwy[k] + '</span></a>';
      ul.appendChild(li);
    });
    if (!ul.children.length) ul.remove();
  });

  /* ---------- Przejazd maszyny przy przewijaniu ---------- */
  var cichoRuch = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var svg = document.querySelector(".maszyna");
  var suwnica = document.getElementById("m-suwnica");
  var suwnicaTyl = document.getElementById("m-suwnica-tyl");
  var motywy = svg ? Array.prototype.slice.call(svg.querySelectorAll(".m-motyw")) : [];
  var frezProw = document.querySelector(".prowadnica__frez");
  var rowekProw = document.querySelector(".prowadnica__rowek");

  var cel = 0.08, teraz = 0.08, celStrona = 0, terazStrona = 0, celMapa = 0, terazMapa = 0, ramka = null;
  var mapaSvg = document.querySelector(".mapa-rysunek");
  var trasa = document.getElementById("mp-trasa");
  var auto = document.getElementById("mp-auto");
  var dlTrasy = trasa && trasa.getTotalLength ? trasa.getTotalLength() : 0;
  if (trasa) { trasa.style.strokeDasharray = dlTrasy; }
  function ustawMapa(p) {
    if (!trasa) return;
    trasa.style.strokeDashoffset = (dlTrasy * (1 - p)).toFixed(1);
    var d = dlTrasy * p, a = trasa.getPointAtLength(d), b = trasa.getPointAtLength(Math.min(dlTrasy, d + 2));
    if (d + 2 > dlTrasy) b = { x: a.x + (a.x - trasa.getPointAtLength(d - 2).x), y: a.y + (a.y - trasa.getPointAtLength(d - 2).y) };
    var kat = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    auto.setAttribute("transform", "translate(" + a.x.toFixed(1) + " " + a.y.toFixed(1) + ") rotate(" + kat.toFixed(1) + ")");
    auto.style.opacity = p > 0.995 ? 0 : 1;
    mapaSvg.classList.toggle("na-miejscu", p > 0.995);
  }
  var dx = svg ? +svg.dataset.dx : 0, dy = svg ? +svg.dataset.dy : 0;
  var narzedzie = svg ? +svg.dataset.narzedzie : 0, przejazd = svg ? +svg.dataset.przejazd : 0;

  function ustawMaszyne(t) {
    if (!svg) return;
    var x = dx * t, y = dy * t, tr = "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")";
    suwnica.setAttribute("transform", tr);
    suwnicaTyl.setAttribute("transform", tr);
    var frezX = narzedzie + przejazd * t;              // pozycja freza wzdłuż stołu (mm)
    motywy.forEach(function (m) { m.classList.toggle("m-motyw--gotowy", +m.dataset.x <= frezX + 20); });
  }
  function ustawProwadnice(p) {
    if (!frezProw) return;
    frezProw.style.left = "calc(6px + (100% - 12px) * " + p.toFixed(4) + ")";
    rowekProw.style.width = (p * 100).toFixed(2) + "%";
  }
  function policz() {
    var vh = window.innerHeight;
    if (svg) {
      var r = svg.getBoundingClientRect();
      var p = (vh - r.top) / (vh + r.height);           // 0 = rysunek wchodzi od dołu, 1 = znika u góry
      cel = Math.min(1, Math.max(0, (p - 0.25) / 0.6)) * 0.92 + 0.08;
    }
    if (mapaSvg) {
      var rm = mapaSvg.getBoundingClientRect();
      // 0 gdy mapa wchodzi od dołu ekranu, 1 gdy cała mapa jest już widoczna
      celMapa = Math.min(1, Math.max(0, (vh - rm.top) / (rm.height + vh * 0.12)));
      if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) celMapa = 1;   // koniec strony = dojazd
    }
    var max = document.documentElement.scrollHeight - vh;
    celStrona = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }
  function klatka() {
    teraz += (cel - teraz) * 0.12;
    terazStrona += (celStrona - terazStrona) * 0.2;
    terazMapa += (celMapa - terazMapa) * 0.1;
    if (Math.abs(celMapa - terazMapa) < 0.004) terazMapa = celMapa;
    ustawMapa(terazMapa);
    ustawMaszyne(teraz);
    ustawProwadnice(terazStrona);
    var ruch = Math.abs(cel - teraz) > 0.002 || Math.abs(celStrona - terazStrona) > 0.001 || Math.abs(celMapa - terazMapa) > 0.001;
    if (svg) svg.classList.toggle("w-ruchu", Math.abs(cel - teraz) > 0.004);
    ramka = ruch ? requestAnimationFrame(klatka) : null;
  }
  function naPrzewiniecie() {
    policz();
    if (cichoRuch) { teraz = cel; terazStrona = celStrona; ustawMaszyne(teraz); ustawProwadnice(terazStrona); ustawMapa(1); return; }
    if (!ramka) ramka = requestAnimationFrame(klatka);
  }
  window.addEventListener("scroll", naPrzewiniecie, { passive: true });
  window.addEventListener("resize", naPrzewiniecie);
  policz(); teraz = cel; terazStrona = celStrona; terazMapa = cichoRuch ? 1 : celMapa;
  ustawMaszyne(teraz); ustawProwadnice(terazStrona); ustawMapa(terazMapa);

  /* ---------- Rok w stopce ---------- */
  var rok = document.getElementById("rok");
  if (rok) rok.textContent = new Date().getFullYear();
})();
