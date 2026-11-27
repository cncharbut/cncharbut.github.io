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
  projektSzkic:  "zdjecia/szkic.webp",
  projektGotowy: "zdjecia/projekt.webp",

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
   Zakładki galerii (w tej kolejności):                         */
const KATEGORIE = ["Oświetlenie/Lustra", "Dekoracje", "Meble/Drzwi", "Budynki/Wnętrza"];

/* Każde zdjęcie to jedna linijka. Żeby dodać nowe zdjęcie:
   1. wgraj plik do folderu "zdjecia" (np. zdjecia/nowe-drzwi.jpg)
   2. dopisz linijkę na górze listy, np.:
      { plik: "zdjecia/nowe-drzwi.jpg", kategoria: "Meble/Drzwi" },
   Kategorię wpisz dokładnie tak jak wyżej w KATEGORIE.
   Nazwy plików bez spacji i polskich liter.
   (Linijki z „duze”, „w”, „h” to wersje przygotowane automatycznie –
    przy nowych zdjęciach nie trzeba ich dopisywać.)
   ========================================================= */

const ZDJECIA = [
  { plik: "zdjecia/galeria/oswietlenie-01-m.webp", duze: "zdjecia/galeria/oswietlenie-01.webp", kategoria: "Oświetlenie/Lustra", w: 640, h: 480 },
  { plik: "zdjecia/galeria/oswietlenie-02-m.webp", duze: "zdjecia/galeria/oswietlenie-02.webp", kategoria: "Oświetlenie/Lustra", w: 480, h: 640 },
  { plik: "zdjecia/galeria/oswietlenie-03-m.webp", duze: "zdjecia/galeria/oswietlenie-03.webp", kategoria: "Oświetlenie/Lustra", w: 480, h: 640 },
  { plik: "zdjecia/galeria/oswietlenie-04-m.webp", duze: "zdjecia/galeria/oswietlenie-04.webp", kategoria: "Oświetlenie/Lustra", w: 640, h: 478 },
  { plik: "zdjecia/galeria/oswietlenie-05-m.webp", duze: "zdjecia/galeria/oswietlenie-05.webp", kategoria: "Oświetlenie/Lustra", w: 478, h: 640 },
  { plik: "zdjecia/galeria/oswietlenie-06-m.webp", duze: "zdjecia/galeria/oswietlenie-06.webp", kategoria: "Oświetlenie/Lustra", w: 640, h: 478 },
  { plik: "zdjecia/galeria/oswietlenie-07-m.webp", duze: "zdjecia/galeria/oswietlenie-07.webp", kategoria: "Oświetlenie/Lustra", w: 640, h: 480 },
  { plik: "zdjecia/galeria/dekoracje-01-m.webp", duze: "zdjecia/galeria/dekoracje-01.webp", kategoria: "Dekoracje", w: 640, h: 480 },
  { plik: "zdjecia/galeria/dekoracje-02-m.webp", duze: "zdjecia/galeria/dekoracje-02.webp", kategoria: "Dekoracje", w: 478, h: 640 },
  { plik: "zdjecia/galeria/dekoracje-03-m.webp", duze: "zdjecia/galeria/dekoracje-03.webp", kategoria: "Dekoracje", w: 640, h: 478 },
  { plik: "zdjecia/galeria/dekoracje-04-m.webp", duze: "zdjecia/galeria/dekoracje-04.webp", kategoria: "Dekoracje", w: 478, h: 640 },
  { plik: "zdjecia/galeria/dekoracje-05-m.webp", duze: "zdjecia/galeria/dekoracje-05.webp", kategoria: "Dekoracje", w: 480, h: 640 },
  { plik: "zdjecia/galeria/dekoracje-06-m.webp", duze: "zdjecia/galeria/dekoracje-06.webp", kategoria: "Dekoracje", w: 480, h: 640 },
  { plik: "zdjecia/galeria/dekoracje-07-m.webp", duze: "zdjecia/galeria/dekoracje-07.webp", kategoria: "Dekoracje", w: 480, h: 640 },
  { plik: "zdjecia/galeria/dekoracje-08-m.webp", duze: "zdjecia/galeria/dekoracje-08.webp", kategoria: "Dekoracje", w: 480, h: 640 },
  { plik: "zdjecia/galeria/dekoracje-09-m.webp", duze: "zdjecia/galeria/dekoracje-09.webp", kategoria: "Dekoracje", w: 467, h: 640 },
  { plik: "zdjecia/galeria/meble-01-m.webp", duze: "zdjecia/galeria/meble-01.webp", kategoria: "Meble/Drzwi", w: 480, h: 640 },
  { plik: "zdjecia/galeria/meble-02-m.webp", duze: "zdjecia/galeria/meble-02.webp", kategoria: "Meble/Drzwi", w: 478, h: 640 },
  { plik: "zdjecia/galeria/meble-03-m.webp", duze: "zdjecia/galeria/meble-03.webp", kategoria: "Meble/Drzwi", w: 640, h: 478 },
  { plik: "zdjecia/galeria/meble-04-m.webp", duze: "zdjecia/galeria/meble-04.webp", kategoria: "Meble/Drzwi", w: 640, h: 478 },
  { plik: "zdjecia/galeria/meble-05-m.webp", duze: "zdjecia/galeria/meble-05.webp", kategoria: "Meble/Drzwi", w: 299, h: 640 },
  { plik: "zdjecia/galeria/meble-06-m.webp", duze: "zdjecia/galeria/meble-06.webp", kategoria: "Meble/Drzwi", w: 360, h: 640 },
  { plik: "zdjecia/galeria/meble-07-m.webp", duze: "zdjecia/galeria/meble-07.webp", kategoria: "Meble/Drzwi", w: 640, h: 480 },
  { plik: "zdjecia/galeria/meble-08-m.webp", duze: "zdjecia/galeria/meble-08.webp", kategoria: "Meble/Drzwi", w: 640, h: 480 },
  { plik: "zdjecia/galeria/budynki-01-m.webp", duze: "zdjecia/galeria/budynki-01.webp", kategoria: "Budynki/Wnętrza", w: 480, h: 640 },
  { plik: "zdjecia/galeria/budynki-02-m.webp", duze: "zdjecia/galeria/budynki-02.webp", kategoria: "Budynki/Wnętrza", w: 478, h: 640 },
  { plik: "zdjecia/galeria/budynki-03-m.webp", duze: "zdjecia/galeria/budynki-03.webp", kategoria: "Budynki/Wnętrza", w: 478, h: 640 },
  { plik: "zdjecia/galeria/budynki-04-m.webp", duze: "zdjecia/galeria/budynki-04.webp", kategoria: "Budynki/Wnętrza", w: 478, h: 640 },
  { plik: "zdjecia/galeria/budynki-05-m.webp", duze: "zdjecia/galeria/budynki-05.webp", kategoria: "Budynki/Wnętrza", w: 640, h: 478 },
  { plik: "zdjecia/galeria/budynki-06-m.webp", duze: "zdjecia/galeria/budynki-06.webp", kategoria: "Budynki/Wnętrza", w: 640, h: 478 },
  { plik: "zdjecia/galeria/budynki-07-m.webp", duze: "zdjecia/galeria/budynki-07.webp", kategoria: "Budynki/Wnętrza", w: 478, h: 640 },
  { plik: "zdjecia/galeria/budynki-08-m.webp", duze: "zdjecia/galeria/budynki-08.webp", kategoria: "Budynki/Wnętrza", w: 640, h: 398 },
  { plik: "zdjecia/galeria/budynki-09-m.webp", duze: "zdjecia/galeria/budynki-09.webp", kategoria: "Budynki/Wnętrza", w: 480, h: 640 },
  { plik: "zdjecia/galeria/budynki-10-m.webp", duze: "zdjecia/galeria/budynki-10.webp", kategoria: "Budynki/Wnętrza", w: 478, h: 640 },
  { plik: "zdjecia/galeria/budynki-11-m.webp", duze: "zdjecia/galeria/budynki-11.webp", kategoria: "Budynki/Wnętrza", w: 640, h: 480 },
  { plik: "zdjecia/galeria/budynki-12-m.webp", duze: "zdjecia/galeria/budynki-12.webp", kategoria: "Budynki/Wnętrza", w: 640, h: 480 },
];
