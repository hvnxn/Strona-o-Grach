// ===== Dane portalu =====
// Każdy element: [nazwa gry, krótki opis]
const listaGier = [
  ["Minecraft", "Gra survivalowa w otwartym świecie zbudowanym z klocków."],
  ["Cyberpunk 2077", "RPG akcji w klimacie sci-fi, osadzony w mieście Night City."],
  ["The Witcher 3", "Polski RPG o wiedźminie Geralcie szukającym przybranej córki."],
  ["Tetris", "Klasyczna gra logiczna – układaj spadające klocki w linie."],
  ["Terraria", "Dwuwymiarowa przygoda z kopaniem, budowaniem i walką z bossami."],
  ["Portal 2", "Logiczna gra pierwszoosobowa z portalami i świetnym humorem."],
  ["Stardew Valley", "Spokojna symulacja farmy: uprawy, zwierzęta i mieszkańcy wioski."],
  ["Hollow Knight", "Mroczna gra platformowa w pięknie narysowanym świecie owadów."]
];

// Tablica ciekawostek – jedna jest losowana przy każdym odświeżeniu
const listaCiekawostek = [
  "Fun fact: Creeper w Minecrafcie powstał przez przypadek!",
  "Najlepszy build w grze zależy tylko od Ciebie.",
  "Gry to świetny sposób na rozwój kreatywności.",
  "Tetris został stworzony w 1984 roku przez Aleksieja Pażytnowa.",
  "Wiedźmin 3 to jedna z najlepiej ocenianych gier w historii.",
  "Pierwsza gra wideo na świecie, „Tennis for Two”, powstała w 1958 roku."
];

// ===== Funkcje pomocnicze =====
function losujElementTablicy(tablica) {
  const indeks = Math.floor(Math.random() * tablica.length);
  return tablica[indeks];
}

// ===== A. Losowy kolor tła =====
// Losowany jest tylko odcień; jasność i nasycenie są stałe w CSS,
// dzięki czemu tło jest zawsze pastelowe, a tekst czytelny.
function ustawLosowyKolorTla() {
  const odcien = Math.floor(Math.random() * 360);
  document.documentElement.style.setProperty("--odcien", odcien);
}

// ===== B. Wyświetlanie listy kart =====
function wyswietlListeGier() {
  const kontener = document.getElementById("lista-gier");
  kontener.innerHTML = "";

  listaGier.forEach(function (gra) {
    const [nazwa, opis] = gra;

    const kolumna = document.createElement("div");
    kolumna.className = "col-12 col-sm-6 col-lg-3";

    const karta = document.createElement("article");
    karta.className = "karta-gry";

    const inicjal = document.createElement("div");
    inicjal.className = "karta-gry__inicjal";
    inicjal.textContent = nazwa.charAt(0);
    inicjal.setAttribute("aria-hidden", "true");

    const tytul = document.createElement("h3");
    tytul.className = "karta-gry__tytul";
    tytul.textContent = nazwa;

    const opisGry = document.createElement("p");
    opisGry.className = "karta-gry__opis";
    opisGry.textContent = opis;

    karta.append(inicjal, tytul, opisGry);
    kolumna.appendChild(karta);
    kontener.appendChild(kolumna);
  });
}

// ===== E. Losowa ciekawostka =====
function wyswietlLosowaCiekawostke() {
  document.getElementById("ciekawostka-tekst").textContent =
    losujElementTablicy(listaCiekawostek);
}

// ===== D. Logowanie =====
function obsluzLogowanie(zdarzenie) {
  zdarzenie.preventDefault();

  const pole = document.getElementById("pole-login");
  const komunikat = document.getElementById("komunikat-logowania");
  const login = pole.value.trim();

  if (login === "") {
    komunikat.textContent = "Uzupełnij pole formularza – wpisz swoje imię lub login.";
    komunikat.className = "komunikat komunikat--blad";
    pole.focus();
    return;
  }

  komunikat.textContent = "Witaj " + login + "!";
  komunikat.className = "komunikat komunikat--ok";
}

// ===== Start strony =====
document.addEventListener("DOMContentLoaded", function () {
  ustawLosowyKolorTla();
  wyswietlListeGier();
  wyswietlLosowaCiekawostke();

  document.getElementById("rok").textContent = new Date().getFullYear();
  document.getElementById("przycisk-kolor").addEventListener("click", ustawLosowyKolorTla);
  document.getElementById("formularz-logowania").addEventListener("submit", obsluzLogowanie);
});
