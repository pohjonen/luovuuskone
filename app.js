// =========================================
// LUOVUUSKONE — app.js
// Features: challenges, timer, favorites,
// daily challenge, combo mode, Web Audio
// =========================================

// ---- DATA ----
const CHALLENGES = [
  // VISUAALINEN — helppo
  { text: "Piirrä silmät suljettuina.", cat: "visuaalinen", diff: "helppo", tip: "Anna käden liikkua vapaasti." },
  { text: "Tee kollaasi lehdistä, joita löydät kotoa.", cat: "visuaalinen", diff: "helppo", tip: "Värit ja muodot ennen merkitystä." },
  { text: "Valokuvaa 5 asiaa, jotka ovat täsmälleen saman värisiä.", cat: "visuaalinen", diff: "helppo", tip: "Katso ympärillesi uusin silmin." },
  { text: "Piirrä huoneesi ylhäältä päin.", cat: "visuaalinen", diff: "helppo", tip: "Mittasuhteet ei haittaa." },
  { text: "Tee muotokuva perheenjäsenestä 2 minuutissa.", cat: "visuaalinen", diff: "helppo", tip: "Nopeus pakottaa oleellisuuteen." },
  { text: "Luo kuvio käyttäen vain pisteitä.", cat: "visuaalinen", diff: "helppo", tip: "Pointillismi vapautuu!" },
  { text: "Piirrä viimeisin uniesi näkymä.", cat: "visuaalinen", diff: "helppo", tip: "Ei tarvitse olla tarkka muistikuva." },
  { text: "Tee mandala pelkällä kynällä.", cat: "visuaalinen", diff: "helppo", tip: "Aloita keskeltä ja laajene." },
  // VISUAALINEN — haastava
  { text: "Luo teos käyttäen vain kahta kontrastiväriä.", cat: "visuaalinen", diff: "haastava", tip: "Ristiriita on voima." },
  { text: "Valokuvaa abstrakti sarjakuva ilman sanoja.", cat: "visuaalinen", diff: "haastava", tip: "Kolme kuvaa riittää tarinaksi." },
  { text: "Piirrä sama asia viisi kertaa eri tyylissä.", cat: "visuaalinen", diff: "haastava", tip: "Realismi, karikatyyri, abstrakti, geometrinen, lapsekas." },
  { text: "Tee teos, joka muuttuu katsomiskulmasta riippuen.", cat: "visuaalinen", diff: "haastava", tip: "Muotoilu on perspektiivi." },
  { text: "Dokumentoi yksi tunti elämästäsi sarjakuvana.", cat: "visuaalinen", diff: "haastava", tip: "6-8 ruutua riittää." },
  { text: "Luo arkkitehtoninen piirros unelmakodistasi.", cat: "visuaalinen", diff: "haastava", tip: "Pohjapiirros tai julkisivu." },
  // VISUAALINEN — hullu
  { text: "Maalaa varpailla. Vain varpailla.", cat: "visuaalinen", diff: "hullu", tip: "Lattialle sanomalehtiä ensin!" },
  { text: "Tee teos, joka tuhoutuu kun se on valmis.", cat: "visuaalinen", diff: "hullu", tip: "Hiekka, jää, palanut paperi." },
  { text: "Piirrä muotokuva niin, ettei kohde näe mitä piirrät.", cat: "visuaalinen", diff: "hullu", tip: "Salaa, nopea, rehellinen." },
  { text: "Valokuvaa kaupunki niin kuin muukalainen näkisi sen.", cat: "visuaalinen", diff: "hullu", tip: "Mitä paikalliset eivät enää näe?" },

  // KIRJOITTAMINEN — helppo
  { text: "Kirjoita haiku tänään näkemästäsi.", cat: "kirjoittaminen", diff: "helppo", tip: "5-7-5 tavua. Yksinkertaisuus on kauneus." },
  { text: "Kirjoita kirje itsellesi 10 vuotta sitten.", cat: "kirjoittaminen", diff: "helppo", tip: "Mitä olisit halunnut tietää?" },
  { text: "Listaa 10 asiaa, jotka tekevät sinut onnelliseksi.", cat: "kirjoittaminen", diff: "helppo", tip: "Ei suodatusta, kirjoita nopeasti." },
  { text: "Kuvaile päiväsi yhden lauseen runona.", cat: "kirjoittaminen", diff: "helppo", tip: "Yksi lause. Valitse sanat tarkkaan." },
  { text: "Kirjoita tarina, joka alkaa: 'Hän ei uskonut silmiään...'", cat: "kirjoittaminen", diff: "helppo", tip: "Anna juoni syntyä kirjoittaessa." },
  { text: "Kuvaile tuoksua niin, ettet mainitse mitä se on.", cat: "kirjoittaminen", diff: "helppo", tip: "Vertaukset, muistot, tunteet." },
  { text: "Kirjoita sanoin kuva, jonka muistat lapsuudesta.", cat: "kirjoittaminen", diff: "helppo", tip: "Yksityiskohdat tuovat todellisuuden." },
  // KIRJOITTAMINEN — haastava
  { text: "Kirjoita novelli täsmälleen 100 sanalla.", cat: "kirjoittaminen", diff: "haastava", tip: "Laske. Jokainen sana on valinta." },
  { text: "Kirjoita dialogi kahden ihmisen välillä ilman selitystekstejä.", cat: "kirjoittaminen", diff: "haastava", tip: "Puhe paljastaa kaiken." },
  { text: "Kirjoita sama tapahtuma kolmesta eri näkökulmasta.", cat: "kirjoittaminen", diff: "haastava", tip: "Totuus on monikerroksinen." },
  { text: "Kirjoita tarina käänteisessä aikajanassa.", cat: "kirjoittaminen", diff: "haastava", tip: "Loppu on alku." },
  { text: "Kuvaile väri ihmiselle, joka ei ole koskaan nähnyt.", cat: "kirjoittaminen", diff: "haastava", tip: "Aistit, tunteet, lämpötila." },
  // KIRJOITTAMINEN — hullu
  { text: "Kirjoita manifestin tulevaisuuden sivilisaatiolle.", cat: "kirjoittaminen", diff: "hullu", tip: "Mitä heidän täytyy tietää meistä?" },
  { text: "Kirjoita huumoria käyttäen eksistentiaalinen kriisi.", cat: "kirjoittaminen", diff: "hullu", tip: "Tragedia on komedia etäältä katsottuna." },
  { text: "Kirjoita tarina, jossa jokainen lause alkaa eri kirjaimella A:sta Z:aan.", cat: "kirjoittaminen", diff: "hullu", tip: "Aakkosjärjestyksessä. Oikeasti." },

  // AUDIO — helppo
  { text: "Laula melodia ilman sanoja — humise tai lalala.", cat: "audio", diff: "helppo", tip: "Rekisteröi nauhalle. Kuuntele uudelleen." },
  { text: "Tallenna 5 ääntä kotonasi. Mikä tarina syntyy?", cat: "audio", diff: "helppo", tip: "Jääkaappi huminee. Ikkuna kolisee. Elämä soi." },
  { text: "Tee rytmi käsillä ja jaloilla 1 minuutin.", cat: "audio", diff: "helppo", tip: "Kehosi on instrumentti." },
  { text: "Lue ääneen jokin teksti dramaattisesti.", cat: "audio", diff: "helppo", tip: "Ruokalista toimii myös." },
  { text: "Sävellä 8 iskun loop käyttäen vain kehosi ääniä.", cat: "audio", diff: "helppo", tip: "Plop, läpsäys, huokaus, askeleet." },
  // AUDIO — haastava
  { text: "Tee 1 minuutin ambient-äänimaisema kotonasi löydetyistä esineistä.", cat: "audio", diff: "haastava", tip: "Kerrostalon symfonia." },
  { text: "Luo laulu, joka on samanaikaisesti iloinen ja surullinen.", cat: "audio", diff: "haastava", tip: "Dur-sävel, molli-teksti. Tai päinvastoin." },
  { text: "Improvisoi 3 minuutin piano/kitara/ukulele-sävellys.", cat: "audio", diff: "haastava", tip: "Älä mieti. Vain soita." },
  { text: "Tee beatbox-versio suosikkikappaleestasi.", cat: "audio", diff: "haastava", tip: "Tunnistettavuus on tavoite, ei tarkkuus." },
  // AUDIO — hullu
  { text: "Kirjoita oopperaaria päivittäisestä rutiinista.", cat: "audio", diff: "hullu", tip: "Hampaidenpesu on draamaa." },
  { text: "Äänimaisema, joka kuulostaa planeetalta, jota ei ole.", cat: "audio", diff: "hullu", tip: "Vieraita materiaaleja, outoja harmonioita." },
  { text: "Esitä cover-versio kappaleesta tyylissä, johon se ei sovi ollenkaan.", cat: "audio", diff: "hullu", tip: "Death metal lullaby? Jazz heavy metal?" },

  // LIIKE — helppo
  { text: "Tanssi 3 minuuttia satunnaiseen kappaleeseen.", cat: "liike", diff: "helppo", tip: "Kukaan ei katso. Tai katso. Ei väliä." },
  { text: "Kävele ulos ja kiinnitä huomio vain ääniin.", cat: "liike", diff: "helppo", tip: "Sulje silmät hetkeksi turvallisessa paikassa." },
  { text: "Ilmaise tunne vain kehon asennolla.", cat: "liike", diff: "helppo", tip: "Ilman sanoja, ilman kasvoja." },
  { text: "Venyttele kuin näkisit kehosi ensimmäistä kertaa.", cat: "liike", diff: "helppo", tip: "Uteliaisuus ennen suoritusta." },
  { text: "Keksi viisi uutta kättelyn tapaa.", cat: "liike", diff: "helppo", tip: "Mitä kertoo sinusta tapa tervehtiä?" },
  // LIIKE — haastava
  { text: "Koreo 1 minuutin tanssi, joka kertoo jonkin tarinan.", cat: "liike", diff: "haastava", tip: "Alku, käänne, lopetus." },
  { text: "Liiku koko tila läpi ilman, että askelat suoraan.", cat: "liike", diff: "haastava", tip: "Kaaret, kiertotiet, yllätykset." },
  { text: "Opeta kehollesi uusi taito 10 minuutissa.", cat: "liike", diff: "haastava", tip: "Akrobaattinen, rytminen tai koordinaatioharjoitus." },
  { text: "Tee joogasarjasi mutta silmät kiinni.", cat: "liike", diff: "haastava", tip: "Proprioseptio aktivoituu." },
  // LIIKE — hullu
  { text: "Improvisoi tanssi, jossa käytät esineenä tuolia.", cat: "liike", diff: "hullu", tip: "Rekvisiitta muuttaa kaiken." },
  { text: "Kuvaa liikkeellä mitä ajattelet nyt.", cat: "liike", diff: "hullu", tip: "Suora yhteys mielen ja kehon välillä." },
  { text: "Tee flash mob itseksesi julkisessa paikassa.", cat: "liike", diff: "hullu", tip: "Rohkeus on lihas. Treeniä tarvitaan." },

  // AJATTELU — helppo
  { text: "Listaa 20 käyttöä paperiklipiselle.", cat: "ajattelu", diff: "helppo", tip: "Normaali ensin, absurdi sitten, hullu lopuksi." },
  { text: "Mieti: mitä yhteistä on pilvellä ja kirjastolla?", cat: "ajattelu", diff: "helppo", tip: "Analogiat ovat luovuuden ydin." },
  { text: "Keksi tuote, jota maailma ei tiedä tarvitsevansa.", cat: "ajattelu", diff: "helppo", tip: "Post-it keksittiin epäonnistumisesta." },
  { text: "Käy tuttu reitti uudessa järjestyksessä.", cat: "ajattelu", diff: "helppo", tip: "Järjestys muuttaa kokemusta." },
  { text: "Kirjoita kolme kysymystä, joihin ei ole vastausta.", cat: "ajattelu", diff: "helppo", tip: "Oikeat kysymykset ovat taidetta." },
  // AJATTELU — haastava
  { text: "Ratko ongelma, joka on vaivannut sinua viikon. Kirjoita 3 ratkaisua.", cat: "ajattelu", diff: "haastava", tip: "Ensimmäinen on ilmeisin. Kolmas paras." },
  { text: "Suunnittele päivä sellaiselle ihmiselle, joka on täysin vastakohta sinulle.", cat: "ajattelu", diff: "haastava", tip: "Empatiaa laajentamalla." },
  { text: "Mieti miten nykypäivä olisi erilainen ilman sähköä.", cat: "ajattelu", diff: "haastava", tip: "Systemaattinen analyyttinen ajattelu." },
  { text: "Keksi startup-idea, joka ratkaisee ärsyttävimmän arkiongelmasi.", cat: "ajattelu", diff: "haastava", tip: "Paras liikeideasi = oma turhautumisesi." },
  { text: "Suunnittele unelmakaupunki — mitkä kolme asiaa ovat pakollisia?", cat: "ajattelu", diff: "haastava", tip: "Arvot paljastuvat valinnoissa." },
  // AJATTELU — hullu
  { text: "Jos sinulla olisi 24 tuntia ollessasi näkymätön, mitä tekisit?", cat: "ajattelu", diff: "hullu", tip: "Rehellisyys paljastaa enemmän kuin hyveet." },
  { text: "Suunnittele yhteiskunta ilman rahaa.", cat: "ajattelu", diff: "hullu", tip: "Mikä korvaa? Mikä hajoaa? Mikä paranee?" },
  { text: "Keksi uskonto, joka palvoo banaalia arkea.", cat: "ajattelu", diff: "hullu", tip: "Rituaalit: hammaspesu, ruoanlaitto, uni." },
  { text: "Suunnittele syntymäpäiväjuhlat sivilisaatiolle, joka on miljoona vuotta vanha.", cat: "ajattelu", diff: "hullu", tip: "Mitä he juhlistaisivat? Keitä he kutsuvat?" },

  // IMPRO — helppo
  { text: "Puhu 2 minuuttia aiheesta, jonka valitset silmät suljettuina avaamalla sanakirjan.", cat: "impro", diff: "helppo", tip: "Satunnaisuus vapauttaa." },
  { text: "Tee 3 minuutin stand-up monologi viime viikon tapahtumista.", cat: "impro", diff: "helppo", tip: "Kaikki on materiaalia." },
  { text: "Keksi improvisoidusti kolme vaihtoehtoista loppua suosikkielokuvallesi.", cat: "impro", diff: "helppo", tip: "Mitä jos sankari epäonnistui?" },
  { text: "Vastaa puhelimeen hahmona, joka ei ole sinä.", cat: "impro", diff: "helppo", tip: "Seuraavaan puheluun tai harjoittele peilin edessä." },
  { text: "Keksi 5 lempinimeä esineelle, joka on edessäsi.", cat: "impro", diff: "helppo", tip: "Nimeäminen on vallankäyttöä." },
  // IMPRO — haastava
  { text: "Improvisoi 5 minuutin tarinaa, jossa et saa käyttää sanaa 'minä'.", cat: "impro", diff: "haastava", tip: "Kielihaaste avaa uusia reittejä." },
  { text: "Tee kohtaus jossa olet haastattelussa ammatissa, josta et tiedä mitään.", cat: "impro", diff: "haastava", tip: "Luottamus ennen tietoa." },
  { text: "Impro-dialogi kumppanin tai peilin kanssa — sano 'kyllä, ja...' joka lauseen jälkeen.", cat: "impro", diff: "haastava", tip: "Hyväksyminen on impron laki." },
  { text: "Selitä monimutkainen idea (kvanttimekaniikka, rakkaus, ajan suhteellisuus) viisivuotiaalle.", cat: "impro", diff: "haastava", tip: "Yksinkertaistaminen on älyä." },
  // IMPRO — hullu
  { text: "Kierrä naapurustossa ja tee dokumentti ihmisten postilaatikoista.", cat: "impro", diff: "hullu", tip: "Arkinen on rikasta." },
  { text: "Järjestä spontaani puheen pitäminen lemmikille tai kasville.", cat: "impro", diff: "hullu", tip: "Kuuntelijalla ei ole ennakko-odotuksia." },
  { text: "Tee impro-elokuvan traileri elokuvalle, jota ei ole olemassa.", cat: "impro", diff: "hullu", tip: "Genresekoitus: romanttinen thrilleri jossa tähtinä on muurahaisia." },

  // YHDISTÄ — helppo
  { text: "Yhdistä kaksi harrasteesi: mitä syntyy?", cat: "yhdista", diff: "helppo", tip: "Crossover luo uuden kentän." },
  { text: "Kirjoita resepti, jossa ainekset ovat tunteita.", cat: "yhdista", diff: "helppo", tip: "Lisää 2 rkl empatiaa, 1 tl jännitystä..." },
  { text: "Yhdistä kaksi musiikkigenreä: mikä kappaleet syntyvät?", cat: "yhdista", diff: "helppo", tip: "Jazz + hip-hop = ✓. Mitä itse keksit?" },
  { text: "Yhdistä lapsuuden muisto ja nykypäivän ongelma. Mitä opit?", cat: "yhdista", diff: "helppo", tip: "Menneisyys on opettaja." },
  { text: "Sekoita kaksi eri kulttuuria: kuvaile juhlaperinne, joka syntyi.", cat: "yhdista", diff: "helppo", tip: "Hybridit ovat vahvimpia." },
  // YHDISTÄ — haastava
  { text: "Yhdistä tiede ja taide: tee visuaalinen esitys matemaattisesta konseptista.", cat: "yhdista", diff: "haastava", tip: "Fibonacci, fraktaalit, nollateoria." },
  { text: "Yhdistä arkkitehtuuri ja musiikki: suunnittele tila, joka soi.", cat: "yhdista", diff: "haastava", tip: "Muoto tuottaa akustiikan." },
  { text: "Luo menu ravintolaan, jonka teema on jokin taideteos.", cat: "yhdista", diff: "haastava", tip: "Starry Night -illallinen? Guernica-aamiainen?" },
  { text: "Yhdistä perinteinen käsityö ja tekoäly: mikä syntyy?", cat: "yhdista", diff: "haastava", tip: "Vanhan taito + uusi ajattelu." },
  // YHDISTÄ — hullu
  { text: "Keksi urheilulaji, joka yhdistää shakkia ja parkour'ta.", cat: "yhdista", diff: "hullu", tip: "Säännöt, kenttä, pisteet. Ihan oikea laji." },
  { text: "Suunnittele kurssi, joka opettaa filosofiaa kokkaamisen kautta.", cat: "yhdista", diff: "hullu", tip: "Mikä on hyvä elämä? Mikä on hyvä keitto?" },
  { text: "Yhdistä halusin olla lapsena ja mitä olen nyt: keksi ammatti, joka on molemmat.", cat: "yhdista", diff: "hullu", tip: "Palofighter-arkeologi. Ihan mahdollista." },
  { text: "Tee crossover: kaksi suosikkielokuvasi ovat samassa universumissa. Mitä tapahtuu?", cat: "yhdista", diff: "hullu", tip: "Logiikkaa ei vaadita." }
];

