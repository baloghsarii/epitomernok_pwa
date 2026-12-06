// === 1. ALAPADATOK (BME ÉMK - Építéstechnológia és menedzsment specializáció) ===
const PET_NAMES = ["Cukor", "Szerelmem", "Bucifej"];

const LOVE_QUOTES = [
  "Jó reggelt, Bucifej! Ma is eggyel közelebb kerülsz a diplomához. Ügyes leszel!",
  "Hajrá ma is, Szerelmem! Tudom, hogy rengeteget dolgozol érte, nagyon büszke vagyok rád!",
  "Ne felejts el inni egy kis vizet két előadás között, Cukor!",
  "Méghogy nem megy? Te vagy a legokosabb leendő építőmérnök, Bucifej!",
  "Ha megszerzed a következő aláírást vagy teljesítesz egy tárgyat, újabb randi kupon landol a tárcádban, Szerelmem!",
  "Minden egyes teljesített kredit egy újabb tégla a közös jövőnkben, Cukor!"
];

// once: true -> egész életében maximum egyszer sorsolja ki az app
const COUPON_POOL = [
  { title: "Közös bekuckózós filmest", desc: "Te választod a filmet, én hozom a nasit és a takarót." },
  { title: "Séf ajánlata – Ebéd nálam", desc: "Egy általad választott, frissen főzött kedvenc ebéd csak neked." },
  { title: "Édes jutalom", desc: "Elkészítem a kedvenc sütidet, pont úgy, ahogy szereted." },
  { title: "Kávéházas randi", desc: "Egy nyugodt délutáni kávé és süti bárhol, ahová vágysz." },
  { title: "Gyertyafényes éttermi vacsora", desc: "Kiöltözős, telefonmentes este a kedvenc helyünkön." },
  { title: "Naplementés piknik", desc: "Pokróc, finom falatok és egy kis kettesben töltött nyugalom a szabadban." },
  { title: "Közös kirándulás & világmegváltás", desc: "Egész napos kimozdulás a természetbe, minden szervezést én vállalok." },
  { title: "15 perces stresszoldó hátmasszázs", desc: "Kötelező beváltani egy húzósabb vizsgaidőszaki nap után." },
  { title: "„Kívánj bármit” lusta vasárnap", desc: "Reggeli az ágyba, és semmi házimunka vagy tanulás aznapra." },
  { title: "Éjszakai autózás kedvenc zenékkel", desc: "Csak mi ketten, zene és beszélgetés késő estig." },
  { title: "Társasjáték-maraton kettesben", desc: "Elővesszük a kedvenc társasainkat, készítek hozzá valami finom nasit, és indulhat a visszavágó." },
  { title: "Nostalgia Disney-est", desc: "Bekuckózunk a takaró alá, és újranézzük a gyerekkori kedvenc Disney-meséinket." },
  { title: "Állatkerti séta", desc: "Egy nyugodt délutáni séta az állatkertben, sok nevetéssel és közös felfedezéssel." },
  { title: "Tropicarium kaland", desc: "Ráják, cápák és esőerdő – egy különleges délután a víz alatti világban.", once: true },
  { title: "Borozgatás kettesben", desc: "Két pohár finom bor, halk zene és egy hosszú, telefonmentes beszélgetős este." },
  { title: "Színház", desc: "Kiöltözünk és megnézünk egy jó előadást, utána pedig megbeszéljük egy ital mellett." },
  { title: "Mozi", desc: "Nagyvászon, friss popcorn és egy általad választott film kettesben." },
  { title: "Kreatív festős / kézműves délután", desc: "Együtt alkotunk valami maradandót, tehetségtől függetlenül, csak a közös élményért." },
  { title: "Cukrászda-teszt", desc: "Beülünk egy hangulatos cukrászdába, és megkóstoljuk a legszimpatikusabb sütiket." },
  { title: "Szabadulószoba-kihívás", desc: "Összedugjuk a fejünket, és 60 perc alatt kijutunk együtt egy izgalmas pályáról." },
  { title: "1 napos kirándulás: Eger", desc: "Egri vár, hangulatos belváros és egy közös egynapos kiruccanás.", once: true },
  { title: "1 napos kirándulás: Sopron", desc: "Tűztorony, Lővérek és egy egész napos közös városnézés Sopronban.", once: true },
  { title: "1 napos kirándulás: Szeged", desc: "Dóm tér, Tisza-part és egy napfényes kirándulás Szegeden.", once: true },
  { title: "1 napos kirándulás: Keszthely", desc: "Festetics-kastély és balatoni séta egy közös egynapos kiruccanáson.", once: true },
  { title: "1 napos kirándulás: Tihany", desc: "Bencés apátság, levendulás kilátás és balatoni panoráma kettesben.", once: true }
];

