const STORE_KEY = "seria-training-v1";
const TEST_STORE_KEY = "seria-training-test-v1";
const TEST_STATE_KEY = "seria-training-test-state-v1";
const LIBRARY = [
  ["Leg press", "Nohy", ["Goblet drep", "Drep na multipresse"]],
  ["Rumunský mŕtvy ťah s jednoručkami", "Zadná strana nôh", ["Zakopávanie v sede", "Hip thrust"]],
  ["Tlaky na stroji na prsia", "Prsia", ["Tlaky s jednoručkami na lavičke", "Kliky"]],
  ["Sťahovanie kladky na chrbát", "Chrbát", ["Asistované zhyby", "Príťahy hornej kladky úzkym úchopom"]],
  ["Príťahy v sede na kladke", "Chrbát", ["Príťahy jednoručky", "Príťahy na stroji s oporou hrudníka"]],
  ["Tlaky na ramená na stroji", "Ramená", ["Tlaky s jednoručkami nad hlavu", "Upažovanie na kladke"]],
  ["Zakopávanie v sede", "Zadná strana nôh", ["Rumunský mŕtvy ťah s jednoručkami", "Zakopávanie v ľahu"]],
  ["Predkopávanie", "Nohy", ["Bulharský drep", "Výstupy na lavičku"]],
  ["Hip thrust", "Sedacie svaly", ["Glute bridge", "Rumunský mŕtvy ťah s jednoručkami"]],
  ["Tlaky na šikmej lavičke s jednoručkami", "Prsia", ["Tlaky na šikmom stroji", "Kliky"]],
  ["Príťahy na stroji s oporou hrudníka", "Chrbát", ["Príťahy v sede na kladke", "Príťahy jednoručky"]],
  ["Upažovanie s jednoručkami", "Ramená", ["Upažovanie na stroji", "Upažovanie na kladke"]],
  ["Tricepsové stláčanie kladky", "Ruky", ["Tricepsové extenzie nad hlavou", "Úzke kliky"]],
  ["Bicepsové zdvihy s jednoručkami", "Ruky", ["Bicepsové zdvihy na kladke", "Bicepsové zdvihy s EZ tyčou"]],
  ["Výpony na lýtka v stoji", "Lýtka", ["Výpony v sede", "Výpony na leg presse"]],
  ["Dead bug", "Stred tela", ["Plank", "Pallof press"]],
  ["Goblet drep", "Nohy", ["Leg press", "Drep na multipresse"]],
  ["Pallof press", "Stred tela", ["Dead bug", "Plank"]],
  ["Tlaky s jednoručkami nad hlavu", "Ramená", ["Tlaky na ramená na stroji", "Upažovanie s jednoručkami"]],
  ["Upažovanie na kladke", "Ramená", ["Upažovanie s jednoručkami", "Upažovanie na stroji"]],
  ["Upažovanie na stroji", "Ramená", ["Upažovanie s jednoručkami", "Upažovanie na kladke"]],
  ["Glute bridge", "Sedacie svaly", ["Hip thrust", "Rumunský mŕtvy ťah s jednoručkami"]],
  ["Tlaky s jednoručkami na lavičke", "Prsia", ["Tlaky na stroji na prsia", "Kliky"]],
  ["Kliky", "Prsia", ["Tlaky na stroji na prsia", "Tlaky na šikmej lavičke s jednoručkami"]],
  ["Tlaky na šikmom stroji", "Prsia", ["Tlaky na šikmej lavičke s jednoručkami", "Kliky"]],
  ["Príťahy jednoručky", "Chrbát", ["Príťahy v sede na kladke", "Príťahy na stroji s oporou hrudníka"]],
  ["Tricepsové extenzie nad hlavou", "Ruky", ["Tricepsové stláčanie kladky", "Úzke kliky"]],
  ["Úzke kliky", "Ruky", ["Tricepsové stláčanie kladky", "Tricepsové extenzie nad hlavou"]],
  ["Bicepsové zdvihy na kladke", "Ruky", ["Bicepsové zdvihy s jednoručkami", "Bicepsové zdvihy s EZ tyčou"]],
  ["Bicepsové zdvihy s EZ tyčou", "Ruky", ["Bicepsové zdvihy s jednoručkami", "Bicepsové zdvihy na kladke"]],
  ["Výpony v sede", "Lýtka", ["Výpony na lýtka v stoji", "Výpony na leg presse"]],
  ["Výpony na leg presse", "Lýtka", ["Výpony na lýtka v stoji", "Výpony v sede"]],
  ["Plank", "Stred tela", ["Dead bug", "Pallof press"]],
  ["Výpady", "Nohy", ["Bulharský drep", "Výstupy na lavičku"]],
  ["Bulharský drep", "Nohy", ["Výpady", "Leg press"]],
  ["Výstupy na lavičku", "Nohy", ["Výpady", "Leg press"]],
  ["Drep na multipresse", "Nohy", ["Leg press", "Goblet drep"]],
  ["Príťahy hornej kladky úzkym úchopom", "Chrbát", ["Sťahovanie kladky na chrbát", "Asistované zhyby"]],
  ["Asistované zhyby", "Chrbát", ["Sťahovanie kladky na chrbát", "Príťahy hornej kladky úzkym úchopom"]]
].map(([name, group, alternatives]) => ({ name, group, alternatives, sets: 3, min: 8, max: 12 }));

const DEFAULT_DATA = {
  plans: [
    { id: "A", title: "Tréning A", subtitle: "Základný full body", exercises: ["Leg press", "Tlaky na stroji na prsia", "Sťahovanie kladky na chrbát", "Rumunský mŕtvy ťah s jednoručkami", "Tlaky na ramená na stroji", "Dead bug"] },
    { id: "B", title: "Tréning B", subtitle: "Full body s obmenou cvikov", exercises: ["Goblet drep", "Tlaky na šikmej lavičke s jednoručkami", "Príťahy na stroji s oporou hrudníka", "Hip thrust", "Upažovanie s jednoručkami", "Bicepsové zdvihy s jednoručkami", "Pallof press"] }
  ], records: [], weighIns: [], customExercises: [], exerciseNames: {}
};

const app = document.querySelector("#app");
const overlay = document.querySelector("#overlay");
const nav = document.querySelector(".tabbar");
const fileInput = document.querySelector("#import-file");
let testState = loadTestState();
let data = loadData(testState.enabled ? TEST_STORE_KEY : STORE_KEY);
let tab = "home";
let activeSession = loadActiveSession();
let selectedExercise = "Leg press";
let historyMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let historyDay = new Date().toISOString().slice(0, 10);
let persistence = "Kontrola zabezpečenia úložiska…";
let toastTimer;
let overlayBackContent = "";
let pendingBackup = null;
let restTimerHandle = null;