// ---- STATE ----
let currentChallenge = null;
let favorites = JSON.parse(localStorage.getItem("luovuuskone_favs") || "[]");
let selectedCat = "all";
let selectedDiff = "all";
let timerInterval = null;
let timerTotal = 300; // 5 min default
let timerRemaining = 300;
let timerRunning = false;
let audioCtx = null;

// ---- DOM ----
const challengeText = document.getElementById("challengeText");
const challengeTip = document.getElementById("challengeTip");
const categoryBadge = document.getElementById("categoryBadge");
const diffIndicator = document.getElementById("diffIndicator");
const starBtn = document.getElementById("starBtn");
const challengeCard = document.getElementById("challengeCard");
const newChallengeBtn = document.getElementById("newChallenge");
const comboBtn = document.getElementById("comboBtn");
const comboSection = document.getElementById("comboSection");
const comboCard1 = document.getElementById("comboCard1");
const comboCard2 = document.getElementById("comboCard2");
const favPanel = document.getElementById("favPanel");
const favList = document.getElementById("favList");
const favCount = document.getElementById("favCount");
const favTotalCount = document.getElementById("favTotalCount");
const favoritesBtn = document.getElementById("favoritesBtn");
const closeFavBtn = document.getElementById("closeFavBtn");
const timerDisplay = document.getElementById("timerDisplay");
const timerBar = document.getElementById("timerBar");
const timerToggle = document.getElementById("timerToggle");
const timerReset = document.getElementById("timerReset");