// A BME ÉMK tárgygráf képernyőképei alapján 100%-osan pontosított tárgylista
const INITIAL_SUBJECTS = [
  // 1. félév (30 kr - mind teljesítve)
  { id: "geo1", sem: 1, name: "Geodézia I.", credits: 4, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "kem", sem: 1, name: "Építőmérnöki kémia", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "abr", sem: 1, name: "Építőmérnöki ábrázolás", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "cad", sem: 1, name: "Építőmérnöki CAD", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "geol", sem: 1, name: "Geológia", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "stat", sem: 1, name: "A statika és dinamika alapjai", credits: 5, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "mat1", sem: 1, name: "Matematika A1a", credits: 6, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "fiz", sem: 1, name: "Építőmérnöki fizika", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },

  // 2. félév (29 kr - mind teljesítve)
  { id: "geo2", sem: 2, name: "Geodézia II.", credits: 4, status: "completed", prereqs: ["geo1"], parallelPrereqs: [] },
  { id: "epany1", sem: 2, name: "Építőanyagok I.", credits: 4, status: "completed", prereqs: ["kem"], parallelPrereqs: [] },
  { id: "inf", sem: 2, name: "Építőmérnöki informatika", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "magas0", sem: 2, name: "Magasépítéstan alapjai", credits: 3, status: "completed", prereqs: ["abr"], parallelPrereqs: [] },
  { id: "szil", sem: 2, name: "Elemi szilárdságtan", credits: 5, status: "completed", prereqs: ["stat"], parallelPrereqs: [] },
  { id: "hidr1", sem: 2, name: "Hidraulika I.", credits: 4, status: "completed", prereqs: ["fiz"], parallelPrereqs: [] },
  { id: "mat2", sem: 2, name: "Matematika A2a", credits: 6, status: "completed", prereqs: ["mat1"], parallelPrereqs: [] },
  { id: "tesi1", sem: 2, name: "Testnevelés BSc 1/A", credits: 0, status: "completed", prereqs: [], parallelPrereqs: [] },

  // 3. félév (23 kr teljesítve + 8 kr folyamatban)
  { id: "geom", sem: 3, name: "Geodézia mérőgyakorlat", credits: 2, status: "completed", prereqs: ["geo2"], parallelPrereqs: [] },
  { id: "talaj", sem: 3, name: "Talajmechanika", credits: 4, status: "inprogress", prereqs: ["geol"], parallelPrereqs: [] },
  { id: "terinf", sem: 3, name: "Térinformatika", credits: 3, status: "completed", prereqs: ["geo2"], parallelPrereqs: [] },
  { id: "tartmer", sem: 3, name: "Tartószerkezetek méretezésének alapjai", credits: 3, status: "completed", prereqs: ["szil"], parallelPrereqs: [] },
  { id: "vasut", sem: 3, name: "Vasúti pályák", credits: 3, status: "completed", prereqs: ["geo2"], parallelPrereqs: [] },
  { id: "korny", sem: 3, name: "Környezetmérnöki alapok", credits: 2, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "kozm1", sem: 3, name: "Közművek I.", credits: 3, status: "completed", prereqs: ["hidr1"], parallelPrereqs: [] },
  { id: "hidrol1", sem: 3, name: "Hidrológia I.", credits: 3, status: "completed", prereqs: ["hidr1"], parallelPrereqs: [] },
  { id: "mat3", sem: 3, name: "Matematika A3 építőmérnököknek", credits: 4, status: "completed", prereqs: ["mat2"], parallelPrereqs: [] },
  { id: "tesi2", sem: 3, name: "Testnevelés BSc 2/A", credits: 0, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "tstat1", sem: 3, name: "Tartók statikája I.", credits: 4, status: "inprogress", prereqs: ["szil"], parallelPrereqs: [] },

  // 4. félév (14 kr teljesítve + 9 kr folyamatban + 6 kr zárolt)
  { id: "foldm", sem: 4, name: "Földművek", credits: 3, status: "remaining", prereqs: ["talaj"], parallelPrereqs: [] },
  { id: "acel", sem: 4, name: "Acélszerkezetek", credits: 3, status: "inprogress", prereqs: ["tartmer"], parallelPrereqs: [] },
  { id: "vasb", sem: 4, name: "Vasbetonszerkezetek", credits: 4, status: "inprogress", prereqs: ["tartmer"], parallelPrereqs: [] },
  { id: "utak", sem: 4, name: "Utak", credits: 3, status: "completed", prereqs: ["geo2"], parallelPrereqs: [] },
  { id: "vizep", sem: 4, name: "Vízépítés és vízgazdálkodás", credits: 3, status: "completed", prereqs: ["hidrol1"], parallelPrereqs: [] },
  { id: "komm", sem: 4, name: "Építőmérnöki kommunikációs készs.-Bz", credits: 2, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "uzljog", sem: 4, name: "Üzleti jog", credits: 2, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "magas1", sem: 4, name: "Magasépítéstan I.", credits: 4, status: "completed", prereqs: ["magas0"], parallelPrereqs: [] },
  { id: "faszerk", sem: 4, name: "Faszerkezetek", credits: 2, status: "inprogress", prereqs: ["tartmer"], parallelPrereqs: [] },
  { id: "altszil", sem: 4, name: "Általános szilárdságtan", credits: 3, status: "remaining", prereqs: ["tstat1"], parallelPrereqs: [] },

  // 5. félév (8 kr teljesítve + 3 kr folyamatban + 21 kr zárolt)
  { id: "alapoz", sem: 5, name: "Alapozás", credits: 4, status: "remaining", prereqs: ["foldm"], parallelPrereqs: [] },
  { id: "menedzs", sem: 5, name: "Menedzsment és vállalkozásgazdaságtan", credits: 4, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "epany2", sem: 5, name: "Építőanyagok II.", credits: 3, status: "inprogress", prereqs: ["epany1"], parallelPrereqs: [] },
  { id: "magas2", sem: 5, name: "Magasépítéstan II.", credits: 4, status: "completed", prereqs: ["magas1"], parallelPrereqs: [] },
  { id: "aceloszv", sem: 5, name: "Acél- és öszvérszerkezetek", credits: 4, status: "remaining", prereqs: ["acel", "vasb"], parallelPrereqs: [] },
  { id: "vasbfal", sem: 5, name: "Vasbeton- és falszerkezetek", credits: 4, status: "remaining", prereqs: ["vasb", "magas1"], parallelPrereqs: [] },
  { id: "hidak", sem: 5, name: "Hidak és infrastruktúra szerkezetek", credits: 3, status: "remaining", prereqs: ["acel", "vasb"], parallelPrereqs: [] },
  { id: "szerklab", sem: 5, name: "Szerkezet és anyagvizsgáló laborgyakorlat", credits: 2, status: "remaining", prereqs: ["acel", "vasb"], parallelPrereqs: [] },
  { id: "tstat2", sem: 5, name: "Tartók statikája II.", credits: 4, status: "remaining", prereqs: ["mat3", "altszil"], parallelPrereqs: [] },

  // 6. félév (11 kr teljesítve + 19 kr zárolt)
  { id: "mikro", sem: 6, name: "Mikro- és makroökonómia", credits: 4, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "epproj", sem: 6, name: "Építési projektek szervezése", credits: 4, status: "remaining", prereqs: ["magas0", "talaj"], parallelPrereqs: [] },
  { id: "kozetm", sem: 6, name: "Kőzetmechanika", credits: 3, status: "completed", prereqs: ["geol"], parallelPrereqs: [] },
  { id: "foldal", sem: 6, name: "Földalatti műtárgyak, mélyalapozás", credits: 3, status: "remaining", prereqs: ["alapoz"], parallelPrereqs: [] },
  { id: "cad3d", sem: 6, name: "3D szerkezetkonstruálás", credits: 3, status: "remaining", prereqs: ["acel", "vasb"], parallelPrereqs: [] },
  { id: "szerkterv", sem: 6, name: "Szerkezettervezés projektfeladat", credits: 6, status: "remaining", prereqs: ["alapoz", "aceloszv", "vasbfal"], parallelPrereqs: [] },
  { id: "eptech1", sem: 6, name: "Építéstechnológia I.", credits: 4, status: "completed", prereqs: ["magas1"], parallelPrereqs: [] },
  { id: "tobbdim", sem: 6, name: "Többdimenziós projektelemzés", credits: 3, status: "remaining", prereqs: [], parallelPrereqs: ["magas2", "epproj"] },

  // 7. félév (10 kr teljesítve + 21 kr hátralévő)
  { id: "telep", sem: 7, name: "Település- és régiófejlesztés", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "szab1", sem: 7, name: "Szabadon választható 1", credits: 2, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "szab2", sem: 7, name: "Szabadon választható 2", credits: 1, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "szab3", sem: 7, name: "Szabadon választható 3", credits: 1, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "kozig", sem: 7, name: "Közigazgatástan, ingatlan nyilvántartás", credits: 3, status: "completed", prereqs: [], parallelPrereqs: [] },
  { id: "szerkgeo", sem: 7, name: "Szerkezetek geodéziája mérőgyak.", credits: 2, status: "remaining", prereqs: ["geom"], parallelPrereqs: [] },
  { id: "tartdin", sem: 7, name: "Tartók dinamikája", credits: 3, status: "remaining", prereqs: ["mat2", "tstat1"], parallelPrereqs: [] },
  { id: "techgyak", sem: 7, name: "Technikusi gyakorlat", credits: 0, status: "remaining", prereqs: ["aceloszv", "vasbfal"], parallelPrereqs: [] },
  { id: "eptech2", sem: 7, name: "Építéstechnológia II.", credits: 4, status: "remaining", prereqs: ["eptech1"], parallelPrereqs: [] },
  { id: "nagylet", sem: 7, name: "Mérnöki nagylétesítmények megvalósítása", credits: 3, status: "remaining", prereqs: ["epproj"], parallelPrereqs: [] },
  { id: "szerkszerv", sem: 7, name: "Szerkezetek szerelésének szervezése", credits: 3, status: "remaining", prereqs: ["epproj"], parallelPrereqs: [] },
  { id: "magastech", sem: 7, name: "Magasépítési technológia projektfeladat", credits: 6, status: "remaining", prereqs: ["szerkterv", "eptech1", "tobbdim"], parallelPrereqs: [] },

  // 8. félév (21 kr hátralévő)
  { id: "szab4", sem: 8, name: "Szabadon választható 4", credits: 2, status: "remaining", prereqs: [], parallelPrereqs: [] },
  { id: "szab5", sem: 8, name: "Szabadon választható 5", credits: 2, status: "remaining", prereqs: [], parallelPrereqs: [] },
  { id: "szab6", sem: 8, name: "Szabadon választható 6", credits: 2, status: "remaining", prereqs: [], parallelPrereqs: [] },
  { id: "szakd1", sem: 8, name: "Szakdolgozat előkészítő", credits: 5, status: "remaining", prereqs: ["magastech"], parallelPrereqs: [] },
  { id: "szakd2", sem: 8, name: "Szakdolgozat", credits: 10, status: "remaining", prereqs: [], parallelPrereqs: ["szakd1"] }
];

