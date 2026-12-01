const STORE_KEY = "seria-training-v1";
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
  ["Drep na multipresse", "Nohy", ["Leg press", "Goblet drep"]],
  ["Zakopávanie v ľahu", "Zadná strana nôh", ["Zakopávanie v sede", "Rumunský mŕtvy ťah s jednoručkami"]],
  ["Pallof press", "Stred tela", ["Dead bug", "Plank"]]
].map(([name, group, alternatives]) => ({ name, group, alternatives, sets: 3, min: 8, max: 12 }));

const DEFAULT_DATA = {
  plans: [
    { id: "A", title: "Tréning A", subtitle: "Základný full body", exercises: ["Leg press", "Tlaky na stroji na prsia", "Sťahovanie kladky na chrbát", "Rumunský mŕtvy ťah s jednoručkami", "Tlaky na ramená na stroji", "Dead bug"] },
    { id: "B", title: "Tréning B", subtitle: "Full body s obmenou cvikov", exercises: ["Goblet drep", "Tlaky na šikmej lavičke s jednoručkami", "Príťahy na stroji s oporou hrudníka", "Hip thrust", "Upažovanie s jednoručkami", "Bicepsové zdvihy s jednoručkami", "Pallof press"] }
  ], records: [], weighIns: []
};

const app = document.querySelector("#app");
const overlay = document.querySelector("#overlay");
const nav = document.querySelector(".tabbar");
const fileInput = document.querySelector("#import-file");
let data = loadData();
let tab = "home";
let activeSession = loadActiveSession();
let selectedExercise = "Leg press";
let persistence = "Kontrola zabezpečenia úložiska…";
let toastTimer;

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.plans) && Array.isArray(saved.records) && Array.isArray(saved.weighIns)) return saved;
  } catch (_) {}
  return structuredClone(DEFAULT_DATA);
}
function loadActiveSession() {
  try { return JSON.parse(localStorage.getItem("seria-active-session-v1")) || null; } catch (_) { return null; }
}
function saveActiveSession() {
  if (activeSession) localStorage.setItem("seria-active-session-v1", JSON.stringify(activeSession));
  else localStorage.removeItem("seria-active-session-v1");
}
function persist() {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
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
  app.innerHTML = activeSession ? renderSession() : ({ home: renderHome, plans: renderPlans, progress: renderProgress, settings: renderSettings }[tab]());
  if (!activeSession && tab === "settings") {
    const target = document.querySelector("#persistence-status");
    if (target) target.textContent = persistence;
  }
}
function recordsThisWeek() {
  const now = new Date();
  const day = (now.getDay() + 6) % 7;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
  start.setHours(0, 0, 0, 0);
  return data.records.filter(record => new Date(record.date) >= start).length;
}
function pageHeader(title, eyebrow = "SILNEJŠÍ KAŽDÝ TÝŽDEŇ") {
  return `<header class="topline"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1></div><div class="iconmark">✳</div></header>`;
}
function planCard(plan, action = "start-plan") {
  return `<button class="plan-card" data-action="${action}" data-id="${esc(plan.id)}"><span class="plan-badge">${esc(plan.id)}</span><span class="plan-copy"><strong>${esc(plan.title)}</strong><small>${plan.exercises.length} cvikov · približne 60–75 min</small><small>${esc(plan.subtitle)}</small></span><span class="arrow">↗</span></button>`;
}
function renderHome() {
  return `<section class="page">${pageHeader("Tvoj tréning")}
    <div class="grid2">
      <article class="card metric"><div class="label">TENTO TÝŽDEŇ</div><strong>${recordsThisWeek()} / 2</strong><div class="hint">tréningy</div></article>
      <article class="card metric"><div class="label">ZÁZNAMOV</div><strong>${data.records.length}</strong><div class="hint">dokončených tréningov</div></article>
    </div>
    <section class="section"><p class="section-title">VYBER TRÉNING</p><div class="plan-list">${data.plans.map(plan => planCard(plan)).join("")}</div></section>
    <section class="section"><p class="section-title">TVOJ POSTUP</p><article class="card callout">Zapisuj každú sériu. Pri ďalšom tréningu uvidíš posledné váhy a návrh, ako napredovať.</article></section>
  </section>`;
}
function renderPlans() {
  return `<section class="page">${pageHeader("Moje tréningy", "DVA DNI V TÝŽDNI")}
    <p class="intro">Dva full-body plány s obmenou cvikov. Vyber A alebo B podľa toho, na čo máš dnes chuť.</p>
    <div class="plan-list">${data.plans.map(plan => `<div>${planCard(plan)}<button class="button secondary full" data-action="edit-plan" data-id="${esc(plan.id)}">↔&nbsp; Upraviť cviky</button></div>`).join("")}</div>
  </section>`;
}
function exInfo(name) { return LIBRARY.find(item => item.name === name) || { name, group: "Vlastný cvik", alternatives: [], sets: 3, min: 8, max: 12 }; }
function planEditor(planId) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan) return;
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>Upraviť ${esc(plan.title)}</h2><p class="muted small">Vymeň, pridaj alebo odstráň cviky.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div>
    <div id="editor-list">${plan.exercises.map((name, index) => { const ex = exInfo(name); return `<div class="exercise-row"><div class="exercise-copy"><strong>${esc(ex.name)}</strong><small>${esc(ex.group)} · ${ex.sets} × ${ex.min}–${ex.max}</small></div><button class="round-button" data-action="replace-exercise" data-id="${esc(plan.id)}" data-index="${index}" aria-label="Vymeniť cvik">↔</button><button class="round-button danger" data-action="remove-exercise" data-id="${esc(plan.id)}" data-index="${index}" aria-label="Odstrániť cvik">−</button></div>`; }).join("")}</div>
    <div class="editor-actions"><button class="button secondary" data-action="add-exercise" data-id="${esc(plan.id)}">＋ Pridať cvik</button><button class="button primary" data-action="close-overlay">Hotovo</button></div>
    <p class="notice">Každý cvik má prednastavené 3 série po 8–12 opakovaní. Váhu zvoľ tak, aby si udržal/a pohodlnú techniku.</p>
  </section></div>`;
}
function exercisePicker(planId, index, mode) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan) return;
  const current = index == null ? null : exInfo(plan.exercises[index]);
  let choices = LIBRARY.filter(item => !current || item.name !== current.name);
  if (mode === "replace" && current) {
    const preferred = new Set([...(current.alternatives || []), ...LIBRARY.filter(item => item.group === current.group).map(item => item.name)]);
    choices = choices.sort((a, b) => Number(preferred.has(b.name)) - Number(preferred.has(a.name)));
  }
  overlay.innerHTML = `<div class="overlay"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><div><h2>${mode === "add" ? "Pridať cvik" : "Vybrať alternatívu"}</h2><p class="muted small">Vyber cvik zo zoznamu.</p></div><button class="sheet-close" data-action="close-overlay" aria-label="Zavrieť">×</button></div><div class="choice-list">${choices.map(item => `<button class="choice" data-action="choose-exercise" data-plan="${esc(planId)}" data-index="${index ?? ""}" data-mode="${mode}" data-name="${esc(item.name)}"><strong>${esc(item.name)}</strong><small>${esc(item.group)}</small></button>`).join("")}</div></section></div>`;
}
function startSession(planId) {
  const plan = data.plans.find(item => item.id === planId);
  if (!plan) return;
  activeSession = { planId, title: plan.title, exercises: plan.exercises.map(name => {
    const info = exInfo(name), last = previousSets(name);
    return { name, group: info.group, min: info.min, max: info.max, targetSets: info.sets, sets: Array.from({ length: info.sets }, (_, index) => ({ weight: last[index]?.weight ?? last[0]?.weight ?? 0, reps: last[index]?.reps ?? info.min, done: false })) };
  }) };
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
  if (last.length >= exercise.targetSets && last.every(set => Number(set.reps) >= exercise.max)) {
    const increment = Math.max(...last.map(set => Number(set.weight) || 0)) < 20 ? 1 : 2.5;
    return `Minule si splnil/a cieľ. Skús +${fmt(increment)} kg.`;
  }
  return "Zopakuj minulú váhu a skús pridať opakovania.";
}
function renderSession() {
  const rows = activeSession.exercises.map((exercise, ei) => `<article class="card exercise-session">
    <button class="exercise-toggle" data-action="collapse-exercise" data-index="${ei}"><span><strong>${esc(exercise.name)}</strong><small class="muted" style="display:block;margin-top:5px">${esc(exercise.group)} · ${exercise.targetSets} × ${exercise.min}–${exercise.max}</small></span><span>${exercise.collapsed ? "⌄" : "⌃"}</span></button>
    ${exercise.collapsed ? "" : `<p class="suggestion">${esc(nextSuggestion(exercise))}</p>${previousSets(exercise.name).length ? `<p class="last-line">Minule: ${previousSets(exercise.name).map(set => `${fmt(set.weight)} kg × ${set.reps}`).join(" · ")}</p>` : ""}
    <div class="set-head"><span>SÉRIA</span><span>KG</span><span>OPAK.</span><span>✓</span></div>
    ${exercise.sets.map((set, si) => `<div class="set-row"><span class="set-index">${si + 1}</span><input class="field" inputmode="decimal" aria-label="Séria ${si + 1}, kilogramy" value="${esc(set.weight)}" data-session="${ei}" data-set="${si}" data-field="weight"><input class="field" inputmode="numeric" aria-label="Séria ${si + 1}, opakovania" value="${esc(set.reps)}" data-session="${ei}" data-set="${si}" data-field="reps"><button class="check-set ${set.done ? "done" : ""}" data-action="toggle-set" data-index="${ei}" data-set="${si}" aria-label="${set.done ? "Odškrtnúť" : "Označiť hotovú"}">${set.done ? "●" : "○"}</button></div>`).join("")}
    <button class="add-set" data-action="add-set" data-index="${ei}">＋ Pridať sériu</button>`}
  </article>`).join("");
  const canFinish = activeSession.exercises.some(exercise => exercise.sets.some(set => set.done));
  return `<section class="page"><div class="session-head"><p class="eyebrow">${esc(activeSession.title.toUpperCase())}</p><h1 class="session-title">Zapisuj série</h1><p class="muted small">Zaznač váhu a opakovania, potom sériu odškrtni.</p></div>${rows}<button class="button primary full" data-action="finish-session" ${canFinish ? "" : "disabled"}>Dokončiť tréning</button><button class="button ghost full" style="margin-top:8px" data-action="cancel-session">Zrušiť tréning</button></section>`;
}
function renderProgress() {
  const names = [...new Set([...data.records.flatMap(record => record.exercises.map(item => item.name)), ...data.plans.flatMap(plan => plan.exercises)])].sort();
  if (!names.includes(selectedExercise)) selectedExercise = names[0] || "Leg press";
  const points = data.records.flatMap(record => record.exercises.filter(item => item.name === selectedExercise).flatMap(item => item.sets.map(set => ({ date: record.date, weight: Number(set.weight) || 0 })))).sort((a, b) => new Date(a.date) - new Date(b.date));
  const best = points.length ? Math.max(...points.map(point => point.weight)) : 0;
  return `<section class="page">${pageHeader("Tvoj progres", "SLEDUJ, AKO SILNIEŠ")}
    <select class="select" id="exercise-select" aria-label="Vyber cvik">${names.map(name => `<option ${name === selectedExercise ? "selected" : ""}>${esc(name)}</option>`).join("")}</select>
    <div class="grid2 section"><article class="card metric"><div class="label">OSOBNÝ REKORD</div><strong>${fmt(best)} kg</strong><div class="hint">${esc(selectedExercise)}</div></article><article class="card metric"><div class="label">TRÉNINGY</div><strong>${data.records.length}</strong><div class="hint">zaznamenané spolu</div></article></div>
    <section class="section"><p class="section-title">VÝVOJ PRACOVNEJ VÁHY</p><article class="card chart-card">${points.length ? chartSvg(points) : `<div class="empty">Po prvom tréningu sa tu zobrazí graf váhy.</div>`}</article></section>
    <section class="section"><div style="display:flex;justify-content:space-between;align-items:center"><h2>Telesná hmotnosť</h2><button class="round-button" data-action="add-weigh-in" aria-label="Pridať hmotnosť">＋</button></div><p class="muted small">Voliteľné: raz týždenne si zapíš hmotnosť.</p><div class="record-list">${[...data.weighIns].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,8).map(item=>`<div class="record-row"><span>${dateLabel(item.date)}</span><strong>${fmt(item.kg)} kg</strong></div>`).join("") || `<div class="notice">Zatiaľ nemáš žiadne merania.</div>`}</div></section>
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
    <section class="section"><p class="section-title">TVOJE ÚDAJE</p><article class="card"><p class="storage-status"><span class="green-dot"></span><span id="persistence-status">${esc(persistence)}</span></p><p class="muted small">Tréningy sa ukladajú na tomto iPhone. Aplikácia neposiela tvoje tréningové údaje na server.</p><div class="button-row"><button class="button secondary" data-action="export-backup">Uložiť zálohu</button><button class="button ghost" data-action="import-backup">Obnoviť zálohu</button></div></article></section>
    <section class="section"><p class="section-title">INŠTALÁCIA</p><article class="card callout">V Safari otvor stránku aplikácie, ťukni na <strong>Zdieľať</strong> a vyber <strong>Pridať na plochu</strong>. Potom ju otvor ikonou „Séria“. Po prvom načítaní funguje aj bez internetu.</article></section>
    <section class="section"><p class="section-title">O APLIKÁCII</p><article class="card callout">Dva upraviteľné full-body plány, checklist sérií, návrh progresu, osobné rekordy a voliteľné meranie hmotnosti.</article></section>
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
  const exercises = activeSession.exercises.map(exercise => ({ name: exercise.name, sets: exercise.sets.filter(set => set.done).map(set => ({ weight: numberValue(set.weight), reps: numberValue(set.reps) })) })).filter(item => item.sets.length);
  if (!exercises.length) return;
  data.records.push({ id: crypto.randomUUID(), date: new Date().toISOString(), planId: activeSession.planId, planName: activeSession.title, exercises });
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
      if (!Array.isArray(candidate.plans) || !Array.isArray(candidate.records) || !Array.isArray(candidate.weighIns)) throw new Error("Nesprávny formát zálohy.");
      data = candidate; persist(); closeOverlay(); render(); showToast("Záloha bola obnovená.");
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
  else if (action === "close-overlay") closeOverlay();
  else if (action === "replace-exercise") exercisePicker(id, Number(index), "replace");
  else if (action === "add-exercise") exercisePicker(id, null, "add");
  else if (action === "choose-exercise") {
    const plan = data.plans.find(item => item.id === button.dataset.plan);
    if (plan) { if (mode === "add") plan.exercises.push(name); else plan.exercises[Number(index)] = name; persist(); }
    planEditor(button.dataset.plan);
  }
  else if (action === "remove-exercise") {
    const plan = data.plans.find(item => item.id === id); if (plan) { plan.exercises.splice(Number(index), 1); persist(); planEditor(id); }
  }
  else if (action === "collapse-exercise") { activeSession.exercises[Number(index)].collapsed = !activeSession.exercises[Number(index)].collapsed; saveActiveSession(); render(); }
  else if (action === "toggle-set") { const target = activeSession.exercises[Number(index)].sets[Number(set)]; target.done = !target.done; saveActiveSession(); render(); }
  else if (action === "add-set") { const exercise = activeSession.exercises[Number(index)]; const previous = exercise.sets.at(-1); exercise.sets.push({ weight: previous?.weight ?? 0, reps: exercise.min, done: false }); saveActiveSession(); render(); }
  else if (action === "finish-session") finishSession();
  else if (action === "cancel-session") { activeSession = null; saveActiveSession(); render(); }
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

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(() => {});
render();
requestPersistentStorage();