// ---- CATEGORIES ----
const catLabels = {
  visuaalinen: "Visuaalinen",
  kirjoittaminen: "Kirjoittaminen",
  audio: "Audio",
  liike: "Liike",
  ajattelu: "Ajattelu",
  impro: "Impro",
  yhdista: "Yhdistä"
};
const diffLabels = { helppo: "Helppo", haastava: "Haastava", hullu: "Hullu" };
const diffColors = { helppo: "#2ECC71", haastava: "#F8B88B", hullu: "#E74C3C" };

// ---- FILTER LOGIC ----
function getFiltered() {
  return CHALLENGES.filter(c =>
    (selectedCat === "all" || c.cat === selectedCat) &&
    (selectedDiff === "all" || c.diff === selectedDiff)
  );
}

function getRandom(pool, exclude) {
  const eligible = exclude ? pool.filter(c => c !== exclude) : pool;
  if (!eligible.length) return pool[Math.floor(Math.random() * pool.length)];
  return eligible[Math.floor(Math.random() * eligible.length)];
}

// ---- RENDER CHALLENGE ----
function setDiffIndicator(diff) {
  const dots = { helppo: 1, haastava: 2, hullu: 3 };
  const n = dots[diff] || 1;
  const col = diffColors[diff] || "#2ECC71";
  const label = diffLabels[diff] || diff;
  let html = `<span style="color:${col};margin-right:6px">${label}</span>`;
  for (let i = 0; i < 3; i++) {
    html += `<span class="diff-dot" style="background:${i < n ? col : 'rgba(255,255,255,0.1)'}"></span>`;
  }
  diffIndicator.innerHTML = html;
}