// A feltöltött órarend képről kiolvasott órák
const INITIAL_TIMETABLE = [
  { id: "c1", day: "Hétfő", start: "08:15", end: "10:00", name: "Acélszerkezetek", room: "K-M-79" },
  { id: "c2", day: "Hétfő", start: "10:15", end: "12:00", name: "Építőanyagok II.", room: "MM-MG-MM-2-00" },
  { id: "c3", day: "Hétfő", start: "12:15", end: "14:00", name: "Tartók statikája I.", room: "K-M-79" },
  { id: "c4", day: "Szerda", start: "10:15", end: "12:00", name: "Talajmechanika", room: "K-M-21" },
  { id: "c5", day: "Csütörtök", start: "08:15", end: "10:00", name: "Vasbetonszerkezetek", room: "K-M-79" },
  { id: "c6", day: "Csütörtök", start: "10:15", end: "12:00", name: "Tartók statikája I.", room: "K-M-79" },
  { id: "c7", day: "Péntek", start: "12:15", end: "14:00", name: "Acélszerkezetek", room: "K-M-79" }
];

const STORAGE_KEY = "bme_emk_pwa_state_v2";

let state = loadState();
let currentFilter = "all";
let openReqSubjectIds = new Set();
let pendingDecisionSubjectId = null;

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (!parsed.couponHistory) parsed.couponHistory = { usedOnce: [], roundDrawn: [] };
    return parsed;
  }

  return {
    activeSemester: "2026/27/1",
    semesters: {
      "2026/27/1": {
        timetable: INITIAL_TIMETABLE,
        exams: []
      }
    },
    subjects: INITIAL_SUBJECTS,
    couponHistory: {
      usedOnce: [],
      roundDrawn: ["Kávéházas randi"]
    },
    coupons: [
      {
        id: "welcome-coupon",
        title: "Kávéházas randi",
        desc: "Üdvözlő kupon az app indulásához – váltsd be bármikor!",
        redeemed: false,
        wonAt: "Karácsonyi ajándék"
      }
    ]
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// === 2. INICIALIZÁLÁS ÉS NAVIGÁCIÓ ===
document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  setupNavigation();
  setupFilters();
  setupForms();
  renderAll();
  scheduleLocalReminders();
});

function setupNavigation() {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
  document.getElementById(`tab-${tabName}`).classList.add("active");
  document.querySelector(`.nav-item[data-tab="${tabName}"]`).classList.add("active");
}

function renderAll() {
  renderHeaderAndDashboard();
  renderGraph();
  renderScheduleAndExams();
  renderCoupons();
}

// === 3. KEZDŐLAP ÉS FÉLÉVVÁLTÁS ===
function renderHeaderAndDashboard() {
  const pet = PET_NAMES[new Date().getDate() % PET_NAMES.length];
  document.getElementById("greeting-title").textContent = `Szia, ${pet}!`;

  const quoteIdx = (new Date().getHours() + new Date().getDate()) % LOVE_QUOTES.length;
  document.getElementById("love-quote").textContent = LOVE_QUOTES[quoteIdx];

  const sel = document.getElementById("semester-selector");
  sel.innerHTML = Object.keys(state.semesters)
    .map(s => `<option value="${s}" ${s === state.activeSemester ? "selected" : ""}>${s}</option>`)
    .join("");

  const completedCr = state.subjects.filter(s => s.status === "completed").reduce((a, b) => a + b.credits, 0);
  const inprogCr = state.subjects.filter(s => s.status === "inprogress").reduce((a, b) => a + b.credits, 0);
  const remCr = Math.max(0, 240 - completedCr - inprogCr);
  const estSem = Math.max(1, Math.ceil(remCr / 28));

  document.getElementById("stat-completed").textContent = `${completedCr} / 240`;
  document.getElementById("progress-completed").style.width = `${Math.min(100, (completedCr / 240) * 100)}%`;
  document.getElementById("stat-inprogress").textContent = `${inprogCr} kr`;
  document.getElementById("stat-remaining").textContent = `Hátra van: ${remCr} kr (~${estSem} félév)`;

  const curSemData = state.semesters[state.activeSemester];
  const dayOrder = { "Hétfő": 1, "Kedd": 2, "Szerda": 3, "Csütörtök": 4, "Péntek": 5, "Szombat": 6, "Vasárnap": 7 };
  const now = new Date();
  const currentDayNum = now.getDay() === 0 ? 7 : now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const sortedClasses = [...curSemData.timetable].sort((a, b) => {
    const dDiff = (dayOrder[a.day] || 8) - (dayOrder[b.day] || 8);
    if (dDiff !== 0) return dDiff;
    return a.start.localeCompare(b.start);
  });

  let nextClass = sortedClasses.find(c => {
    const cDay = dayOrder[c.day] || 8;
    const [h, m] = c.start.split(":").map(Number);
    const cStartMinutes = h * 60 + m;
    return cDay > currentDayNum || (cDay === currentDayNum && cStartMinutes > currentMinutes);
  });

  if (!nextClass && sortedClasses.length > 0) {
    nextClass = sortedClasses[0];
  }

  if (nextClass) {
    document.getElementById("next-class-day").textContent = nextClass.day;
    document.getElementById("next-class-box").innerHTML = `
      <strong>${nextClass.name}</strong>
      <span>${nextClass.start} – ${nextClass.end} • Terem: ${nextClass.room}</span>
    `;
  } else {
    document.getElementById("next-class-day").textContent = "Szabad";
    document.getElementById("next-class-box").innerHTML = `<strong>Nincs rögzített óra</strong><span>Töltsd fel a Neptun .ics fájlt!</span>`;
  }

  const dashExams = document.getElementById("dashboard-exams");
  const openExams = curSemData.exams
    .filter(e => !e.passed)
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));

  if (openExams.length === 0) {
    dashExams.innerHTML = `<p class="muted-text">Még nincs rögzített ZH vagy vizsga ebben a félévben.</p>`;
  } else {
    dashExams.innerHTML = openExams.slice(0, 3).map(e => `
      <div class="list-row">
        <div>
          <strong>${e.subject} (${e.type})</strong>
          <span>${formatDateTime(e.datetime)} ${e.maxPts ? `• Max: ${e.maxPts} pont` : ""}</span>
        </div>
        <button class="btn-pass" onclick="completeExam('${e.id}')">Megvan! ✓</button>
      </div>
    `).join("");
  }
}