function loadData(key = STORE_KEY) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Array.isArray(saved.plans) && Array.isArray(saved.records) && Array.isArray(saved.weighIns)) return { ...structuredClone(DEFAULT_DATA), ...saved, customExercises: Array.isArray(saved.customExercises) ? saved.customExercises : [], exerciseNames: saved.exerciseNames || {} };
  } catch (_) {}
  return structuredClone(DEFAULT_DATA);
}
function loadTestState() {
  try { return { enabled: false, weekShift: 0, ...(JSON.parse(localStorage.getItem(TEST_STATE_KEY)) || {}) }; }
  catch (_) { return { enabled: false, weekShift: 0 }; }
}
function persistTestState() { localStorage.setItem(TEST_STATE_KEY, JSON.stringify(testState)); }
function simulatedNow() { return new Date(Date.now() + (testState.enabled ? testState.weekShift * 7 * 86400000 : 0)); }
function testWeekLabel() {
  if (!testState.weekShift) return "aktuálny týždeň";
  const count = Math.abs(testState.weekShift), unit = count === 1 ? "týždeň" : count < 5 ? "týždne" : "týždňov";
  return testState.weekShift > 0 ? `o ${count} ${unit} neskôr` : `${count} ${unit} predtým`;
}
function loadActiveSession() {
  try { return JSON.parse(localStorage.getItem("seria-active-session-v1")) || null; } catch (_) { return null; }
}
function saveActiveSession() {
  if (activeSession) localStorage.setItem("seria-active-session-v1", JSON.stringify(activeSession));
  else localStorage.removeItem("seria-active-session-v1");
}
function persist() {
  localStorage.setItem(testState.enabled ? TEST_STORE_KEY : STORE_KEY, JSON.stringify(data));
}
function beginTestMode() {
  testState = { enabled: true, weekShift: 0 };
  localStorage.setItem(TEST_STORE_KEY, JSON.stringify(structuredClone(DEFAULT_DATA)));
  persistTestState(); data = loadData(TEST_STORE_KEY); activeSession = null; saveActiveSession(); tab = "home"; render();
  showToast("Skúška je oddelená od tvojich tréningov.");
}
function shiftTestWeek(amount) {
  if (!testState.enabled) return;
  testState.weekShift += amount; persistTestState(); render();
}
function endTestMode() {
  testState.enabled = false; testState.weekShift = 0; persistTestState();
  activeSession = null; saveActiveSession(); localStorage.removeItem(TEST_STORE_KEY); data = loadData(STORE_KEY); tab = "settings"; render();
  showToast("Zobrazené sú tvoje uložené tréningy.");
}
function numberValue(value) { return Number(String(value ?? "").replace(",", ".")) || 0; }
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function fmt(value) { return Number(value || 0).toLocaleString("sk-SK", { maximumFractionDigits: 1 }); }
function dateLabel(value) { return new Date(value).toLocaleDateString("sk-SK", { day: "numeric", month: "short" }); }
function setActiveTab(next) {
  tab = next;
  activeSession = null;
  render();
}
function render() {
  nav.hidden = Boolean(activeSession);
  document.querySelectorAll(".tabbar button").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
  app.innerHTML = activeSession ? renderSession() : ({ home: renderHome, plans: renderPlans, history: renderHistory, progress: renderProgress, settings: renderSettings }[tab]());
  if (!activeSession && tab === "settings") {
    const target = document.querySelector("#persistence-status");
    if (target) target.textContent = persistence;
  }
  syncRestTimer();
}
function syncRestTimer() {
  clearInterval(restTimerHandle);
  restTimerHandle = null;
  const output = document.querySelector("#rest-countdown");
  if (!output || !activeSession?.restEndsAt) return;
  const update = () => {
    const remaining = Math.max(0, Math.ceil((activeSession.restEndsAt - Date.now()) / 1000));
    const timer = document.querySelector("#rest-countdown");
    if (timer) timer.textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    if (!remaining) { clearInterval(restTimerHandle); restTimerHandle = null; }
  };
  update();
  restTimerHandle = setInterval(update, 1000);
}
function recordsThisWeek() {
  const now = simulatedNow();
  const day = (now.getDay() + 6) % 7;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
  start.setHours(0, 0, 0, 0);
  return data.records.filter(record => new Date(record.date) >= start).length;
}
function pageHeader(title, eyebrow = "SILNEJŠÍ KAŽDÝ TÝŽDEŇ") {
  return `<header class="topline"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1></div><div class="iconmark">✳</div></header>`;
}
function planCard(plan, action = "start-plan") {
  const count = plan.exercises.length, word = count === 1 ? "cvik" : count < 5 ? "cviky" : "cvikov";
  return `<button class="plan-card" data-action="${action}" data-id="${esc(plan.id)}" ${count ? "" : "disabled"}><span class="plan-badge">${esc(plan.title.slice(0, 1).toUpperCase())}</span><span class="plan-copy"><strong>${esc(plan.title)}</strong><small>${count ? `${count} ${word}` : "Pridaj cviky v úprave tréningu"}</small><small>${esc(plan.subtitle)}</small></span><span class="arrow">↗</span></button>`;
}
function renderHome() {
  return `<section class="page">${pageHeader("Tvoj tréning")}
    ${testState.enabled ? `<div class="test-banner">SKÚŠOBNÝ REŽIM · ${testWeekLabel()}<button data-action="test-next-week">Ďalší týždeň&nbsp; →</button></div>` : ""}
    <div class="grid2">
      <article class="card metric"><div class="label">TENTO TÝŽDEŇ</div><strong>${recordsThisWeek()} / 2</strong><div class="hint">tréningy</div></article>
      <article class="card metric"><div class="label">ZÁZNAMOV</div><strong>${data.records.length}</strong><div class="hint">dokončených tréningov</div></article>
    </div>
    <section class="section"><p class="section-title">VYBER TRÉNING</p>${data.plans.length ? `<div class="plan-list">${data.plans.map(plan => planCard(plan)).join("")}</div>` : `<div class="empty">Zatiaľ nemáš žiadny tréning. Vytvor si vlastný alebo si ho nechaj navrhnúť.</div>`}<div class="button-row section"><button class="button primary" data-action="create-plan">＋ Vlastný tréning</button><button class="button secondary" data-action="generate-plan">✦ Navrhnúť tréning</button></div></section>
    <section class="section"><p class="section-title">TVOJ POSTUP</p><article class="card callout">Zapisuj každú sériu. Pri ďalšom tréningu uvidíš posledné váhy a návrh, ako napredovať.</article></section>
  </section>`;
}
function renderPlans() {
  return `<section class="page">${pageHeader("Moje tréningy", "TVOJE TRÉNINGY")}
    <p class="intro">Uprav existujúci plán alebo si vytvor vlastný tréning podľa seba.</p>
    ${data.plans.length ? `<div class="plan-list">${data.plans.map(plan => `<div class="plan-item">${planCard(plan)}<div class="button-row"><button class="button secondary" data-action="edit-plan" data-id="${esc(plan.id)}">Upraviť</button><button class="button danger" data-action="delete-plan" data-id="${esc(plan.id)}">Odstrániť</button></div></div>`).join("")}</div>` : `<div class="empty">Zatiaľ tu nemáš žiadne tréningy.</div>`}
    <div class="button-row section"><button class="button primary" data-action="create-plan">＋ Vlastný tréning</button><button class="button secondary" data-action="generate-plan">✦ Navrhnúť tréning</button></div>
  </section>`;
}
function exInfo(name) { return LIBRARY.find(item => item.name === name) || data.customExercises.find(item => item.id === name) || { name, group: "Vlastný cvik", alternatives: [], sets: 3, min: 8, max: 12 }; }
function nameLabel(name) { const custom = data.customExercises.find(item => item.id === name); return custom?.name || data.exerciseNames?.[name] || ({ "Leg press": "Leg press (tlak na nohy)", "Hip thrust": "Hip thrust (zdvih panvy)", "Dead bug": "Mŕtvy chrobák (dead bug)", "Goblet drep": "Goblet drep (drep s jednoručkou)", "Plank": "Doska (plank)", "Glute bridge": "Mostík (glute bridge)", "Asistované zhyby": "Zhyby s dopomocou" })[name] || name; }
const EXERCISE_GUIDES = {
  "Leg press": ["Stehná, sedacie svaly", "Sadni si chrbtom k opierke a chodidlá polož približne na šírku ramien.", "Odomkni poistky, spúšťaj platformu pomaly len tak hlboko, aby sa panva neodlepila od sedadla. Potom vytlač platformu bez prudkého zamykania kolien.", "Kolenné kĺby smerujú za špičkami; spodnú časť chrbta drž opretú."],
  "Rumunský mŕtvy ťah s jednoručkami": ["Zadné stehná, sedacie svaly", "Postav sa s jednoručkami pred stehnami a kolená mierne povoľ.", "Odsuň boky dozadu a spúšťaj činky tesne popri nohách. Keď cítiš ťah v zadných stehnách, zatlač boky dopredu a postav sa.", "Chrbát drž neutrálny; pohyb vychádza z bedier, nie z drepu."],
  "Tlaky na stroji na prsia": ["Prsia, tricepsy", "Nastav sedadlo tak, aby rukoväti boli približne vo výške stredu hrudníka.", "Lopatky opri o podložku, vytlač rukoväti dopredu a kontrolovane ich vráť.", "Nezdvíhaj ramená k ušiam a neprepadávaj zápästiami."],
  "Sťahovanie kladky na chrbát": ["Široký chrbtový sval, bicepsy", "Sadni si, zaisti stehná pod opierku a uchop tyč o trochu širšie než ramená.", "Stiahni ramená nadol a potiahni tyč pred hornú časť hrudníka. Pomaly ju vráť hore.", "Neťahaj tyč za hlavu ani sa výrazne nezakláňaj."],
  "Príťahy v sede na kladke": ["Chrbát, bicepsy", "Sadni si vzpriamene a uchop držadlo s vystretými rukami.", "Potiahni lakte dozadu popri tele, krátko stiahni lopatky a kontrolovane vystri ruky.", "Nehúp sa trupom a nekrč ramená."],
  "Tlaky na ramená na stroji": ["Ramená, tricepsy", "Nastav sedadlo tak, aby rukoväti začínali pri úrovni ramien.", "Vytlač rukoväti nad hlavu a pomaly ich spusti späť.", "Drž chrbát opretý a nezakláňaj sa."],
  "Zakopávanie v sede": ["Zadné stehná", "Nastav opierku nad členkami a kolená zarovnaj s osou stroja.", "Pokrč kolená a potiahni valec dole a dozadu. Potom ho kontrolovane vráť.", "Zostaň opretý/á; nepúšťaj závažie prudko."],
  "Predkopávanie": ["Predné stehná", "Nastav os stroja do úrovne kolien a valec polož pred členky.", "Vystri kolená, na chvíľu zatni stehná a pomaly spusti závažie.", "Neodrážaj závažie a neprehýbaj spodný chrbát."],
  "Hip thrust": ["Sedacie svaly", "Opri hornú časť chrbta o lavičku a chodidlá polož pevne na zem.", "Zatlač cez päty a zdvihni boky, kým trup a stehná tvoria približne jednu líniu. Pomaly klesni.", "V hornej polohe neprehýbaj chrbát; pohyb ukonči zatnutím sedacích svalov."],
  "Tlaky na šikmej lavičke s jednoručkami": ["Horná časť pŕs, tricepsy", "Nastav lavičku do mierneho sklonu a jednoručky drž po stranách hornej časti hrudníka.", "Vytlač činky hore nad hrudník a kontrolovane ich spusti.", "Lopatky nechaj opreté a zápästia drž nad lakťami."],
  "Príťahy na stroji s oporou hrudníka": ["Chrbát, bicepsy", "Opri hrudník o podložku a uchop rukoväti s ramenami uvoľnenými dopredu.", "Potiahni lakte dozadu, krátko stiahni lopatky a pomaly vystri ruky.", "Neodrážaj sa od podložky a nekrč ramená."],
  "Upažovanie s jednoručkami": ["Bočná časť ramien", "Postav sa s ľahkými jednoručkami pri stehnách a lakte mierne pokrč.", "Zdvihni ruky do strán približne do výšky ramien a pomaly ich spusti.", "Použi ľahkú váhu a nehúp trupom."],
  "Tricepsové stláčanie kladky": ["Tricepsy", "Postav sa k hornej kladke, lakte drž pri bokoch a uchop držadlo.", "Vystri predlaktia smerom nadol, potom ich kontrolovane vráť do pravého uhla.", "Nehýb lakťami dopredu a dozadu."],
  "Bicepsové zdvihy s jednoručkami": ["Bicepsy", "Postav sa vzpriamene s jednoručkami pri bokoch a dlaňami dopredu.", "Pokrč lakte a zdvihni činky k ramenám. Pomaly ich spusti.", "Lakte nechaj pri tele; nepomáhaj si švihom."],
  "Výpony na lýtka v stoji": ["Lýtka", "Postav prednú časť chodidiel na plošinu a päty nechaj voľne za hranou.", "Zdvihni päty čo najvyššie a potom ich pomaly spusti do príjemného natiahnutia.", "Pohyb rob plynulo, bez pruženia."],
  "Dead bug": ["Stred tela", "Ľahni si na chrbát, zdvihni kolená nad boky a ruky nad ramená.", "Spevni brucho a pomaly vystieraj protiľahlú ruku a nohu. Vráť ich a vymeň stranu.", "Spodný chrbát drž jemne pritlačený k podložke; skráť rozsah, ak sa odliepa."],
  "Goblet drep": ["Stehná, sedacie svaly", "Drž jednu jednoručku pri hrudníku, chodidlá nastav približne na šírku ramien.", "Sadni si medzi boky s kolenami smerujúcimi za špičkami a potom sa zatlač do stoja.", "Chrbát drž pevný a päty na podlahe."],
  "Drep na multipresse": ["Stehná, sedacie svaly", "Postav sa pod tyč multipressu, chodidlá daj mierne pred os tyče.", "Odomkni tyč, kontrolovane klesaj do drepu a potom sa vytlač späť nahor.", "Začni ľahko a klesaj len do pohodlného rozsahu; kolená drž v smere špičiek."],
  "Zakopávanie v ľahu": ["Zadné stehná", "Ľahni si na stroj tak, aby valec bol tesne nad pätami a kolená pri osi.", "Pokrč kolená a priblíž päty k sedacím svalom. Pomaly spusti späť.", "Boky nechaj na podložke a vyhni sa švihu."],
  "Pallof press": ["Stred tela, šikmé brušné svaly", "Postav sa bokom ku kladke alebo gume a drž držadlo pri hrudníku.", "Spevni brucho, vytlač ruky pred seba a odolávaj ťahu do strany. Vráť ruky a vymeň stranu.", "Trup aj boky drž rovno; začni s malým odporom."],
  "Plank": ["Stred tela", "Opri sa o predlaktia a špičky, lakte maj pod ramenami.", "Spevni brucho a sedacie svaly, telo drž v jednej línii a pokojne dýchaj.", "Ak sa prehýba chrbát, skráť výdrž alebo opri kolená."],
  "Výpady": ["Stehná, sedacie svaly", "Postav sa stabilne s chodidlami na šírku bokov.", "Urob krok dozadu alebo dopredu, pokrč obe kolená v pohodlnom rozsahu a vráť sa do stoja.", "Začni bez záťaže, trup drž vzpriamený a koleno veď v smere špičky."],
  "Kliky": ["Prsia, ramená, tricepsy", "Opri dlane o zem o trochu širšie než ramená; telo spevni v jednej línii.", "Pokrč lakte, klesni hrudníkom smerom k podlahe a zatlač späť hore.", "Ľahšia verzia je s rukami o lavičku alebo s kolenami na zemi."],
  "Bulharský drep": ["Stehná, sedacie svaly", "Postav sa chrbtom k lavičke a priehlavok zadnej nohy polož na ňu.", "Prednou nohou kontrolovane klesni do výpadu a zatlač späť nahor.", "Začni bez záťaže; predné koleno drž nad chodidlom a boky smeruj dopredu."],
  "Výstupy na lavičku": ["Stehná, sedacie svaly", "Postav sa pred nízku stabilnú lavičku a celé chodidlo polož na ňu.", "Zatlač cez prednú nohu, vystúp hore a pomaly zostúp späť.", "Neodrážaj sa zadnou nohou; zvoľ výšku, na ktorú vystúpiš bez straty rovnováhy."],
  "Glute bridge": ["Sedacie svaly", "Ľahni si na chrbát, pokrč kolená a chodidlá polož na zem.", "Zatlač cez päty a zdvihni boky, potom ich pomaly spusti.", "V hornej polohe neprehýbaj spodný chrbát."],
  "Asistované zhyby": ["Chrbát, bicepsy", "Nastav si primeranú dopomoc stroja, uchop hrazdu a stabilne sa opri o podložku.", "Stiahni ramená nadol a vytiahni hrudník smerom k hrazde. Kontrolovane sa spusti.", "Nehojdaj sa a začni s väčšou dopomocou, ak nevieš pohyb ovládať."],
  "Príťahy jednoručky": ["Chrbát, bicepsy", "Jednou rukou a kolenom sa opri o lavičku, chrbát drž rovný.", "Voľnou rukou pritiahni jednoručku k boku a pomaly ju spusti.", "Rameno nevyťahuj k uchu a trupom sa neotáčaj."],
  "Tlaky s jednoručkami na lavičke": ["Prsia, tricepsy", "Ľahni si na lavičku, jednoručky drž po stranách hrudníka.", "Vytlač činky nad hrudník a kontrolovane ich spusti späť.", "Začni s ľahšou váhou a zápästia drž nad lakťami."],
  "Príťahy hornej kladky úzkym úchopom": ["Chrbát, bicepsy", "Sadni si pod hornú kladku a uchop úzke držadlo oboma rukami.", "Potiahni držadlo pred hrudník vedením lakťov nadol a pomaly vystri ruky späť.", "Nezakláňaj sa dozadu a neťahaj držadlo za hlavu."],
  "Upažovanie na kladke": ["Bočná časť ramien", "Postav sa bokom ku spodnej kladke a rukou ďalej od stroja uchop držadlo.", "Zdvihni vystretú, mierne pokrčenú ruku do strany približne do výšky ramena a spusti ju.", "Začni s ľahkým odporom a nehýb trupom."],
  "Upažovanie na stroji": ["Bočná časť ramien", "Sadni si k stroju a vonkajšiu stranu paží opri o podložky.", "Zdvihni lakte do strán a pomaly vráť ruky dole.", "Nezdvíhaj ramená k ušiam a používaj plynulý pohyb."],
  "Tlaky na šikmom stroji": ["Horná časť pŕs, tricepsy", "Nastav sedadlo tak, aby rukoväti začínali pri hornej časti hrudníka.", "Vytlač rukoväti šikmo hore a kontrolovane ich vráť.", "Chrbát a lopatky nechaj opreté."],
  "Tricepsové extenzie nad hlavou": ["Tricepsy", "Drž ľahkú jednoručku oboma rukami nad hlavou a lakte nasmeruj dopredu.", "Pokrč lakte a spusti činku za hlavu, potom ruky vystri späť.", "Nehýb lakťami do strán a nezačni ťažkou váhou."],
  "Úzke kliky": ["Tricepsy, prsia", "Daj dlane o trochu užšie než ramená a spevni telo.", "Pokrč lakte blízko pri tele, klesni a vytlač sa späť.", "Začni s rukami o lavičku alebo s kolenami na zemi, ak je plná verzia ťažká."],
  "Bicepsové zdvihy na kladke": ["Bicepsy", "Postav sa pred spodnú kladku, lakte nechaj pri tele.", "Pokrč lakte a potiahni držadlo k ramenám, potom ho pomaly spusti.", "Nehojdaj sa a drž zápästia rovné."],
  "Bicepsové zdvihy s EZ tyčou": ["Bicepsy", "Uchop EZ tyč dlaňami dopredu a postav sa vzpriamene.", "Pokrč lakte a zdvihni tyč k hrudníku, potom ju kontrolovane spusti.", "Lakte nechaj pri bokoch a nepoužívaj švih."],
  "Výpony v sede": ["Lýtka", "Sadni si k stroju, prednú časť chodidiel polož na plošinu a valec na stehná.", "Zdvihni päty, chvíľu vydrž a pomaly ich spusti.", "Pohyb rob cez členky bez odrážania."],
  "Výpony na leg presse": ["Lýtka", "Sadni si do leg pressu a prednú časť chodidiel polož na spodný okraj platformy.", "Vystieraj a ohýbaj členky, aby sa platforma pohybovala len krátkym rozsahom.", "Kolenné kĺby nechaj takmer vystreté, ale nezamykaj ich; platformu bezpečne zaisti."],
  "Výstupy na lavičku": ["Stehná, sedacie svaly", "Postav sa pred nízku stabilnú lavičku a celé chodidlo polož na ňu.", "Zatlač cez prednú nohu, vystúp hore a pomaly zostúp späť.", "Neodrážaj sa zadnou nohou; zvoľ výšku, na ktorú vystúpiš bez straty rovnováhy."],
  "Plank": ["Stred tela", "Opri sa o predlaktia a špičky, lakte maj pod ramenami.", "Spevni brucho a sedacie svaly, telo drž v jednej línii a pokojne dýchaj.", "Ak sa prehýba chrbát, skráť výdrž alebo opri kolená."]
};
function exerciseImage(name) {
  const text = `${name} ${nameLabel(name)}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/leg press/.test(text)) return "leg-press.jpg";
  if (/goblet drep|drep na multipresse|bulharsky drep|vypad|vystup na lavicku/.test(text)) return "goblet-squat.jpg";
  if (/dead bug|mrtvy chrobak/.test(text)) return "dead-bug.jpg";
  if (/hip thrust|glute bridge|mostik/.test(text)) return "hip-thrust.jpg";
  if (/rumunsky|mrtvy tah|hinge|zadne stehna/.test(text)) return "romanian-deadlift.jpg";
  if (/tlak.*ramen|ramen.*tlak|shoulder/.test(text)) return "shoulder-press.jpg";
  if (/stahovanie kladky|zhyby|zhyb|hornej kladky/.test(text)) return "lat-pulldown.jpg";
  if (/pritahy v sede na kladke|pritahy na stroji s oporou hrudnika/.test(text)) return "seated-row.jpg";
  if (/tlaky na stroji na prsia|tlaky na sikmej lavicke s jednoruckami|tlaky na sikmom stroji|tlaky s jednoruckami na lavicke/.test(text)) return "chest-press.jpg";
  return null;
}
function exerciseIllustration(name) {
  const image = exerciseImage(name);
  return image
    ? `<img class="exercise-illustration" src="./assets/${image}" alt="Dve fázy cviku ${esc(nameLabel(name))}" loading="lazy">`
    : `<div class="exercise-image-missing"><span>Vlastný cvik</span><p>Pre tento cvik zatiaľ nie je pripravená obrázková ukážka. Nižšie nájdeš svoj textový návod.</p></div>`;
}
function guideFor(name) { return EXERCISE_GUIDES[name] || [exInfo(name).group, "Nastav si pohodlnú polohu a začni s ľahkou záťažou.", "Pohyb vykonávaj pomaly a plynulo v rozsahu, ktorý vieš kontrolovať.", "Ak cítiš bolesť alebo nevieš udržať techniku, prestaň a zníž záťaž."]; }
function showExerciseInfo(name) {
  overlayBackContent = overlay.innerHTML;
  const [target, start, movement, cue] = guideFor(name);
  const alternatives = exInfo(name).alternatives || [];
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><p class="eyebrow">SPRIEVODCA CVIKOM</p><h2>${esc(nameLabel(name))}</h2><p class="muted small">Zapájané svaly: ${esc(target)}</p></div><button class="sheet-close" data-action="back-overlay" aria-label="Späť">‹</button></div>${exerciseIllustration(name)}<p class="muted small illustration-caption">Začiatočná poloha a vykonanie pohybu · orientačná ukážka</p><ol class="guide-steps"><li>${esc(start)}</li><li>${esc(movement)}</li><li>${esc(cue)}</li></ol>${alternatives.length ? `<p class="section-title">MOŽNÉ ALTERNATÍVY</p><p class="muted small">${alternatives.map(nameLabel).map(esc).join(" · ")}</p>` : ""}<button class="button primary full" data-action="back-overlay">Späť k cvikom</button></section></div>`;
}
function planEditor(planId) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan) return;
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Upraviť tréning</h2><p class="muted small">Premenuj tréning a vymeň, pridaj alebo odstráň cviky.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div>
    <label class="field-label" for="plan-name">Názov tréningu</label><div class="name-edit-row"><input id="plan-name" class="text-input" maxlength="36" value="${esc(plan.title)}"><button class="button secondary" data-action="save-plan-name" data-id="${esc(plan.id)}">Uložiť</button></div>
    <div id="editor-list">${plan.exercises.map((name, index) => { const ex = exInfo(name); return `<div class="exercise-row"><div class="exercise-copy"><strong>${esc(nameLabel(name))}</strong><small>${esc(ex.group)} · ${ex.sets} × ${ex.min}–${ex.max}</small></div><button class="round-button" data-action="exercise-info" data-name="${esc(name)}" aria-label="Vysvetliť cvik">i</button><button class="round-button" data-action="rename-exercise" data-name="${esc(name)}" data-id="${esc(plan.id)}" aria-label="Premenovať cvik">✎</button><button class="round-button" data-action="replace-exercise" data-id="${esc(plan.id)}" data-index="${index}" aria-label="Vymeniť cvik">↔</button><button class="round-button danger" data-action="remove-exercise" data-id="${esc(plan.id)}" data-index="${index}" aria-label="Odstrániť cvik" ${plan.exercises.length <= 1 ? "disabled" : ""}>−</button></div>`; }).join("")}</div>
    <div class="editor-actions"><button class="button secondary" data-action="add-exercise" data-id="${esc(plan.id)}">＋ Pridať cvik</button><button class="button primary" data-action="close-overlay">Hotovo</button></div>
    <p class="notice">Každý cvik má prednastavené 3 série po 8–12 opakovaní. Váhu zvoľ tak, aby si udržal/a pohodlnú techniku.</p>
  </section></div>`;
}
function exercisePicker(planId, index, mode) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan) return;
  const current = index == null ? null : exInfo(plan.exercises[index]);
  let choices = LIBRARY.filter(item => (!current || item.name !== current.name) && (mode !== "add" || !plan.exercises.includes(item.name)));
  if ((mode === "replace" || mode === "session") && current) {
    const preferred = new Set([...(current.alternatives || []), ...LIBRARY.filter(item => item.group === current.group).map(item => item.name)]);
    choices = choices.sort((a, b) => Number(preferred.has(b.name)) - Number(preferred.has(a.name)));
  }
  const customChoices = data.customExercises.filter(item => (!current || item.id !== current.name) && (mode !== "add" || !plan.exercises.includes(item.id)));
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>${mode === "add" ? "Pridať cvik" : mode === "session" ? "Obmeniť cvik" : "Vybrať alternatívu"}</h2><p class="muted small">Vyber cvik zo zoznamu. Pri každom si môžeš otvoriť vysvetlenie.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="choice-list">${choices.map(item => `<div class="choice-row"><div><strong>${esc(nameLabel(item.name))}</strong><small>${esc(item.group)}</small></div><button class="round-button" data-action="exercise-info" data-name="${esc(item.name)}" aria-label="Vysvetliť cvik">i</button><button class="button secondary" data-action="choose-exercise" data-plan="${esc(planId)}" data-index="${index ?? ""}" data-mode="${mode}" data-name="${esc(item.name)}">Vybrať</button></div>`).join("")}${customChoices.map(item => `<div class="choice-row"><div><strong>${esc(nameLabel(item.id))}</strong><small>${esc(item.group)} · vlastný cvik</small></div><button class="round-button" data-action="exercise-info" data-name="${esc(item.id)}" aria-label="Vysvetliť cvik">i</button><button class="button secondary" data-action="choose-exercise" data-plan="${esc(planId)}" data-index="${index ?? ""}" data-mode="${mode}" data-name="${esc(item.id)}">Vybrať</button></div>`).join("")}</div><button class="button primary full" data-action="create-custom-exercise" data-plan="${esc(planId)}" data-index="${index ?? ""}" data-mode="${mode}">＋ Vytvoriť vlastný cvik</button></section></div>`;
}
function createPlanSheet() {
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Nový tréning</h2><p class="muted small">Pomenuj ho, potom si vyber cviky.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><label class="field-label" for="new-plan-name">Názov tréningu</label><input id="new-plan-name" class="text-input" maxlength="36" placeholder="Napríklad Upper body"><button class="button primary full" style="margin-top:12px" data-action="save-new-plan">Vytvoriť tréning</button></section></div>`;
  document.querySelector("#new-plan-name")?.focus();
}
function generatePlanSheet() {
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Navrhnúť tréning</h2><p class="muted small">Vyber zameranie. Vytvorený plán potom môžeš ľubovoľne upraviť.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><label class="field-label" for="generator-focus">Zameranie</label><select class="select" id="generator-focus"><option value="full">Celé telo (full body)</option><option value="upper">Horná časť tela</option><option value="lower">Nohy a spodná časť tela</option><option value="push">Tlakové cviky</option><option value="pull">Ťahové cviky</option><option value="core">Stred tela</option></select><label class="field-label" for="generator-name">Názov tréningu</label><input id="generator-name" class="text-input" maxlength="36" placeholder="Napríklad Full body C"><p class="notice section">Navrhne sa 3 až 6 cvikov s odporúčanými sériami a opakovaniami. Po vytvorení ich môžeš vymeniť, pridať alebo odstrániť.</p><button class="button primary full" data-action="save-generated-plan">Navrhnúť a vytvoriť</button></section></div>`;
  document.querySelector("#generator-name")?.focus();
}
const GENERATOR_CHOICES = {
  full: [["Leg press", "Goblet drep", "Drep na multipresse"], ["Tlaky na stroji na prsia", "Tlaky na šikmej lavičke s jednoručkami"], ["Sťahovanie kladky na chrbát", "Asistované zhyby"], ["Rumunský mŕtvy ťah s jednoručkami", "Zakopávanie v sede"], ["Tlaky na ramená na stroji", "Upažovanie s jednoručkami"], ["Dead bug", "Pallof press"]],
  upper: [["Tlaky na stroji na prsia", "Tlaky na šikmej lavičke s jednoručkami"], ["Sťahovanie kladky na chrbát", "Asistované zhyby"], ["Príťahy v sede na kladke", "Príťahy na stroji s oporou hrudníka"], ["Tlaky na ramená na stroji", "Upažovanie s jednoručkami"], ["Tricepsové stláčanie kladky", "Bicepsové zdvihy s jednoručkami"], ["Dead bug", "Pallof press"]],
  lower: [["Leg press", "Goblet drep", "Drep na multipresse"], ["Rumunský mŕtvy ťah s jednoručkami", "Zakopávanie v sede"], ["Hip thrust", "Glute bridge"], ["Predkopávanie", "Bulharský drep", "Výstupy na lavičku"], ["Výpony na lýtka v stoji", "Výpony v sede"], ["Dead bug", "Plank"]],
  push: [["Tlaky na stroji na prsia", "Tlaky na šikmej lavičke s jednoručkami", "Kliky"], ["Tlaky na ramená na stroji", "Tlaky s jednoručkami nad hlavu"], ["Upažovanie s jednoručkami", "Upažovanie na kladke"], ["Tricepsové stláčanie kladky", "Tricepsové extenzie nad hlavou"], ["Úzke kliky", "Tlaky na šikmom stroji"]],
  pull: [["Sťahovanie kladky na chrbát", "Asistované zhyby"], ["Príťahy v sede na kladke", "Príťahy na stroji s oporou hrudníka"], ["Príťahy jednoručky", "Príťahy hornej kladky úzkym úchopom"], ["Rumunský mŕtvy ťah s jednoručkami", "Zakopávanie v sede"], ["Bicepsové zdvihy s jednoručkami", "Bicepsové zdvihy s EZ tyčou"]],
  core: [["Dead bug", "Plank"], ["Pallof press", "Plank"], ["Dead bug", "Pallof press"]]
};
function generatedExercises(focus) {
  const used = new Set();
  return (GENERATOR_CHOICES[focus] || GENERATOR_CHOICES.full).map(group => {
    const options = group.filter(name => !used.has(name));
    const choice = (options.length ? options : group)[Math.floor(Math.random() * (options.length || group.length))];
    used.add(choice);
    return choice;
  });
}
function confirmDeletePlan(planId) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan) return;
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Odstrániť tréning?</h2><p class="muted small">Odstráni sa plán „${esc(plan.title)}“. Už dokončené tréningy zostanú v histórii.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="button-row"><button class="button ghost" data-action="close-overlay">Ponechať</button><button class="button danger" data-action="confirm-delete-plan" data-id="${esc(plan.id)}">Odstrániť plán</button></div></section></div>`;
}
function customExerciseSheet(planId, index, mode) {
  const groups = [...new Set(LIBRARY.map(item => item.group))];
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Vlastný cvik</h2><p class="muted small">Cvik sa uloží do tvojho zoznamu a budeš ho môcť pridávať do tréningov.</p></div><button class="sheet-close" data-action="back-to-picker" data-plan="${esc(planId)}" data-index="${index ?? ""}" data-mode="${mode}" aria-label="Späť">‹</button></div><label class="field-label" for="custom-exercise-name">Názov cviku</label><input id="custom-exercise-name" class="text-input" maxlength="48" placeholder="Napríklad Kladivové zdvihy"><label class="field-label" for="custom-exercise-group">Svalová skupina</label><select id="custom-exercise-group" class="select">${groups.map(group => `<option>${esc(group)}</option>`).join("")}<option>Celé telo</option><option>Vlastná skupina</option></select><div class="grid2 section"><div><label class="field-label" for="custom-exercise-sets">Pracovné série</label><input id="custom-exercise-sets" class="text-input" type="number" min="1" max="10" value="3"></div><div><label class="field-label" for="custom-exercise-min">Opakovania od</label><input id="custom-exercise-min" class="text-input" type="number" min="1" max="50" value="8"></div></div><label class="field-label" for="custom-exercise-max">Opakovania do</label><input id="custom-exercise-max" class="text-input" type="number" min="1" max="50" value="12"><button class="button primary full section" data-action="save-custom-exercise" data-plan="${esc(planId)}" data-index="${index ?? ""}" data-mode="${mode}">Uložiť a pridať do tréningu</button></section></div>`;
  document.querySelector("#custom-exercise-name")?.focus();
}
function renameExerciseSheet(exerciseId, planId) {
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Premenovať cvik</h2><p class="muted small">Zmena názvu sa zobrazí v tréningoch a v histórii.</p></div><button class="sheet-close" data-action="back-to-plan" data-id="${esc(planId)}" aria-label="Späť">‹</button></div><label class="field-label" for="rename-exercise-name">Názov cviku</label><input id="rename-exercise-name" class="text-input" maxlength="48" value="${esc(nameLabel(exerciseId))}"><button class="button primary full section" data-action="save-exercise-name" data-name="${esc(exerciseId)}" data-id="${esc(planId)}">Uložiť názov</button></section></div>`;
  document.querySelector("#rename-exercise-name")?.focus();
}
function startSession(planId) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan || !plan.exercises.length) return;
  activeSession = { planId, title: plan.title, exercises: plan.exercises.map(makeSessionExercise) };
  saveActiveSession();
  render();
}
function previousSets(name) {
  for (const record of [...data.records].sort((a, b) => new Date(b.date) - new Date(a.date))) {
    const item = record.exercises.find(exercise => exercise.name === name);
    if (item?.sets?.length) return item.sets;
  }
  return [];
}
function nextSuggestion(exercise) {
  const last = previousSets(exercise.name);
  if (!last.length) return "Začni ľahko a nájdi pohodlnú techniku.";
  const working = last.filter(set => !set.warmup);
  if (working.length >= exercise.targetSets && working.every(set => Number(set.reps) >= exercise.max)) {
    const increment = Math.max(...working.map(set => Number(set.weight) || 0)) < 20 ? 1 : 2.5;
    return `Minule si splnil/a cieľ. Skús +${fmt(increment)} kg.`;
  }
  return "Zopakuj minulú váhu a skús pridať opakovania.";
}
function renderSession() {
  const rows = activeSession.exercises.map((exercise, ei) => `<article class="card exercise-session">
    <div class="exercise-session-title"><button class="exercise-toggle" data-action="collapse-exercise" data-index="${ei}"><span><strong>${esc(nameLabel(exercise.name))}</strong><small class="muted" style="display:block;margin-top:5px">${esc(exercise.group)} · ${exercise.targetSets} pracovné série · ${exercise.min}–${exercise.max} opak.</small></span><span>${exercise.collapsed ? "⌄" : "⌃"}</span></button><button class="round-button" data-action="exercise-info" data-name="${esc(exercise.name)}" aria-label="Vysvetliť cvik">i</button><button class="round-button" data-action="replace-exercise" data-id="${esc(activeSession.planId)}" data-index="${ei}" data-mode="session" aria-label="Obmeniť cvik">↔</button></div>
    ${exercise.collapsed ? "" : `<p class="suggestion">${esc(nextSuggestion(exercise))}</p>${previousSets(exercise.name).length ? `<p class="last-line">Minule: ${previousSets(exercise.name).map((set, i) => `${set.warmup ? "Rozc." : `S${i + 1}`} ${fmt(set.weight)} kg × ${set.reps}`).join(" · ")}</p>` : ""}
    <div class="set-head"><span>SÉRIA</span><span>KG</span><span>OPAK.</span><span>✓</span><span></span></div>
    ${exercise.sets.map((set, si) => `<div class="set-row"><div class="set-index"><strong>${si + 1}</strong><button class="set-kind ${set.warmup ? "warmup" : ""}" data-action="toggle-warmup" data-index="${ei}" data-set="${si}" aria-label="${set.warmup ? "Rozcvičovacia séria; zmeniť na pracovnú" : "Pracovná séria; zmeniť na rozcvičovaciu"}" title="Prepnúť rozcvičovaciu alebo pracovnú sériu">${set.warmup ? "Rozc." : "Prac."}</button></div><input class="field" inputmode="decimal" aria-label="Séria ${si + 1}, kilogramy" value="${esc(set.weight)}" data-session="${ei}" data-set="${si}" data-field="weight"><input class="field" inputmode="numeric" aria-label="Séria ${si + 1}, opakovania" value="${esc(set.reps)}" data-session="${ei}" data-set="${si}" data-field="reps"><button class="check-set ${set.done ? "done" : ""}" data-action="toggle-set" data-index="${ei}" data-set="${si}" aria-label="${set.done ? "Odškrtnúť" : "Označiť hotovú"}">${set.done ? "●" : "○"}</button><button class="remove-set" data-action="remove-set" data-index="${ei}" data-set="${si}" aria-label="Odstrániť sériu" title="Odstrániť sériu" ${exercise.sets.length <= 1 ? "disabled" : ""}>−</button></div>`).join("")}
    <button class="add-set" data-action="add-set" data-index="${ei}">＋ Pridať sériu</button>`}
  </article>`).join("");
  const canFinish = activeSession.exercises.some(exercise => exercise.sets.some(set => set.done));
  const remaining = activeSession.restEndsAt ? Math.max(0, Math.ceil((activeSession.restEndsAt - Date.now()) / 1000)) : 0;
  const clock = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
  return `<section class="page"><div class="session-head"><p class="eyebrow">${esc(activeSession.title.toUpperCase())}${testState.enabled ? ` · TEST ${esc(testWeekLabel().toUpperCase())}` : ""}</p><h1 class="session-title">Zapisuj série</h1><p class="muted small">Váhy z posledného tréningu sa predvyplnia. Prepni „Prac.“ na „Rozc.“ pri rozcvičovacej sérii.</p><div class="rest-tools"><button class="button secondary" data-action="start-rest">⏱ Pauza 90 s</button><strong id="rest-countdown" aria-live="off">${activeSession.restEndsAt ? clock : ""}</strong></div></div>${rows}<button class="button primary full" data-action="finish-session" ${canFinish ? "" : "disabled"}>Dokončiť tréning</button><button class="button ghost full" style="margin-top:8px" data-action="cancel-session">Zrušiť tréning</button></section>`;
}
function makeSessionExercise(name) {
  const info = exInfo(name), last = previousSets(name), count = Math.max(info.sets || 3, last.length);
  const targetSets = Math.max(info.sets || 3, last.filter(set => !set.warmup).length);
  return { name, group: info.group, min: info.min || 8, max: info.max || 12, targetSets, sets: Array.from({length:count},(_,index)=>({weight:last[index]?.weight ?? last.at(-1)?.weight ?? 0,reps:last[index]?.reps ?? info.min ?? 8,warmup:Boolean(last[index]?.warmup),done:false})) };
}
function dateKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function renderHistory() {
  const year = historyMonth.getFullYear(), month = historyMonth.getMonth();
  const monthRecords = data.records.filter(record => { const date = new Date(record.date); return date.getFullYear() === year && date.getMonth() === month; });
  if (!monthRecords.some(record => dateKey(record.date) === historyDay) && monthRecords.length) historyDay = dateKey([...monthRecords].sort((a,b) => new Date(b.date)-new Date(a.date))[0].date);
  const firstDay = new Date(year, month, 1), mondayOffset = (firstDay.getDay()+6)%7, daysInMonth = new Date(year,month+1,0).getDate();
  const monthTitle = historyMonth.toLocaleDateString("sk-SK", { month:"long", year:"numeric" });
  const weekdays = ["Po","Ut","St","Št","Pi","So","Ne"].map(day => `<span class="calendar-weekday">${day}</span>`).join("");
  const cells = Array.from({length:mondayOffset}, () => `<span class="calendar-empty"></span>`).join("") + Array.from({length:daysInMonth},(_,index) => {
    const date = new Date(year,month,index+1), key = dateKey(date), count = data.records.filter(record => dateKey(record.date) === key).length;
    return `<button class="calendar-day ${key===historyDay?"selected":""} ${count?"has-workout":""} ${key===dateKey(new Date())?"today":""}" data-action="select-history-day" data-date="${key}" aria-label="${date.toLocaleDateString("sk-SK",{day:"numeric",month:"long"})}${count?`, ${count} tréningy`:""}">${index+1}${count?`<i>${count}</i>`:""}</button>`;
  }).join("");
  const selectedRecords = data.records.filter(record => dateKey(record.date) === historyDay).sort((a,b)=>new Date(b.date)-new Date(a.date));
  const allRecords = [...data.records].sort((a,b)=>new Date(b.date)-new Date(a.date));
  const recordDetail = record => { const count = (record.exercises||[]).length, word = count === 1 ? "cvik" : count < 5 ? "cviky" : "cvikov"; return `<details class="history-record"><summary><strong>${esc(record.planName || "Tréning")}</strong><span>${new Date(record.date).toLocaleTimeString("sk-SK",{hour:"2-digit",minute:"2-digit"})} · ${count} ${word}</span></summary><div class="history-exercises">${(record.exercises||[]).map(exercise=>`<div class="history-exercise"><strong>${esc(nameLabel(exercise.name))}</strong><small>${(exercise.sets||[]).map((set,index)=>`${set.warmup?"Rozc.":`S${index+1}`} ${fmt(set.weight)} kg × ${fmt(set.reps)}`).join(" · ")}</small></div>`).join("")}<button class="button ghost full section" data-action="delete-record" data-id="${esc(record.id)}">Odstrániť tento záznam</button></div></details>`; };
  return `<section class="page">${pageHeader("História", "TVOJE ODCVIČENÉ TRÉNINGY")}<article class="card calendar-card"><div class="calendar-heading"><button class="round-button" data-action="history-prev" aria-label="Predchádzajúci mesiac">‹</button><h2>${esc(monthTitle)}</h2><button class="round-button" data-action="history-next" aria-label="Nasledujúci mesiac">›</button></div><div class="calendar-grid">${weekdays}${cells}</div></article><section class="section"><h2>${new Date(`${historyDay}T12:00:00`).toLocaleDateString("sk-SK",{weekday:"long",day:"numeric",month:"long"})}</h2>${selectedRecords.length?selectedRecords.map(recordDetail).join(""):`<div class="notice">V tento deň zatiaľ nemáš uložený tréning.</div>`}</section><section class="section"><h2>Všetky tréningy</h2>${allRecords.length?allRecords.map(record=>`<p class="history-date-label">${new Date(record.date).toLocaleDateString("sk-SK",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p>${recordDetail(record)}`).join(""):`<div class="notice">Po dokončení prvého tréningu sa tu zobrazí tvoja história.</div>`}</section></section>`;
}
function renderProgress() {
  const names = [...new Set([...data.records.flatMap(record => record.exercises.map(item => item.name)), ...data.plans.flatMap(plan => plan.exercises)])].sort();
  if (!names.includes(selectedExercise)) selectedExercise = names[0] || "Leg press";
  const points = data.records.flatMap(record => record.exercises.filter(item => item.name === selectedExercise).flatMap(item => item.sets.filter(set => !set.warmup).map(set => ({ date: record.date, weight: Number(set.weight) || 0 })))).sort((a, b) => new Date(a.date) - new Date(b.date));
  const best = points.length ? Math.max(...points.map(point => point.weight)) : null;
  return `<section class="page">${pageHeader("Tvoj progres", "SLEDUJ, AKO SILNIEŠ")}
    <select class="select" id="exercise-select" aria-label="Vyber cvik">${names.map(name => `<option value="${esc(name)}" ${name === selectedExercise ? "selected" : ""}>${esc(nameLabel(name))}</option>`).join("")}</select>
    <div class="grid2 section"><article class="card metric"><div class="label">OSOBNÝ REKORD</div><strong>${best == null ? "—" : `${fmt(best)} kg`}</strong><div class="hint">${esc(selectedExercise)}</div></article><article class="card metric"><div class="label">TRÉNINGY</div><strong>${data.records.length}</strong><div class="hint">zaznamenané spolu</div></article></div>
    <section class="section"><p class="section-title">VÝVOJ PRACOVNEJ VÁHY</p><article class="card chart-card">${points.length ? chartSvg(points) : `<div class="empty">Po prvom tréningu sa tu zobrazí graf váhy.</div>`}</article></section>
    <section class="section"><div style="display:flex;justify-content:space-between;align-items:center"><h2>Telesná hmotnosť</h2><button class="round-button" data-action="add-weigh-in" aria-label="Pridať hmotnosť">＋</button></div><p class="muted small">Voliteľné: raz týždenne si zapíš hmotnosť.</p><div class="record-list">${[...data.weighIns].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,8).map(item=>`<div class="record-row"><span>${dateLabel(item.date)}</span><strong>${fmt(item.kg)} kg</strong><button class="remove-set" data-action="delete-weigh-in" data-id="${esc(item.id)}" aria-label="Odstrániť meranie z ${esc(dateLabel(item.date))}" title="Odstrániť meranie">−</button></div>`).join("") || `<div class="notice">Zatiaľ nemáš žiadne merania.</div>`}</div></section>
  </section>`;
}
function chartSvg(points) {
  const width = 340, height = 190, pad = { l: 38, r: 12, t: 12, b: 28 };
  const values = points.map(point => point.weight), lo = Math.min(...values), hi = Math.max(...values);
  const min = lo === hi ? Math.max(0, lo - 2) : lo - (hi - lo) * .12, max = lo === hi ? hi + 2 : hi + (hi - lo) * .12;
  const x = index => pad.l + (points.length < 2 ? (width - pad.l - pad.r) / 2 : index * (width - pad.l - pad.r) / (points.length - 1));
  const y = value => height - pad.b - (value - min) * (height - pad.t - pad.b) / (max - min);
  const path = points.map((point, index) => `${index ? "L" : "M"}${x(index).toFixed(1)},${y(point.weight).toFixed(1)}`).join(" ");
  const grid = [0, .5, 1].map(f => { const yy = pad.t + f * (height - pad.t - pad.b); const value = max - f * (max - min); return `<line class="chart-grid" x1="${pad.l}" y1="${yy}" x2="${width-pad.r}" y2="${yy}"/><text class="chart-label" x="2" y="${yy+3}">${fmt(value)}</text>`; }).join("");
  const dots = points.map((point, index) => `<circle class="chart-dot" cx="${x(index)}" cy="${y(point.weight)}" r="4"/>`).join("");
  const startDate = dateLabel(points[0].date), endDate = dateLabel(points.at(-1).date);
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Graf vývoja váhy pre cvik ${esc(selectedExercise)}">${grid}<path class="chart-line" d="${path}"/>${dots}<text class="chart-label" x="${pad.l}" y="${height-5}">${esc(startDate)}</text><text class="chart-label" text-anchor="end" x="${width-pad.r}" y="${height-5}">${esc(endDate)}</text></svg>`;
}
function renderSettings() {
  return `<section class="page">${pageHeader("Nastavenia", "TVOJA SÉRIA")}
    <article class="card"><p class="section-title">TVOJE NASTAVENIE</p><div class="record-list"><div class="record-row"><span>Tréningy</span><strong>2× týždenne</strong></div><div class="record-row"><span>Typ</span><strong>Full body A/B</strong></div><div class="record-row"><span>Cieľ</span><strong>Svaly + chudnutie</strong></div><div class="record-row"><span>Jazyk</span><strong>Slovenčina</strong></div></div></article>
    <section class="section"><p class="section-title">SKÚŠKA UKLADANIA</p><article class="card"><p class="muted small">Vyskúšaj uloženie série a návrat o týždeň. Skúška používa oddelené ukážkové údaje a tvoje skutočné tréningy nemení.</p>${testState.enabled ? `<div class="test-week-row"><strong>${esc(testWeekLabel())}</strong><div class="button-row"><button class="button secondary" data-action="test-prev-week">← Týždeň</button><button class="button secondary" data-action="test-next-week">Týždeň →</button></div><button class="button ghost full" style="margin-top:9px" data-action="end-test">Ukončiť skúšku a vrátiť sa k mojim tréningom</button></div>` : `<button class="button secondary full" data-action="start-test">Spustiť testovací režim</button>`}</article></section>
    <section class="section"><p class="section-title">TVOJE ÚDAJE</p><article class="card"><p class="storage-status"><span class="green-dot"></span><span id="persistence-status">${esc(persistence)}</span></p><p class="muted small">Tréningy sa ukladajú na tomto iPhone. Aplikácia neposiela tvoje tréningové údaje na server.</p><div class="button-row"><button class="button secondary" data-action="export-backup">Uložiť zálohu</button><button class="button ghost" data-action="import-backup">Obnoviť zálohu</button></div><button class="button danger full section" data-action="reset-app">Vymazať údaje a začať odznova</button></article></section>
    <section class="section"><p class="section-title">INŠTALÁCIA</p><article class="card callout">V Safari otvor stránku aplikácie, ťukni na <strong>Zdieľať</strong> a vyber <strong>Pridať na plochu</strong>. Potom ju otvor ikonou „Séria“. Po prvom načítaní funguje aj bez internetu.</article></section>
    <section class="section"><p class="section-title">O APLIKÁCII</p><article class="card callout">Upraviteľné tréningy, vlastné cviky, história v kalendári, checklist sérií, návrh progresu, osobné rekordy a voliteľné meranie hmotnosti.</article></section>
  </section>`;
}