function renderChallenge(c) {
  challengeCard.classList.add("animating");
  setTimeout(() => {
    currentChallenge = c;
    categoryBadge.textContent = catLabels[c.cat] || c.cat;
    challengeText.textContent = c.text;
    challengeTip.textContent = c.tip || "";
    setDiffIndicator(c.diff);
    updateStarBtn();
    challengeCard.classList.remove("animating");
    challengeCard.style.transition = "opacity 0.35s, transform 0.35s";
    challengeCard.style.opacity = "1";
    challengeCard.style.transform = "none";
  }, 220);
  challengeCard.style.opacity = "0";
  challengeCard.style.transform = "translateY(10px) scale(0.98)";
}

// ---- NEW CHALLENGE ----
newChallengeBtn.addEventListener("click", () => {
  const pool = getFiltered();
  if (!pool.length) {
    challengeText.textContent = "Ei haasteita valituilla suodattimilla. Muuta valintoja!";
    return;
  }
  renderChallenge(getRandom(pool, currentChallenge));
  comboSection.style.display = "none";
});

// ---- COMBO ----
comboBtn.addEventListener("click", () => {
  const pool = CHALLENGES;
  const cats = [...new Set(pool.map(c => c.cat))];
  const shuffledCats = cats.sort(() => Math.random() - 0.5);
  const cat1 = shuffledCats[0];
  const cat2 = shuffledCats[1] || shuffledCats[0];
  const c1 = getRandom(pool.filter(c => c.cat === cat1));
  const c2 = getRandom(pool.filter(c => c.cat === cat2 && c !== c1));
  comboCard1.innerHTML = `<div class="fav-item-cat">${catLabels[c1.cat]}</div>${c1.text}`;
  comboCard2.innerHTML = `<div class="fav-item-cat">${catLabels[c2.cat]}</div>${c2.text}`;
  comboSection.style.display = "block";
  comboSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// ---- FILTERS ----
document.getElementById("categoryChips").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll("#categoryChips .chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  selectedCat = chip.dataset.cat;
});

document.getElementById("diffChips").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll("#diffChips .chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  selectedDiff = chip.dataset.diff;
});