// === 4. TÁRGYGRÁF ÉS ELŐKÖVETELMÉNYEK ===
function isSubjectUnlocked(subj) {
  const strongOk = (subj.prereqs || []).every(pid => {
    const p = state.subjects.find(x => x.id === pid);
    return p && p.status === "completed";
  });
  const parallelOk = (subj.parallelPrereqs || []).every(pid => {
    const p = state.subjects.find(x => x.id === pid);
    return p && (p.status === "completed" || p.status === "inprogress");
  });
  return strongOk && parallelOk;
}

function setupFilters() {
  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentFilter = chip.dataset.filter;
      renderGraph();
    });
  });
}

function renderGraph() {
  const container = document.getElementById("curriculum-container");
  container.innerHTML = "";

  for (let sem = 1; sem <= 8; sem++) {
    const semSubjects = state.subjects.filter(s => {
      if (s.sem !== sem) return false;
      const unlocked = isSubjectUnlocked(s);
      if (currentFilter === "completed") return s.status === "completed";
      if (currentFilter === "inprogress") return s.status === "inprogress";
      if (currentFilter === "available") return s.status === "remaining" && unlocked;
      if (currentFilter === "locked") return s.status === "remaining" && !unlocked;
      return true;
    });

    if (semSubjects.length === 0) continue;

    const group = document.createElement("div");
    group.className = "semester-group";
    group.innerHTML = `<div class="semester-title">${sem}. mintatantervi félév</div>`;

    semSubjects.forEach(s => {
      const unlocked = isSubjectUnlocked(s);
      let visualClass = s.status;
      let badgeText = "Teljesítve ✓";
      let isInteractive = false;

      if (s.status === "inprogress") {
        badgeText = "Folyamatban";
        isInteractive = true;
      } else if (s.status === "remaining") {
        visualClass = unlocked ? "available" : "locked";
        badgeText = unlocked ? "Felvehető" : "Zárolt";
        isInteractive = unlocked;
      }

      const strongNames = (s.prereqs || [])
        .map(pid => state.subjects.find(x => x.id === pid)?.name)
        .filter(Boolean);
      const parallelNames = (s.parallelPrereqs || [])
        .map(pid => {
          const name = state.subjects.find(x => x.id === pid)?.name;
          return name ? `${name} (párhuzamosan is)` : null;
        })
        .filter(Boolean);

      const allPrereqText = [...strongNames, ...parallelNames].join(", ");

      const item = document.createElement("div");
      item.className = `subject-item ${visualClass}`;
      item.style.cursor = isInteractive ? "pointer" : "default";
      item.innerHTML = `
        <div>
          <div class="subject-name">${s.name}</div>
          <div class="subject-meta">${s.credits} kredit ${allPrereqText ? `• Előköv.: ${allPrereqText}` : ""}</div>
        </div>
        <span class="status-badge">${badgeText}</span>
      `;
      if (isInteractive) {
        item.addEventListener("click", () => handleSubjectClick(s.id));
      }
      group.appendChild(item);
    });

    container.appendChild(group);
  }
}

function handleSubjectClick(id) {
  const subj = state.subjects.find(s => s.id === id);
  if (!subj) return;

  if (subj.status === "completed") return;

  if (subj.status === "remaining") {
    if (!isSubjectUnlocked(subj)) return;
    if (!confirm(`Biztosan felveszed a(z) "${subj.name}" tárgyat a folyamatban lévő tárgyak közé?`)) {
      return;
    }
    subj.status = "inprogress";
    saveState();
    renderAll();
  } else if (subj.status === "inprogress") {
    pendingDecisionSubjectId = id;
    document.getElementById("decision-subject-title").textContent = subj.name;
    document.getElementById("subject-decision-modal").classList.remove("hidden");
  }
}

function closeDecisionModal() {
  pendingDecisionSubjectId = null;
  document.getElementById("subject-decision-modal").classList.add("hidden");
}

function confirmSubjectDecision(outcome) {
  const subj = state.subjects.find(s => s.id === pendingDecisionSubjectId);
  closeDecisionModal();
  if (!subj) return;

  if (outcome === "passed") {
    subj.status = "completed";
    delete subj.req;
    openReqSubjectIds.delete(subj.id);
    grantRandomCoupon(`Tárgy teljesítve: ${subj.name}`);
  } else if (outcome === "failed") {
    subj.status = "remaining";
    delete subj.req;
    openReqSubjectIds.delete(subj.id);
  }

  saveState();
  renderAll();
}