function showWeightSheet() {
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Zapísať hmotnosť</h2><p class="muted small">Voliteľné meranie v kilogramoch.</p></div><button class="sheet-close" data-action="close-overlay">×</button></div><input id="weight-entry" class="text-input" inputmode="decimal" placeholder="kg"><button class="button primary full" style="margin-top:12px" data-action="save-weigh-in">Uložiť</button></section></div>`;
  document.querySelector("#weight-entry")?.focus();
}
function closeOverlay() { overlay.innerHTML = ""; }
function showToast(message) {
  document.querySelector(".toast")?.remove();
  const item = document.createElement("div"); item.className = "toast"; item.textContent = message; document.body.append(item);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => item.remove(), 2300);
}
function finishSession() {
  const invalid = activeSession.exercises.flatMap((exercise, ei) => exercise.sets.map((set, si) => ({ exercise, ei, set, si }))).find(({ set }) => {
    if (!set.done) return false;
    const rawWeight = String(set.weight ?? "").trim().replace(",", "."), weight = Number(rawWeight);
    const reps = Number(String(set.reps ?? "").trim().replace(",", "."));
    return rawWeight === "" || !Number.isFinite(weight) || weight < 0 || !Number.isInteger(reps) || reps < 1;
  });
  if (invalid) {
    const field = document.querySelector(`[data-session="${invalid.ei}"][data-set="${invalid.si}"][data-field="reps"]`);
    field?.focus(); showToast("Skontroluj opakovania v označenej sérii."); return;
  }
  const exercises = activeSession.exercises.map(exercise => ({ name: exercise.name, sets: exercise.sets.filter(set => set.done).map(set => ({ weight: numberValue(set.weight), reps: numberValue(set.reps), warmup: Boolean(set.warmup) })) })).filter(item => item.sets.length);
  if (!exercises.length) return;
  data.records.push({ id: crypto.randomUUID(), date: simulatedNow().toISOString(), planId: activeSession.planId, planName: activeSession.title, exercises });
  activeSession = null; saveActiveSession(); tab = "home"; persist(); render(); showToast("Tréning sa uložil do tohto iPhonu.");
}
function exportBackup() {
  const file = new File([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], `seria-zaloha-${new Date().toISOString().slice(0,10)}.json`, { type: "application/json" });
  if (navigator.canShare?.({ files: [file] }) && navigator.share) {
    navigator.share({ title: "Záloha aplikácie Séria", files: [file] }).catch(() => downloadBackup(file));
  } else downloadBackup(file);
}
function downloadBackup(file) {
  const link = document.createElement("a"); link.href = URL.createObjectURL(file); link.download = file.name; link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1500);
}
function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const candidate = parsed.data || parsed;
      if (!Array.isArray(candidate.plans) || !Array.isArray(candidate.records) || !Array.isArray(candidate.weighIns) || !candidate.plans.every(plan => plan && typeof plan.id === "string" && typeof plan.title === "string" && Array.isArray(plan.exercises) && plan.exercises.every(name => typeof name === "string")) || !candidate.records.every(record => record && typeof record.date === "string" && Number.isFinite(Date.parse(record.date)) && Array.isArray(record.exercises) && record.exercises.every(exercise => exercise && typeof exercise.name === "string" && Array.isArray(exercise.sets) && exercise.sets.every(set => set && Number.isFinite(Number(set.weight)) && Number.isFinite(Number(set.reps))))) || !candidate.weighIns.every(item => item && typeof item.date === "string" && Number.isFinite(Date.parse(item.date)) && Number.isFinite(Number(item.kg))) || (candidate.customExercises != null && (!Array.isArray(candidate.customExercises) || !candidate.customExercises.every(exercise => exercise && typeof exercise.id === "string" && typeof exercise.name === "string")))) throw new Error("Nesprávny formát zálohy.");
      pendingBackup = { ...structuredClone(DEFAULT_DATA), ...candidate, customExercises: Array.isArray(candidate.customExercises) ? candidate.customExercises : [], exerciseNames: candidate.exerciseNames && typeof candidate.exerciseNames === "object" ? candidate.exerciseNames : {} };
      overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Obnoviť túto zálohu?</h2><p class="muted small">Nahradí aktuálne plány, tréningovú históriu a merania touto zálohou (${pendingBackup.plans.length} plánov, ${pendingBackup.records.length} tréningov). Ak chceš zachovať súčasné údaje, najprv ich exportuj.</p></div><button class="sheet-close" data-action="cancel-import" aria-label="Zavrieť">×</button></div><div class="button-row"><button class="button ghost" data-action="cancel-import">Zrušiť</button><button class="button primary" data-action="confirm-import">Obnoviť zálohu</button></div></section></div>`;
    } catch (_) { showToast("Tento súbor nie je platná záloha Séria."); }
  };
  reader.readAsText(file);
}