// ---- FAVORITES ----
function isFavorite(c) {
  return favorites.some(f => f.text === c.text);
}

function updateStarBtn() {
  if (!currentChallenge) return;
  if (isFavorite(currentChallenge)) {
    starBtn.classList.add("starred");
  } else {
    starBtn.classList.remove("starred");
  }
}

function updateFavCount() {
  const n = favorites.length;
  favCount.textContent = n;
  favCount.style.display = n > 0 ? "flex" : "none";
}

function saveFavorites() {
  localStorage.setItem("luovuuskone_favs", JSON.stringify(favorites));
  updateFavCount();
}

starBtn.addEventListener("click", () => {
  if (!currentChallenge) return;
  if (isFavorite(currentChallenge)) {
    favorites = favorites.filter(f => f.text !== currentChallenge.text);
  } else {
    favorites.push({ ...currentChallenge });
  }
  saveFavorites();
  updateStarBtn();
  renderFavList();
});

function renderFavList() {
  favTotalCount.textContent = `(${favorites.length})`;
  if (!favorites.length) {
    favList.innerHTML = '<p style="color:var(--text-muted);font-size:14px">Ei suosikkeja vielä. Tähditä haasteita!</p>';
    return;
  }
  favList.innerHTML = favorites.map((f, i) => `
    <div class="fav-item">
      <div class="fav-item-content">
        <div class="fav-item-cat">${catLabels[f.cat] || f.cat} · ${diffLabels[f.diff] || f.diff}</div>
        <div class="fav-item-text">${f.text}</div>
      </div>
      <button class="fav-remove" data-i="${i}" title="Poista">✕</button>
    </div>
  `).join("");
  favList.querySelectorAll(".fav-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      favorites.splice(parseInt(btn.dataset.i), 1);
      saveFavorites();
      renderFavList();
      updateStarBtn();
    });
  });
}