// === 5. ÓRAREND, .ICS IMPORT ÉS ZH KEZELŐ ===
function setupForms() {
  document.getElementById("semester-selector").addEventListener("change", e => {
    state.activeSemester = e.target.value;
    saveState();
    renderAll();
  });

  document.getElementById("new-semester-btn").addEventListener("click", () => {
    const newName = prompt("Add meg az új félév nevét (pl. 2026/27/2):", "2026/27/2");
    if (!newName) return;
    if (!state.semesters[newName]) {
      state.semesters[newName] = { timetable: [], exams: [] };
    }
    state.activeSemester = newName;
    saveState();
    renderAll();
    alert(`Új félév (${newName}) létrehozva! Most feltöltheted az új Neptun .ics órarendet.`);
  });

  document.getElementById("export-backup-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    downloadBlob(blob, `bme-tervrajz-mentes-${state.activeSemester.replace(/\//g, "-")}.json`);
  });

  document.getElementById("ics-input").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseNeptunICS(text);
    if (parsed.length > 0) {
      state.semesters[state.activeSemester].timetable = parsed;
      saveState();
      renderAll();
      alert(`${parsed.length} óra sikeresen importálva a Neptun fájlból!`);
    } else {
      alert("Nem találtam kiolvasható órákat a fájlban.");
    }
  });

  document.getElementById("add-class-toggle").addEventListener("click", () => {
    document.getElementById("add-class-form").classList.toggle("hidden");
  });

  document.getElementById("add-class-form").addEventListener("submit", e => {
    e.preventDefault();
    state.semesters[state.activeSemester].timetable.push({
      id: "c-" + Date.now(),
      day: document.getElementById("class-day").value,
      name: document.getElementById("class-name").value.trim(),
      start: document.getElementById("class-start").value,
      end: document.getElementById("class-end").value,
      room: document.getElementById("class-room").value.trim()
    });
    e.target.reset();
    e.target.classList.add("hidden");
    saveState();
    renderAll();
  });

  document.getElementById("exam-subject").addEventListener("change", e => {
    const customInput = document.getElementById("exam-subject-custom");
    if (!customInput) return;
    if (e.target.value === "__custom__") {
      customInput.classList.remove("hidden");
      customInput.required = true;
      customInput.focus();
    } else {
      customInput.classList.add("hidden");
      customInput.required = false;
      customInput.value = "";
    }
  });

  document.getElementById("exam-form").addEventListener("submit", e => {
    e.preventDefault();
    const selectedVal = document.getElementById("exam-subject").value;
    const customInput = document.getElementById("exam-subject-custom");
    const subjectName = selectedVal === "__custom__" && customInput
      ? customInput.value.trim()
      : selectedVal;

    if (!subjectName) return;

    state.semesters[state.activeSemester].exams.push({
      id: "ex-" + Date.now(),
      subject: subjectName,
      type: document.getElementById("exam-type").value,
      maxPts: document.getElementById("exam-max-pts").value,
      datetime: document.getElementById("exam-datetime").value,
      room: document.getElementById("exam-room").value.trim(),
      passed: false
    });
    e.target.reset();
    if (customInput) customInput.classList.add("hidden");
    saveState();
    renderAll();
    scheduleLocalReminders();
  });

  document.getElementById("export-exams-ics").addEventListener("click", exportExamsToICS);

  document.getElementById("notif-btn").addEventListener("click", async () => {
    if (!("Notification" in window)) {
      alert("Ez a böngésző nem támogatja a push értesítéseket. Előbb tedd ki a Főképernyőre!");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      new Notification("Szia, Bucifej! ❤️", {
        body: "Az értesítések bekapcsolva! Órák és ZH-k előtt szólni fogok."
      });
    }
  });
}

function parseNeptunICS(icsText) {
  const events = icsText.split("BEGIN:VEVENT").slice(1);
  const dayMap = ["Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"];
  const results = [];
  const seen = new Set();

  events.forEach((ev, idx) => {
    const summaryMatch = ev.match(/SUMMARY:(.*)/);
    const locationMatch = ev.match(/LOCATION:(.*)/);
    const dtStartMatch = ev.match(/DTSTART(?:;[^:]*)?:(\d{8}T\d{6})/);
    const dtEndMatch = ev.match(/DTEND(?:;[^:]*)?:(\d{8}T\d{6})/);

    if (summaryMatch && dtStartMatch) {
      const name = summaryMatch[1].trim();
      const room = locationMatch ? locationMatch[1].trim() : "Ismeretlen terem";
      const s = dtStartMatch[1];
      const dateObj = new Date(
        Number(s.slice(0, 4)),
        Number(s.slice(4, 6)) - 1,
        Number(s.slice(6, 8)),
        Number(s.slice(9, 11)),
        Number(s.slice(11, 13))
      );
      const day = dayMap[dateObj.getDay()];
      const start = `${s.slice(9, 11)}:${s.slice(11, 13)}`;
      const end = dtEndMatch ? `${dtEndMatch[1].slice(9, 11)}:${dtEndMatch[1].slice(11, 13)}` : "";
      const key = `${day}-${start}-${name}`;

      if (!seen.has(key)) {
        seen.add(key);
        results.push({ id: `ics-${idx}`, day, start, end, name, room });
      }
    }
  });

  return results;
}

function renderScheduleAndExams() {
  const cur = state.semesters[state.activeSemester];

  const subjectSelect = document.getElementById("exam-subject");
  if (subjectSelect && subjectSelect.tagName === "SELECT") {
    const inprogSubjects = state.subjects.filter(s => s.status === "inprogress");
    subjectSelect.innerHTML = [
      `<option value="" disabled selected>Válassz folyamatban lévő tárgyat...</option>`,
      ...inprogSubjects.map(s => `<option value="${s.name}">${s.name}</option>`),
      `<option value="__custom__">+ Egyéb tárgy beírása...</option>`
    ].join("");
  }

  // Hétfő - Péntek napi blokkok
  const ttList = document.getElementById("timetable-list");
  const weekdays = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek"];

  ttList.innerHTML = weekdays.map(dayName => {
    const dayClasses = cur.timetable
      .filter(c => c.day === dayName)
      .sort((a, b) => a.start.localeCompare(b.start));

    const bodyHtml = dayClasses.length === 0
      ? `<div class="rest-day-pill">Pihenőnap 💤</div>`
      : dayClasses.map(c => `
          <div class="list-row">
            <div>
              <strong>${c.name}</strong>
              <span>${c.start} – ${c.end} • ${c.room}</span>
            </div>
            <button class="btn-del" onclick="deleteClass('${c.id}')">✕</button>
          </div>
        `).join("");

    return `
      <div class="day-block">
        <div class="day-block-title">${dayName}</div>
        ${bodyHtml}
      </div>
    `;
  }).join("");

  // ZH-k, Vizsgák időrendben
  const exList = document.getElementById("exams-list");
  if (cur.exams.length === 0) {
    exList.innerHTML = `<p class="muted-text">Nincs felvett számonkérés.</p>`;
  } else {
    const sortedExams = [...cur.exams].sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
    exList.innerHTML = sortedExams.map(e => `
      <div class="list-row">
        <div>
          <strong>${e.subject} – ${e.type} ${e.passed ? "✅" : ""}</strong>
          <span>${formatDateTime(e.datetime)} ${e.room ? `• ${e.room}` : ""} ${e.maxPts ? `• ${e.maxPts} pont` : ""}</span>
        </div>
        <div class="exam-actions">
          ${!e.passed ? `<button class="btn-pass" onclick="completeExam('${e.id}')">Sikeres!</button>` : ""}
          <button class="btn-del" onclick="deleteExam('${e.id}')">✕</button>
        </div>
      </div>
    `).join("");
  }

  renderSubjectRequirements();
}