document.addEventListener("click", event => {
  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) { setActiveTab(tabButton.dataset.tab); return; }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id, index, set, mode, name } = button.dataset;
  if (action === "start-plan") startSession(id);
  else if (action === "edit-plan") planEditor(id);
  else if (action === "create-plan") createPlanSheet();
  else if (action === "generate-plan") generatePlanSheet();
  else if (action === "delete-plan") confirmDeletePlan(id);
  else if (action === "confirm-delete-plan") {
    data.plans = data.plans.filter(item => item.id !== id);
    persist(); closeOverlay(); render(); showToast("Tréning bol odstránený. História zostala zachovaná.");
  }
  else if (action === "confirm-cancel-session") { activeSession = null; saveActiveSession(); closeOverlay(); render(); showToast("Rozpracovaný tréning sa zrušil."); }
  else if (action === "confirm-import") {
    if (pendingBackup) { data = pendingBackup; persist(); pendingBackup = null; closeOverlay(); render(); showToast("Záloha bola obnovená."); }
  }
  else if (action === "cancel-import") { pendingBackup = null; closeOverlay(); }
  else if (action === "reset-app") {
    overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Začať odznova?</h2><p class="muted small">Vymažeš tréningovú históriu, vlastné plány a cviky, merania aj rozpracovaný tréning v tomto zariadení. Zostanú dva základné full body plány. Ak chceš niečo zachovať, najprv si ulož zálohu.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="button-row"><button class="button ghost" data-action="close-overlay">Zrušiť</button><button class="button danger" data-action="confirm-reset-app">Vymazať a začať odznova</button></div></section></div>`;
  }
  else if (action === "confirm-reset-app") {
    data = structuredClone(DEFAULT_DATA); testState = { enabled: false, weekShift: 0 }; persistTestState(); localStorage.removeItem(TEST_STORE_KEY); activeSession = null; saveActiveSession(); persist(); selectedExercise = "Leg press"; pendingBackup = null; closeOverlay(); tab = "home"; render(); showToast("Aplikácia je pripravená na čistý začiatok.");
  }
  else if (action === "delete-weigh-in") {
    const item = data.weighIns.find(entry => entry.id === id);
    if (item) overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Odstrániť meranie?</h2><p class="muted small">${esc(dateLabel(item.date))} · ${fmt(item.kg)} kg</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="button-row"><button class="button ghost" data-action="close-overlay">Ponechať</button><button class="button danger" data-action="confirm-delete-weigh-in" data-id="${esc(id)}">Odstrániť</button></div></section></div>`;
  }
  else if (action === "confirm-delete-weigh-in") { data.weighIns = data.weighIns.filter(item => item.id !== id); persist(); closeOverlay(); render(); showToast("Meranie bolo odstránené."); }
  else if (action === "delete-record") {
    const record = data.records.find(item => item.id === id);
    if (record) overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Odstrániť záznam tréningu?</h2><p class="muted small">Odstráni sa len história tohto tréningu. Plán a ostatné záznamy zostanú.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="button-row"><button class="button ghost" data-action="close-overlay">Ponechať</button><button class="button danger" data-action="confirm-delete-record" data-id="${esc(id)}">Odstrániť záznam</button></div></section></div>`;
  }
  else if (action === "confirm-delete-record") { data.records = data.records.filter(item => item.id !== id); persist(); closeOverlay(); render(); showToast("Záznam tréningu bol odstránený."); }
  else if (action === "save-new-plan") {
    const title = document.querySelector("#new-plan-name")?.value.trim();
    if (!title) { document.querySelector("#new-plan-name")?.focus(); return; }
    const plan = { id: crypto.randomUUID(), title, subtitle: "Vlastný tréning", exercises: [] };
    data.plans.push(plan); persist(); closeOverlay(); tab = "plans"; render(); planEditor(plan.id);
  }
  else if (action === "save-generated-plan") {
    const focus = document.querySelector("#generator-focus")?.value || "full";
    const labels = { full: "Celé telo", upper: "Horná časť tela", lower: "Nohy", push: "Tlakové cviky", pull: "Ťahové cviky", core: "Stred tela" };
    const title = document.querySelector("#generator-name")?.value.trim() || `${labels[focus] || "Tréning"} · návrh`;
    const plan = { id: crypto.randomUUID(), title, subtitle: `Navrhnutý tréning · ${labels[focus] || "Celé telo"}`, exercises: generatedExercises(focus) };
    data.plans.push(plan); persist(); closeOverlay(); tab = "plans"; render(); planEditor(plan.id);
    showToast("Tréning je pripravený. Môžeš upraviť jeho cviky.");
  }
  else if (action === "save-plan-name") {
    const plan = data.plans.find(item => item.id === id), title = document.querySelector("#plan-name")?.value.trim();
    if (plan && title) { plan.title = title; persist(); planEditor(id); showToast("Názov tréningu sa uložil."); }
  }
  else if (action === "rename-exercise") renameExerciseSheet(name, id);
  else if (action === "save-exercise-name") {
    const newName = document.querySelector("#rename-exercise-name")?.value.trim(), custom = data.customExercises.find(item => item.id === name);
    if (!newName) { document.querySelector("#rename-exercise-name")?.focus(); return; }
    if (custom) custom.name = newName;
    else { data.exerciseNames = data.exerciseNames || {}; data.exerciseNames[name] = newName; }
    persist(); planEditor(id); showToast("Názov cviku sa uložil aj v histórii.");
  }
  else if (action === "create-custom-exercise") customExerciseSheet(button.dataset.plan, button.dataset.index === "" ? null : Number(button.dataset.index), button.dataset.mode);
  else if (action === "save-custom-exercise") {
    const title = document.querySelector("#custom-exercise-name")?.value.trim(), group = document.querySelector("#custom-exercise-group")?.value || "Vlastná skupina";
    const sets = Math.min(10, Math.max(1, numberValue(document.querySelector("#custom-exercise-sets")?.value) || 3));
    const min = Math.min(50, Math.max(1, numberValue(document.querySelector("#custom-exercise-min")?.value) || 8));
    const max = Math.min(50, Math.max(min, numberValue(document.querySelector("#custom-exercise-max")?.value) || 12));
    if (!title) { document.querySelector("#custom-exercise-name")?.focus(); return; }
    const custom = { id: `custom:${crypto.randomUUID()}`, name: title, group, alternatives: [], sets, min, max };
    data.customExercises = data.customExercises || []; data.customExercises.push(custom);
    const plan = data.plans.find(item => item.id === button.dataset.plan), customMode = button.dataset.mode, customIndex = button.dataset.index === "" ? null : Number(button.dataset.index);
    if (customMode === "session" && activeSession && customIndex != null) activeSession.exercises[customIndex] = makeSessionExercise(custom.id);
    else if (plan) { if (customMode === "add") plan.exercises.push(custom.id); else if (customIndex != null) plan.exercises[customIndex] = custom.id; }
    persist(); saveActiveSession(); closeOverlay(); render();
    if (!activeSession && plan) planEditor(plan.id);
    showToast("Vlastný cvik sa pridal do tréningu.");
  }
  else if (action === "back-to-picker") exercisePicker(button.dataset.plan, button.dataset.index === "" ? null : Number(button.dataset.index), button.dataset.mode);
  else if (action === "back-to-plan") planEditor(id);
  else if (action === "close-overlay") closeOverlay();
  else if (action === "back-overlay") { overlay.innerHTML = overlayBackContent; overlayBackContent = ""; }
  else if (action === "exercise-info") showExerciseInfo(name);
  else if (action === "replace-exercise") exercisePicker(id, Number(index), mode || "replace");
  else if (action === "add-exercise") exercisePicker(id, null, "add");
  else if (action === "choose-exercise") {
    const plan = data.plans.find(item => item.id === button.dataset.plan);
    if (mode === "session" && activeSession) {
      activeSession.exercises[Number(index)] = makeSessionExercise(name);
      saveActiveSession(); closeOverlay(); render(); showToast("Cvik sa zmenil iba v tomto tréningu.");
    } else {
      if (plan) { if (mode === "add") plan.exercises.push(name); else plan.exercises[Number(index)] = name; persist(); }
      planEditor(button.dataset.plan);
    }
  }
  else if (action === "remove-exercise") {
    const plan = data.plans.find(item => item.id === id); if (plan) { plan.exercises.splice(Number(index), 1); persist(); planEditor(id); }
  }
  else if (action === "collapse-exercise") { activeSession.exercises[Number(index)].collapsed = !activeSession.exercises[Number(index)].collapsed; saveActiveSession(); render(); }
  else if (action === "toggle-set") { const target = activeSession.exercises[Number(index)].sets[Number(set)]; target.done = !target.done; saveActiveSession(); render(); }
  else if (action === "toggle-warmup") {
    const exercise = activeSession.exercises[Number(index)], target = exercise.sets[Number(set)];
    target.warmup = !target.warmup;
    if (target.warmup && exercise.sets.filter(item => !item.warmup).length < exercise.targetSets) {
      const previous = [...exercise.sets].reverse().find(item => !item.warmup);
      exercise.sets.push({ weight: previous?.weight ?? 0, reps: exercise.min, warmup: false, done: false });
    }
    saveActiveSession(); render();
  }
  else if (action === "add-set") { const exercise = activeSession.exercises[Number(index)]; const previous = exercise.sets.at(-1); exercise.sets.push({ weight: previous?.weight ?? 0, reps: exercise.min, warmup: false, done: false }); saveActiveSession(); render(); }
  else if (action === "remove-set") { const exercise = activeSession.exercises[Number(index)]; if (exercise.sets.length > 1) exercise.sets.splice(Number(set), 1); saveActiveSession(); render(); }
  else if (action === "finish-session") finishSession();
  else if (action === "cancel-session") {
    overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Zrušiť tréning?</h2><p class="muted small">Neuložené série z tohto tréningu sa zahodia.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="button-row"><button class="button ghost" data-action="close-overlay">Pokračovať v tréningu</button><button class="button danger" data-action="confirm-cancel-session">Zrušiť tréning</button></div></section></div>`;
  }
  else if (action === "start-rest") { activeSession.restEndsAt = Date.now() + 90000; saveActiveSession(); render(); }
  else if (action === "start-test") beginTestMode();
  else if (action === "test-prev-week") shiftTestWeek(-1);
  else if (action === "test-next-week") shiftTestWeek(1);
  else if (action === "end-test") endTestMode();
  else if (action === "history-prev") { historyMonth = new Date(historyMonth.getFullYear(),historyMonth.getMonth()-1,1); historyDay = dateKey(historyMonth); render(); }
  else if (action === "history-next") { historyMonth = new Date(historyMonth.getFullYear(),historyMonth.getMonth()+1,1); historyDay = dateKey(historyMonth); render(); }
  else if (action === "select-history-day") { historyDay = button.dataset.date; render(); }
  else if (action === "add-weigh-in") showWeightSheet();
  else if (action === "save-weigh-in") {
    const kg = numberValue(document.querySelector("#weight-entry")?.value);
    if (kg > 0) { data.weighIns.push({ id: crypto.randomUUID(), date: new Date().toISOString(), kg }); persist(); closeOverlay(); render(); showToast("Hmotnosť sa uložila."); }
  }
  else if (action === "export-backup") exportBackup();
  else if (action === "import-backup") fileInput.click();
});

