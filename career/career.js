// Data lives in company-data.js (window.CAREER_DATA), shared with the
// advisory pages' proof-point cards — edit role/company data there, not here.
const {MIN_YEAR, MAX_YEAR, PRESENT, primary, ongoing, education} = window.CAREER_DATA;

const TAIL_YEARS = 1.5;      // visual "fade" length for an unknown start, anchored to the known end
const THIN_ROW_H = 30, THIN_ROW_GAP = 11;   // compact "sparkline" rows, used for primary/education
const ONGOING_ROW_H = 26, ONGOING_ROW_GAP = 6; // tighter still: the ongoing band genuinely needs more rows

function pct(v){ return ((v - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100; }
function fmtYear(v){ if(v === "present") return "Present"; return Math.floor(v); }
function dateLabel(item){
  const s = item.openStart ? "?" : fmtYear(item.start);
  const e = fmtYear(item.end);
  return `${s} \u2192 ${e}`;
}
// Resolve the span actually drawn on the chart: a known start/end, or a short
// fading "tail" ending at the known anchor when the other end is unconfirmed.
function displaySpan(item){
  const end = item.end === "present" ? PRESENT : item.end;
  if(item.openStart) return [Math.max(end - TAIL_YEARS, MIN_YEAR), end];
  return [item.start, end];
}
// Greedy interval packing: assign each item to the first row whose last bar
// ends at or before this item's start, so true overlaps get their own row.
function packRows(items){
  // Items with a pinned forceRow sit where they're told, overlap and all —
  // they don't reserve the row for anyone else and don't get bumped themselves.
  const normal = items.filter(i => i.forceRow === undefined);
  const forced = items.filter(i => i.forceRow !== undefined);
  const rows = []; // each: last displayEnd placed in that row
  const placed = normal.map(item => ({item, span: displaySpan(item)}))
                       .sort((a,b) => a.span[0] - b.span[0]);
  placed.forEach(p => {
    let row = rows.findIndex(lastEnd => lastEnd <= p.span[0]);
    if(row === -1){ row = rows.length; rows.push(-Infinity); }
    rows[row] = p.span[1];
    p.row = row;
  });
  const forcedPlaced = forced.map(item => ({item, span: displaySpan(item), row: item.forceRow}));
  const rowCount = Math.max(rows.length, ...forcedPlaced.map(p => p.row + 1), 1);
  return {placed: placed.concat(forcedPlaced), rowCount};
}

// axis ticks every 2 years
const axis = document.getElementById("axis");
for(let y = 1994; y <= 2026; y += 2){
  const t = document.createElement("div");
  t.className = "tick";
  t.style.left = pct(y) + "%";
  t.textContent = y;
  axis.appendChild(t);
}

// One treatment everywhere: a thin duration line with the logo riding in the
// middle of its own span. Contiguous items (no gap between end and next start)
// naturally read as one continuous line — that's what makes Heroku->Salesforce
// look like a single chapter, with no special-case code needed for it.
function renderBar(item, row, laneEl, bandKind, rowH, rowGap){
  const [dispStart, dispEnd] = displaySpan(item);
  const left = pct(dispStart);
  const width = Math.max(pct(dispEnd) - left, 2.2);

  const bar = document.createElement("div");
  bar.className = "spark"
    + (bandKind !== "ongoing" ? " " + bandKind : "")
    + (item.openStart ? " fade-left" : "");
  bar.style.left = left + "%";
  bar.style.width = width + "%";
  bar.style.top = (row * (rowH + rowGap)) + "px";
  bar.style.height = rowH + "px";
  bar.title = item.org + " — " + item.title + " (" + dateLabel(item) + ")";

  const line = document.createElement("div");
  line.className = "spark-line"
    + (item.end === "present" ? " forever" : "")
    + (item.softEnd ? " soft-right" : "")
    + (item.softStart ? " soft-left" : "");
  bar.appendChild(line);

  const chip = document.createElement("div");
  chip.className = "spark-chip" + (item.initials ? " initials" : "");
  if(item.logo){
    const img = document.createElement("img");
    img.src = item.logo; img.alt = item.org;
    chip.appendChild(img);
  } else if(item.initials){
    chip.textContent = item.initials;
  }
  bar.appendChild(chip);

  bar.addEventListener("click", () => openCard(item));
  laneEl.appendChild(bar);
}

function renderBand(items, laneEl, bandKind, rowH, rowGap){
  rowH = rowH || THIN_ROW_H; rowGap = rowGap || THIN_ROW_GAP;
  const {placed, rowCount} = packRows(items);
  laneEl.style.height = (rowCount * (rowH + rowGap) - rowGap) + "px";
  placed.forEach(p => renderBar(p.item, p.row, laneEl, bandKind, rowH, rowGap));
}

renderBand(primary, document.getElementById("lane-primary"), "primary");
renderBand(ongoing, document.getElementById("lane-ongoing"), "ongoing", ONGOING_ROW_H, ONGOING_ROW_GAP);
renderBand(education, document.getElementById("lane-education"), "edu");

// Three independent spines (one per band) instead of one merged list — a
// single interleaved feed of 29 items read as overpopulated. Splitting by
// band matches the horizontal chart's own grouping and lets each section
// breathe. Within a band: current items first (newest-started first), then
// past items, most recently ended first.
function sortForVertical(items){
  const copy = items.map(i => ({...i}));
  copy.forEach(i => {
    i.sortEnd = i.end === "present" ? Infinity : i.end;
    i.isCurrent = i.sortEnd >= PRESENT;
  });
  copy.sort((a,b) => {
    if(a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
    if(a.isCurrent) return b.start - a.start;
    return (b.sortEnd - a.sortEnd) || (b.start - a.start);
  });
  return copy;
}

function buildVerticalSection(items, kind, containerId){
  const list = document.getElementById(containerId);
  list.innerHTML = "";
  sortForVertical(items).forEach(item => {
    const row = document.createElement("div");
    row.className = "vt-item " + (kind !== "primary" ? kind : "");
    row.innerHTML = `<div class="vt-dot"></div>`;

    const card = document.createElement("div");
    card.className = "vt-card";

    const chip = document.createElement("div");
    chip.className = "vt-chip";
    if(item.logo){
      const img = document.createElement("img");
      img.src = item.logo; img.alt = item.org;
      chip.appendChild(img);
    } else if(item.initials){
      chip.textContent = item.initials;
    }
    card.appendChild(chip);

    const body = document.createElement("div");
    body.className = "vt-body";
    body.innerHTML = `
      <div class="vt-org">${item.org}</div>
      <div class="vt-title">${item.title}</div>
      <div class="vt-dates">${dateLabel(item)}</div>
    `;
    card.appendChild(body);
    row.appendChild(card);
    row.addEventListener("click", () => openCard(item));
    list.appendChild(row);
  });
}

function buildVertical(){
  buildVerticalSection(primary, "primary", "vt-list-primary");
  buildVerticalSection(ongoing, "ongoing", "vt-list-ongoing");
  buildVerticalSection(education, "edu", "vt-list-education");
}
buildVertical();

const btnH = document.getElementById("btn-horizontal");
const btnV = document.getElementById("btn-vertical");
const chartView = document.getElementById("chart-view");
const vtView = document.getElementById("vt-view");
btnH.addEventListener("click", () => {
  btnH.classList.add("active"); btnV.classList.remove("active");
  chartView.style.display = ""; vtView.classList.remove("open");
});
btnV.addEventListener("click", () => {
  btnV.classList.add("active"); btnH.classList.remove("active");
  chartView.style.display = "none"; vtView.classList.add("open");
});

// On a phone-sized screen, the vertical layout reads far better than the
// horizontal chart, so default to it there. This only sets the starting
// view; the toggle still works normally either way.
if(window.matchMedia("(max-width: 768px)").matches){
  btnV.click();
}

const overlay = document.getElementById("overlay");
const cardLogo = document.getElementById("card-logo");
const cardOrg = document.getElementById("card-org");
const cardTitle = document.getElementById("card-title");
const cardDates = document.getElementById("card-dates");
const cardStats = document.getElementById("card-stats");
const cardNote = document.getElementById("card-note");

function openCard(item){
  cardLogo.innerHTML = "";
  if(item.logo){
    const img = document.createElement("img");
    img.src = item.logo; img.alt = item.org;
    cardLogo.appendChild(img);
  } else if(item.initials){
    cardLogo.textContent = item.initials;
  }
  cardOrg.textContent = item.org;
  cardTitle.textContent = item.title;
  if(item.start !== undefined){
    cardDates.textContent = dateLabel(item);
    cardDates.className = "card-dates" + (item.confirmed === false ? " approx" : "");
  } else {
    cardDates.textContent = "Dates not yet placed";
    cardDates.className = "card-dates approx";
  }
  cardStats.innerHTML = "";
  if(item.stats && item.stats.length){
    item.stats.forEach(s => {
      const li = document.createElement("li");
      li.textContent = s;
      cardStats.appendChild(li);
    });
  }
  cardNote.textContent = item.note || "";
  showActivity(item);
  overlay.classList.add("open");
}

// Year-by-year list with links (e.g. Black Hat talks). Shows the snapshot from
// company-data.js right away, then swaps in the maintained list once it loads.
const activityCache = {};
let openItem = null;
function showActivity(item){
  openItem = item;
  const old = document.getElementById("card-activity");
  if(old) old.remove();
  const a = item.activity;
  if(!a) return;
  const box = document.createElement("div");
  box.id = "card-activity"; box.className = "card-activity";
  cardStats.after(box);
  renderActivity(box, a.title, activityCache[a.src] || a.years);
  if(!a.src || activityCache[a.src]) return;
  fetch(a.src).then(r => { if(!r.ok) throw new Error(r.status); return r.json(); }).then(data => {
    if(!Array.isArray(data.years) || !data.years.length) return;
    if(openItem === item) renderActivity(box, a.title, data.years);
    activityCache[a.src] = data.years;
  }).catch(() => {});
}
function renderActivity(box, title, years){
  const frag = document.createDocumentFragment();
  const h = document.createElement("h3");
  h.textContent = title;
  frag.appendChild(h);
  years.forEach(y => {
    const row = document.createElement("div"); row.className = "act-year";
    const label = document.createElement("span"); label.className = "act-label"; label.textContent = y.year;
    const ul = document.createElement("ul");
    y.items.forEach(t => {
      const li = document.createElement("li");
      const safe = /^https:\/\//.test(t.url || "");
      const el = document.createElement(safe ? "a" : "span");
      el.textContent = t.what;
      if(safe){ el.href = t.url; el.target = "_blank"; el.rel = "noopener"; }
      li.appendChild(el);
      if(t.role){ const r = document.createElement("small"); r.textContent = t.role; li.appendChild(r); }
      ul.appendChild(li);
    });
    row.append(label, ul); frag.appendChild(row);
  });
  box.replaceChildren(frag);
}
document.getElementById("card-close").addEventListener("click", () => overlay.classList.remove("open"));
overlay.addEventListener("click", (e) => { if(e.target === overlay) overlay.classList.remove("open"); });