function deleteClass(id) {
  const cur = state.semesters[state.activeSemester];
  cur.timetable = cur.timetable.filter(c => c.id !== id);
  saveState();
  renderAll();
}

function deleteExam(id) {
  const cur = state.semesters[state.activeSemester];
  cur.exams = cur.exams.filter(e => e.id !== id);
  saveState();
  renderAll();
}

function completeExam(id) {
  const cur = state.semesters[state.activeSemester];
  const exam = cur.exams.find(e => e.id === id);
  if (!exam || exam.passed) return;
  exam.passed = true;
  saveState();
  renderAll();
}

function exportExamsToICS() {
  const exams = state.semesters[state.activeSemester].exams;
  if (exams.length === 0) {
    alert("Előbb vegyél fel legalább egy ZH-t vagy vizsgát!");
    return;
  }

  let ics = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//BME EMK Tervrajz//HU\n";
  exams.forEach(e => {
    const dt = e.datetime.replace(/[-:]/g, "") + "00";
    ics += "BEGIN:VEVENT\n";
    ics += `SUMMARY:${e.subject} (${e.type})${e.maxPts ? ` - ${e.maxPts} pont` : ""}\n`;
    ics += `DTSTART:${dt}\n`;
    ics += `LOCATION:${e.room || "BME"}\n`;
    ics += `DESCRIPTION:Sok sikert, Szerelmem! Ügyes leszel! ❤️\n`;
    ics += "BEGIN:VALARM\nTRIGGER:-PT60M\nACTION:DISPLAY\nDESCRIPTION:1 óra múlva kezdődik! Hajrá, Bucifej!\nEND:VALARM\n";
    ics += "END:VEVENT\n";
  });
  ics += "END:VCALENDAR";

  downloadBlob(new Blob([ics], { type: "text/calendar" }), "bme-zh-vizsgak.ics");
}

// === 6. RANDI KUPONOK (ISMÉTLÉSMENTES KÖRSORSOLÁS + EGYSZERI PROGRAMOK) ===
function grantRandomCoupon(sourceLabel) {
  if (!state.couponHistory) {
    state.couponHistory = { usedOnce: [], roundDrawn: [] };
  }

  const usedOnceSet = new Set(state.couponHistory.usedOnce || []);
  const roundDrawnSet = new Set(state.couponHistory.roundDrawn || []);

  const eligible = COUPON_POOL.filter(c => !(c.once && usedOnceSet.has(c.title)));
  let candidates = eligible.filter(c => !roundDrawnSet.has(c.title));

  if (candidates.length === 0) {
    state.couponHistory.roundDrawn = [];
    candidates = eligible;
  }

  const pick = candidates[Math.floor(Math.random() * candidates.length)];

  if (pick.once) {
    state.couponHistory.usedOnce.push(pick.title);
  }
  state.couponHistory.roundDrawn.push(pick.title);

  state.coupons.unshift({
    id: "cp-" + Date.now(),
    title: pick.title,
    desc: pick.desc,
    redeemed: false,
    wonAt: sourceLabel
  });

  document.getElementById("won-coupon-title").textContent = pick.title;
  document.getElementById("reward-modal").classList.remove("hidden");
}

function closeRewardModal() {
  document.getElementById("reward-modal").classList.add("hidden");
}

function renderCoupons() {
  const activeCount = state.coupons.filter(c => !c.redeemed).length;
  document.getElementById("available-coupons-count").textContent = `${activeCount} db`;

  const list = document.getElementById("coupons-list");
  list.innerHTML = state.coupons.map(c => `
    <div class="coupon-card ${c.redeemed ? "redeemed" : ""}">
      <div>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <p><small>Nyeremény forrása: ${c.wonAt}</small></p>
      </div>
      ${
        c.redeemed
          ? `<span class="status-badge">Beváltva ❤️</span>`
          : `<button class="redeem-btn" onclick="redeemCoupon('${c.id}')">Beváltom</button>`
      }
    </div>
  `).join("");
}

function redeemCoupon(id) {
  const cp = state.coupons.find(c => c.id === id);
  if (!cp) return;
  if (confirm(`Biztosan beváltod most ezt a kupont: "${cp.title}"? Mutasd meg a képernyőt a barátnődnek! ❤️`)) {
    cp.redeemed = true;
    saveState();
    renderCoupons();
  }
}

