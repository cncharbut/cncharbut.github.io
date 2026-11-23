/* =========================================================
   USTAWIENIA STRONY – TEN PLIK MOŻESZ SPOKOJNIE EDYTOWAĆ
   ---------------------------------------------------------
   Zasady:
   - tekst zawsze w cudzysłowie "..."
   - po każdym wpisie przecinek
   - nie usuwaj nawiasów { } [ ]
   ========================================================= */

const USTAWIENIA = {

  /* Adres warsztatu – tak, jak ma być widoczny na stronie */
  adres: "Gronkowska 19, 34-406 Leśnica",
  /* To, co wpisujesz w Mapach Google, żeby znaleźć warsztat
     (najlepiej z miejscowością i kodem pocztowym) */
  adresMapy: "Gronkowska 19, 34-406 Leśnica",

  /* Sekcja „Projekt ze zdjęcia”: szkic i gotowy projekt.
     Wgraj oba pliki do folderu "zdjecia" i wpisz ich nazwy. */
  projektSzkic:  "assets/images/d13064edd739ac667eabca7ba1999f72-600x600.png",
  projektGotowy: "assets/images/owl-512x512.jpg",

  /* Linki do mediów społecznościowych.
     Wklej pełny adres profilu. Puste "" = ikona się nie pokaże. */
  social: {
    facebook:  "https://www.facebook.com/CncHarbut/",
    instagram: "",
    tiktok:    "https://www.tiktok.com/@cncharbut",
    pinterest: "https://pl.pinterest.com/cncharbut/",
    whatsapp:  "https://wa.me/48737808249",
    youtube:   ""
  }
};

/* =========================================================
   GALERIA „REALIZACJE”
   ---------------------------------------------------------
   Każde zdjęcie to jedna linijka:
     { plik: "zdjecia/nazwa.jpg", opis: "Co to jest", kategoria: "Rzeźby 3D" },

   Kategorie (wpisz dokładnie tak samo, z wielkimi literami):
     "Rzeźby 3D"
     "Sosręby i słupy"
     "Oświetlenie"
     "Dekoracje"
     "Meble i płyty"
   Możesz też wpisać nową kategorię – przycisk pojawi się sam.

   Kolejność na stronie = kolejność na tej liście.
   Nazwy plików bez spacji i polskich liter, np. rzezba-orzel.jpg
   ========================================================= */

const ZDJECIA = [
  /* --- NOWE ZDJĘCIA: dopisuj tutaj, np.:
  { plik: "zdjecia/fronty-1.jpg", opis: "Frezowane fronty z MDF", kategoria: "Meble i płyty" },
  --- */

  { plik: "assets/images/img-20230426-170136-edit-24724725116539-1680x3648.jpg", opis: "Rzeźbiony sosrąb z dziewięciornikiem", kategoria: "Sosręby i słupy" },
  { plik: "assets/images/img-20230301-145325-edit-22474700044487-2736x3648.jpg", opis: "Matka Boska rzeźbiona w 3D", kategoria: "Rzeźby 3D" },
  { plik: "assets/images/img-20230301-112521-01-edit-24878824162870-720x1280.jpg", opis: "Głowa niedźwiedzia rzeźbiona w 3D", kategoria: "Rzeźby 3D" },
  { plik: "assets/images/img-20230425-180206-2736x3648.jpg", opis: "Słupy wycinane do podświetlenia", kategoria: "Oświetlenie" },
  { plik: "assets/images/img-20230224-163613-edit-22557290155412-3648x2736.jpg", opis: "Lampa sufitowa z podświetleniem", kategoria: "Oświetlenie" },
  { plik: "assets/images/img-20230405-162612-edit-24822106599337-3648x2736.jpg", opis: "Gacuś ze SpongeBoba, malowany na czarno", kategoria: "Dekoracje" },
];