favoritesBtn.addEventListener("click", () => {
  renderFavList();
  const showing = favPanel.style.display !== "none";
  favPanel.style.display = showing ? "none" : "block";
  if (!showing) favPanel.scrollIntoView({ behavior: "smooth" });
});

closeFavBtn.addEventListener("click", () => {
  favPanel.style.display = "none";
});

// ---- TIMER ----
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function updateTimerUI() {
  timerDisplay.textContent = formatTime(timerRemaining);
  const pct = timerRemaining / timerTotal;
  timerBar.style.width = (pct * 100) + "%";
  const urgent = timerRemaining <= 30;
  timerDisplay.classList.toggle("urgent", urgent);
  timerBar.classList.toggle("urgent", urgent);
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  timerToggle.textContent = "⏸ Tauko";
  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerUI();
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      timerToggle.textContent = "▶ Käynnistä";
      beepDone();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerToggle.textContent = "▶ Jatka";
}

timerToggle.addEventListener("click", () => {
  if (timerRunning) pauseTimer();
  else startTimer();
});

timerReset.addEventListener("click", () => {
  pauseTimer();
  timerRemaining = timerTotal;
  timerToggle.textContent = "▶ Käynnistä";
  updateTimerUI();
});

document.querySelectorAll(".btn-timer").forEach(btn => {
  btn.addEventListener("click", () => {
    pauseTimer();
    timerTotal = parseInt(btn.dataset.min) * 60;
    timerRemaining = timerTotal;
    updateTimerUI();
    document.querySelectorAll(".btn-timer").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

document.getElementById("timer5").classList.add("active");

// ---- WEB AUDIO BEEP ----
function beepDone() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523, 659, 784, 1047]; // C E G C
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.value = freq;
      osc.type = "sine";
      const start = audioCtx.currentTime + i * 0.18;
      gain.gain.setValueAtTime(0.35, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  } catch (e) { /* silent fallback */ }
}

// Init AudioContext on first user interaction
document.body.addEventListener("click", () => {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
  }
}, { once: true });

// ---- DAILY CHALLENGE ----
function getDailyChallenge() {
  const today = new Date();
  const dayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  let hash = 0;
  for (let i = 0; i < dayStr.length; i++) {
    hash = ((hash << 5) - hash) + dayStr.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % CHALLENGES.length;
  return CHALLENGES[idx];
}

function renderDailyChallenge() {
  const c = getDailyChallenge();
  document.getElementById("dailyCategory").textContent = catLabels[c.cat] || c.cat;
  document.getElementById("dailyText").textContent = c.text;
  document.getElementById("dailyDiff").textContent = `${diffLabels[c.diff] || c.diff} · ${c.tip}`;
}

// ---- INIT ----
updateFavCount();
renderDailyChallenge();
updateTimerUI();

// Auto-show a random challenge on load
const pool = getFiltered();
if (pool.length) renderChallenge(getRandom(pool));