// === 7. SEGÉDFÜGGVÉNYEK ÉS ÉRTESÍTÉSEK ===
function formatDateTime(dtStr) {
  if (!dtStr) return "";
  const d = new Date(dtStr);
  return d.toLocaleString("hu-HU", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function scheduleLocalReminders() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const exams = state.semesters[state.activeSemester].exams.filter(e => !e.passed);
  exams.forEach(e => {
    const triggerTime = new Date(e.datetime).getTime() - 30 * 60 * 1000;
    const delay = triggerTime - Date.now();
    if (delay > 0 && delay < 24 * 60 * 60 * 1000) {
      setTimeout(() => {
        new Notification(`Sok sikert, Szerelmem! ❤️`, {
          body: `30 perc múlva kezdődik: ${e.subject} (${e.type}). Nagyon ügyes leszel, Bucifej!`
        });
      }, delay);
    }
  });
}

// === 8. FÉLÉVES TÁRGYKÖVETELMÉNYEK ÉS PONTSZÁMÍTÁS ===
function toggleReqCard(subjId) {
  if (openReqSubjectIds.has(subjId)) {
    openReqSubjectIds.delete(subjId);
  } else {
    openReqSubjectIds.add(subjId);
  }
  renderSubjectRequirements();
}

function isSignatureMet(req) {
  if (!req || !req.type) return false;
  const entries = req.entries || [];
  const scoredEntries = entries.filter(e => e.earned !== null && e.earned !== "" && !isNaN(Number(e.earned)));
  const totalEarned = scoredEntries.reduce((sum, e) => sum + Number(e.earned), 0);

  if (req.type === "exam_sig") {
    const min = Number(req.minPts || 0);
    return min > 0 && totalEarned >= min;
  }
  if (req.type === "threshold_exam") {
    const reqCount = Number(req.reqCount || 1);
    const minPct = Number(req.minPct || 50);
    const passedCount = scoredEntries.filter(e => {
      const max = Number(e.max || 100);
      return max > 0 && (Number(e.earned) / max) * 100 >= minPct;
    }).length;
    return passedCount >= reqCount;
  }
  return false;
}

function isExamPassed(req) {
  if (!req || !req.exam) return false;
  const ex = req.exam;
  const hasEarned = ex.earned !== null && ex.earned !== "" && !isNaN(Number(ex.earned));
  const max = Number(ex.max || 0);
  const minPct = Number(ex.minPct || 0);
  if (!hasEarned || max <= 0) return false;
  const pct = (Number(ex.earned) / max) * 100;
  return pct >= minPct;
}

function getReqSummary(req) {
  if (!req || !req.type || req.type === "none") {
    return { text: "Nincs beállítva", done: false };
  }
  const entries = req.entries || [];
  const scoredEntries = entries.filter(e => e.earned !== null && e.earned !== "" && !isNaN(Number(e.earned)));
  const totalEarned = scoredEntries.reduce((sum, e) => sum + Number(e.earned), 0);

  if (req.type === "exam_sig") {
    const min = Number(req.minPts || 0);
    const sigDone = min > 0 && totalEarned >= min;
    if (sigDone && isExamPassed(req)) {
      const pct = Math.round((Number(req.exam.earned) / Number(req.exam.max)) * 100);
      return { text: `Vizsga sikeres (${pct}%) ✓`, done: true };
    }
    return {
      text: sigDone ? `Aláírás megvan (${totalEarned}/${min} p) ✓` : `Aláírás: ${totalEarned} / ${min} p`,
      done: sigDone
    };
  }

  if (req.type === "threshold_exam") {
    const reqCount = Number(req.reqCount || 1);
    const minPct = Number(req.minPct || 50);
    const passedCount = scoredEntries.filter(e => {
      const max = Number(e.max || 100);
      return max > 0 && (Number(e.earned) / max) * 100 >= minPct;
    }).length;
    const sigDone = passedCount >= reqCount;
    if (sigDone && isExamPassed(req)) {
      const pct = Math.round((Number(req.exam.earned) / Number(req.exam.max)) * 100);
      return { text: `Vizsga sikeres (${pct}%) ✓`, done: true };
    }
    return {
      text: `Aláírás: ${passedCount} / ${reqCount} db (≥${minPct}%) ${sigDone ? "✓" : ""}`,
      done: sigDone
    };
  }

  if (req.type === "grade") {
    const g2 = Number(req.g2 || 50);
    const g3 = Number(req.g3 || 65);
    const g4 = Number(req.g4 || 80);
    const g5 = Number(req.g5 || 90);
    let grade = "Elégtelen (1)";
    let done = false;
    if (totalEarned >= g5) { grade = "Jeles (5)"; done = true; }
    else if (totalEarned >= g4) { grade = "Jó (4)"; done = true; }
    else if (totalEarned >= g3) { grade = "Közepes (3)"; done = true; }
    else if (totalEarned >= g2) { grade = "Elégséges (2)"; done = true; }
    return { text: `${grade} • ${totalEarned} p`, done };
  }

  if (req.type === "threshold") {
    const reqCount = Number(req.reqCount || 1);
    const minPct = Number(req.minPct || 50);
    const passedCount = scoredEntries.filter(e => {
      const max = Number(e.max || 100);
      return max > 0 && (Number(e.earned) / max) * 100 >= minPct;
    }).length;
    const done = passedCount >= reqCount;
    return {
      text: `${passedCount} / ${reqCount} db (≥${minPct}%) ${done ? "✓" : ""}`,
      done
    };
  }

  if (req.type === "simple") {
    return {
      text: req.simpleDone ? "Aláírás megvan ✓" : (req.note ? req.note.slice(0, 22) : "Folyamatban"),
      done: !!req.simpleDone
    };
  }

  return { text: "Beállítás", done: false };
}

function checkAndRewardReqCompletion(subj) {
  if (!subj || !subj.req) return;
  const summary = getReqSummary(subj.req);
  if (summary.done && !subj.req.rewarded) {
    subj.req.rewarded = true;
    grantRandomCoupon(`Aláírás / feltétel teljesítve: ${subj.name}`);
  }
}

function renderSubjectRequirements() {
  const container = document.getElementById("subject-requirements-list");
  if (!container) return;

  const inprog = state.subjects.filter(s => s.status === "inprogress");
  if (inprog.length === 0) {
    container.innerHTML = `<p class="muted-text">Jelenleg nincs folyamatban lévő tárgyad a Tárgygráfban.</p>`;
    return;
  }

  container.innerHTML = inprog.map(s => {
    const req = s.req || { type: "none", entries: [] };
    const summary = getReqSummary(req);
    const isOpen = openReqSubjectIds.has(s.id);
    const entries = req.entries || [];

    let configFields = "";
    if (req.type === "exam_sig") {
      configFields = `
        <label class="muted-text">Minimum aláírási / vizsgára bocsátási pont:</label>
        <input type="number" value="${req.minPts || ""}" placeholder="pl. 100"
          onchange="updateReqField('${s.id}', 'minPts', this.value)">
      `;
    } else if (req.type === "grade") {
      configFields = `
        <label class="muted-text">Ponthatárok (2-es / 3-as / 4-es / 5-ös):</label>
        <div class="req-grid-4">
          <input type="number" value="${req.g2 || ""}" placeholder="2-es" onchange="updateReqField('${s.id}', 'g2', this.value)">
          <input type="number" value="${req.g3 || ""}" placeholder="3-as" onchange="updateReqField('${s.id}', 'g3', this.value)">
          <input type="number" value="${req.g4 || ""}" placeholder="4-es" onchange="updateReqField('${s.id}', 'g4', this.value)">
          <input type="number" value="${req.g5 || ""}" placeholder="5-ös" onchange="updateReqField('${s.id}', 'g5', this.value)">
        </div>
      `;
    } else if (req.type === "threshold" || req.type === "threshold_exam") {
      configFields = `
        <label class="muted-text">Hány db számonkérés kell és minimum hány %-tól?</label>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
          <input type="number" value="${req.reqCount || ""}" placeholder="Darabszám (pl. 2)" onchange="updateReqField('${s.id}', 'reqCount', this.value)">
          <input type="number" value="${req.minPct || ""}" placeholder="Min. % (pl. 60)" onchange="updateReqField('${s.id}', 'minPct', this.value)">
        </div>
      `;
    } else if (req.type === "simple") {
      configFields = `
        <input type="text" value="${req.note || ""}" placeholder="Pl. Max 3 hiányzás + 1 beadandó"
          onchange="updateReqField('${s.id}', 'note', this.value)">
        <label style="display:flex; align-items:center; gap:8px; font-size:0.88rem; margin-top:4px;">
          <input type="checkbox" style="width:auto;" ${req.simpleDone ? "checked" : ""}
            onchange="updateReqField('${s.id}', 'simpleDone', this.checked)">
          Aláírás / feltétel teljesítve
        </label>
      `;
    }

    const showEntries = ["exam_sig", "grade", "threshold", "threshold_exam"].includes(req.type);
    const entriesSection = showEntries ? `
      <div style="margin-top:6px; display:flex; flex-direction:column; gap:5px;">
        ${entries.map((en, idx) => {
          const hasScore = en.earned !== null && en.earned !== "" && !isNaN(Number(en.earned));
          const pct = hasScore && en.max > 0 ? Math.round((Number(en.earned) / Number(en.max)) * 100) : 0;
          const scoreLabel = hasScore ? `${en.earned} / ${en.max} p (${pct}%)` : `— / ${en.max} p (függőben)`;
          return `
            <div class="req-entry-row">
              <span><strong>${en.name}</strong>: ${scoreLabel}</span>
              <div class="req-entry-actions">
                <button type="button" class="btn-edit" title="Pont beírása / pót-ZH javítás" onclick="editReqEntry('${s.id}', ${idx})">✎</button>
                <button type="button" class="btn-del" onclick="deleteReqEntry('${s.id}', ${idx})">✕</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <form class="req-mini-form" onsubmit="addReqEntry(event, '${s.id}')">
        <input type="text" name="ename" placeholder="1. ZH / HF" required>
        <input type="number" name="eearned" placeholder="Elért (opc.)" step="0.5">
        <input type="number" name="emax" placeholder="Max p" value="100" required>
        <button type="submit" class="btn-pass">+</button>
      </form>
    ` : "";

    // Ha vizsgás tárgy és megvan az aláírás -> felugrik a Vizsga alblokk
    const showExamBlock = (req.type === "exam_sig" || req.type === "threshold_exam") && isSignatureMet(req);
    const ex = req.exam || { max: 100, minPct: 50, earned: null };
    const hasExEarned = ex.earned !== null && ex.earned !== "" && !isNaN(Number(ex.earned));
    const exPct = hasExEarned && Number(ex.max) > 0 ? Math.round((Number(ex.earned) / Number(ex.max)) * 100) : null;
    const exPassed = isExamPassed(req);

    const examBlockSection = showExamBlock ? `
      <div style="margin-top:8px; padding-top:10px; border-top:1px dashed #cbd5e1; display:flex; flex-direction:column; gap:6px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:0.9rem;">🎓 Vizsga</strong>
          ${hasExEarned ? `<span class="req-badge ${exPassed ? "done" : ""}">${exPct}% ${exPassed ? "✓ Sikeres" : "✕ Nem érte el"}</span>` : ""}
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px;">
          <div>
            <small class="muted-text">Max pont</small>
            <input type="number" value="${ex.max ?? ""}" placeholder="100"
              onchange="updateExamField('${s.id}', 'max', this.value)">
          </div>
          <div>
            <small class="muted-text">Min. %</small>
            <input type="number" value="${ex.minPct ?? ""}" placeholder="50"
              onchange="updateExamField('${s.id}', 'minPct', this.value)">
          </div>
          <div>
            <small class="muted-text">Elért pont</small>
            <input type="number" step="0.5" value="${ex.earned ?? ""}" placeholder="—"
              onchange="updateExamField('${s.id}', 'earned', this.value)">
          </div>
        </div>
      </div>
    ` : "";

    return `
      <div class="req-card">
        <div class="req-card-header" onclick="toggleReqCard('${s.id}')">
          <strong>${s.name}</strong>
          <span class="req-badge ${summary.done ? "done" : ""}">${summary.text}</span>
        </div>
        <div class="req-body ${isOpen ? "" : "hidden"}">
          <select onchange="updateReqType('${s.id}', this.value)">
            <option value="none" ${req.type === "none" ? "selected" : ""}>Válassz követelmény típust...</option>
            <option value="exam_sig" ${req.type === "exam_sig" ? "selected" : ""}>Aláírásos vizsga (pontminimum)</option>
            <option value="threshold_exam" ${req.type === "threshold_exam" ? "selected" : ""}>Küszöbös vizsga (aláírás pl. X db ≥ Y%)</option>
            <option value="grade" ${req.type === "grade" ? "selected" : ""}>Megajánlott / Gyakorlati jegy</option>
            <option value="threshold" ${req.type === "threshold" ? "selected" : ""}>Küszöbös gyakorlat / tárgy</option>
            <option value="simple" ${req.type === "simple" ? "selected" : ""}>Csak aláírás / Szabad jegyzet</option>
          </select>
          ${configFields}
          ${entriesSection}
          ${examBlockSection}
        </div>
      </div>
    `;
  }).join("");
}

function updateReqType(subjId, newType) {
  const s = state.subjects.find(x => x.id === subjId);
  if (!s) return;
  if (!s.req) s.req = { entries: [] };
  s.req.type = newType;
  checkAndRewardReqCompletion(s);
  saveState();
  renderSubjectRequirements();
}

function updateReqField(subjId, field, value) {
  const s = state.subjects.find(x => x.id === subjId);
  if (!s) return;
  if (!s.req) s.req = { type: "none", entries: [] };
  s.req[field] = value;
  checkAndRewardReqCompletion(s);
  saveState();
  renderSubjectRequirements();
}

function updateExamField(subjId, field, value) {
  const s = state.subjects.find(x => x.id === subjId);
  if (!s) return;
  if (!s.req) s.req = { type: "exam_sig", entries: [] };
  if (!s.req.exam) s.req.exam = { max: 100, minPct: 50, earned: null };
  const trimmed = String(value).trim();
  s.req.exam[field] = trimmed === "" ? null : Number(trimmed);
  saveState();
  renderSubjectRequirements();
}

function addReqEntry(event, subjId) {
  event.preventDefault();
  const s = state.subjects.find(x => x.id === subjId);
  if (!s) return;
  if (!s.req) s.req = { type: "exam_sig", entries: [] };
  if (!s.req.entries) s.req.entries = [];

  const form = event.target;
  const rawEarned = form.eearned.value.trim();
  s.req.entries.push({
    name: form.ename.value.trim(),
    earned: rawEarned === "" ? null : Number(rawEarned),
    max: Number(form.emax.value)
  });

  checkAndRewardReqCompletion(s);
  saveState();
  renderSubjectRequirements();
}

function editReqEntry(subjId, idx) {
  const s = state.subjects.find(x => x.id === subjId);
  if (!s || !s.req || !s.req.entries || !s.req.entries[idx]) return;
  const entry = s.req.entries[idx];
  const currentVal = entry.earned !== null && entry.earned !== "" ? entry.earned : "";
  const input = prompt(`Add meg az elért pontszámot ehhez: ${entry.name} (max: ${entry.max} p)\n(Hagyd üresen, ha még nincs eredmény)`, currentVal);
  if (input === null) return;

  const trimmed = input.trim();
  if (trimmed === "") {
    entry.earned = null;
  } else {
    const num = Number(trimmed);
    if (isNaN(num)) {
      alert("Kérlek számot adj meg!");
      return;
    }
    entry.earned = num;
  }

  checkAndRewardReqCompletion(s);
  saveState();
  renderSubjectRequirements();
}

function deleteReqEntry(subjId, idx) {
  const s = state.subjects.find(x => x.id === subjId);
  if (!s || !s.req || !s.req.entries) return;
  s.req.entries.splice(idx, 1);
  saveState();
  renderSubjectRequirements();
}