document.addEventListener("input", event => {
  const input = event.target;
  if (input.matches("[data-session][data-set][data-field]") && activeSession) {
    const set = activeSession.exercises[Number(input.dataset.session)].sets[Number(input.dataset.set)];
    set[input.dataset.field] = input.value;
    saveActiveSession();
  }
});
document.addEventListener("change", event => {
  if (event.target.id === "exercise-select") { selectedExercise = event.target.value; render(); }
});
fileInput.addEventListener("change", () => { if (fileInput.files?.[0]) importBackup(fileInput.files[0]); fileInput.value = ""; });
overlay.addEventListener("click", event => { if (event.target.classList.contains("overlay")) closeOverlay(); });

async function requestPersistentStorage() {
  try {
    if (!navigator.storage?.persist) { persistence = "Lokálne úložisko je aktívne; pravidelne ukladaj zálohu."; return; }
    let granted = await navigator.storage.persisted();
    if (!granted) granted = await navigator.storage.persist();
    persistence = granted ? "Uložené v iPhone · trvalé úložisko povolené" : "Uložené v iPhone · odporúčaná pravidelná záloha";
  } catch (_) { persistence = "Uložené v iPhone · odporúčaná pravidelná záloha"; }
  if (tab === "settings" && !activeSession) { const status = document.querySelector("#persistence-status"); if (status) status.textContent = persistence; }
}

if (!testState.enabled) localStorage.removeItem(TEST_STORE_KEY);
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(() => {});
render();
requestPersistentStorage();
