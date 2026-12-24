const MIN_YEAR = 1992.5, MAX_YEAR = 2027.4, PRESENT = 2026.98;

const primary = [
  {org:"Independent Consulting", title:"Desktop Support, Hardware & Software Deployments and Migrations", start:1993.0, end:1998.0, confirmed:true, logo:null, initials:"IA",
   stats:["Subcontracted to PhazeOne ISP"]},
  {org:"ADT Security", title:"Customer Service Specialist & Tech Support (ADT-Tyco)", start:1998.0, end:2000.0, confirmed:true, logo:"icons/adt.png", stats:[]},
  {org:"The Salvation Army", title:"Software Support Specialist II", start:2000.0, end:2003.0, confirmed:true, logo:"icons/salvation-army.png",
   stats:["Administered Lotus Domino/Notes, Novell Networks, Windows for Workgroups, NT 4.0, and Windows 2000 domains","Supported Corel productivity software and FoxPro databases","Ran backup and disaster recovery on Veritas Backup Exec; owned BCP and DRP","Managed WatchGuard and Novell BorderManager firewalls","Led IPX/SPX to IPv4 network migrations"]},
  {org:"Eclectix LLC", title:"Owner / Network Engineer", start:2002.5, end:2006.0, confirmed:true, logo:null, initials:"IA", forceRow:0,
   stats:["Built a financial-model calculator helping customers understand cost structures for enterprise vulnerability management and AppSec strategy","Practice Principal: audit, risk, and compliance engagements","Subcontracted to Micrologix and Pomeroy","Customers spanned grocery distribution, accounting, construction, architecture, mortgage brokerage, churches, and financial services","Ran concurrently with full-time employment at The Salvation Army and FishNet Security — shown inline with the main chain for timeline clarity, not as a sequential role"]},
  {org:"FishNet Security", title:"Director of Strategic Solutions", start:2004.25, end:2007.83, confirmed:true, logo:"icons/fishnet.png",
   stats:["Practice Principal, led the audit, risk, and compliance business","Hands-on global security assessments: PCI, HIPAA, ISO audits, pen testing, architecture review, social engineering","Forward-deployed for high-profile incident, breach response, and forensics work"]},
  {org:"WhiteHat Security", title:"Director of Solutions Architecture", start:2007.83, end:2009.75, confirmed:true, logo:"icons/whitehat.png",
   stats:["Owned GTM, messaging, sales, and competitive positioning","Designed and deployed a financial model calculator for enterprise vulnerability management and AppSec cost structures","WhiteHat Security was later acquired and is now part of Synopsys"]},
  {org:"McAfee", title:"Product Manager, SaaS", start:2009.75, end:2010.75, confirmed:true, logo:"icons/mcafee.png",
   stats:["GM of the McAfee SECURE vulnerability management platform for the SaaS business unit","First product manager over the business; led a global team of 75+ across marketing, sales, and development"]},
  {org:"Zynga", title:"Manager, Security Response", start:2010.75, end:2012.17, confirmed:true, logo:"icons/zynga.png",
   stats:["Managed CSIRT, Forensics, Abuse, and eCrime teams (~25 people)","Zynga doubled headcount and expanded internationally during this period, as Amazon's top EC2 user, without the software juggernaut getting blocked"]},
  {org:"Black Hat", title:"General Manager", start:2012.17, end:2014.0, confirmed:true, logo:"icons/blackhat.png",
   stats:["Led design, organization, and execution for Black Hat USA, Europe, and Abu Dhabi","Planned and executed 20+ events in 6 countries, including dignitary protection","Team of 12 plus 80+ onsite personnel and 100 volunteers for the USA event","Chaired the 22-seat review board recruiting and programming research globally","Hosted the Q&A with NSA Director Gen. Keith Alexander at Black Hat USA 2013","Spoke at Black Hat multiple times across his tenure there"]},
  {org:"Rapid7", title:"Global Security Strategist", start:2014.0, end:2016.17, confirmed:true, logo:"icons/rapid7.png",
   stats:["Company spokesperson — keynotes and briefings at major industry events","Delivered the capstone keynote at SecTor 2015","Legislative support and hands-on trainings for USSS, NSA, DHS, WH-NSC, DoJ","Exited via IPO"]},
  {org:"Heroku", title:"Chief Information Security Officer", start:2016.42, end:2019.33, confirmed:true, logo:"icons/heroku.png", softEnd:true,
   stats:["Built the compliance program from scratch: ISO 27001/27017/27018, SOC 1/2/3, PCI DSS Level 1 Service Provider, HIPAA BAA","Signup volume tripled, application deployments grew 5x, enterprise contract business grew 18x","Brought Heroku Private Spaces, Shield Spaces, Postgres BYOK, and Audit Trails to market"]},
  {org:"Salesforce", title:"VP, Strategy and Trust", start:2019.33, end:2021.5, confirmed:true, logo:"icons/salesforce.png", softStart:true,
   stats:["Served in the Office of the CISO, developing quantitative risk models to prioritize security investment across Salesforce's public cloud portfolio","Led the integration of Heroku's legal, business, and security services into Salesforce"]},
  {org:"Vista Equity Partners", title:"Executive Director, Deputy CISO", start:2021.5, end:2023.75, confirmed:true, logo:"icons/vista.png",
   stats:["100+ acquisition cyber & technology risk diligences, partnering alongside the core deal team","Quarterbacked incident response across multiple portfolio companies at once","Guided 50+ CISO transitions, both directions, across the portfolio"]},
  {org:"Independent Strategic Advisor", title:"Advisory", start:2023.75, end:2024.75, confirmed:true, logo:null, initials:"IA",
   stats:["Confidential CISO advisor to a frontier AI model company","Named engagement: Deepwatch CISO, Mar–Aug 2024","Led cyber M&A diligence and integration for an AI SaaS company's acquisition"]},
  {org:"Bugcrowd", title:"Chief Strategy & Trust Officer", start:2024.75, end:2027.0, confirmed:true, logo:"icons/bugcrowd.png",
   stats:["Oversees PenTest, Red Team, Triage, HackerOps, Support, Live Hacking Events, Escalations & Appeals","Sponsoring executive and ISSO for Bugcrowd's FedRAMP (Rev 5) Moderate authorization","Series E-backed platform serving 1,200+ customers including OpenAI, Google, Meta, and T-Mobile"]},
];

const ongoing = [
  {org:"Bugcrowd Advisory Board", title:"Board seat, pre-employment", start:2013.92, end:2024.75, confirmed:true, logo:"icons/bugcrowd.png",
   stats:["Advisory board seat for ~11 years, preceding full-time employment as CSTO"]},
  {org:"Black Hat", title:"Advisory Board · CISO Summit · Innovation Spotlight", start:2014.0, end:"present", confirmed:true, logo:"icons/blackhat.png",
   stats:["Global Review Board member since stepping down as GM","Leads the CISO Summit","Judges the Innovation Spotlight competition","Formal Black Hat speaker coach — built speaking teams, shaped positioning and delivery","Spoken at Black Hat multiple times"]},
  {org:"(ISC)\u00b2", title:"North American Advisory Board", start:2014.08, end:2019.0, confirmed:true, logo:"icons/isc2.png",
   stats:["North American Advisory Board member"]},
  {org:"UT Austin", title:"Guest Lecturer, Cybersecurity Masters Program", start:2023.17, end:"present", confirmed:true, logo:"icons/ut.png",
   stats:["Faculty contributor: Security Strategy & Risk Governance, Board & Executive Communications, M&A Due Diligence & Portfolio Risk, Incident Response & Crisis Management"]},
  {org:"Momentum Cyber", title:"Advisory Council Member", start:2024.5, end:"present", confirmed:true, logo:"icons/momentum.png",
   stats:["Advisory Council Member, the only investment bank focused exclusively on cybersecurity"]},
  {org:"Center for Cybersecurity Policy and Law", title:"Advisory Committee", start:2024.67, end:"present", confirmed:true, logo:null, initials:"CP",
   stats:["Member, Hacking Policy Council — bug disclosure practice and legal protection for good-faith security research"]},
  {org:"IANS Research", title:"Faculty", start:2026.42, end:"present", confirmed:true, logo:"icons/ians.svg",
   stats:["Faculty, Incident Response & Crisis Management specialty","Faculty, Board & Executive Communications specialty"]},
  {org:"Salesforce Ventures", title:"Advisory", start:2016.42, end:"present", confirmed:false, logo:"icons/salesforce-ventures.png",
   stats:["Advisory relationship started during the Heroku years — exact start date not yet confirmed","Distinct from the Salesforce VP, Strategy and Trust role above"]},
];

const education = [
  {org:"Harvard Business School", title:"Executive Education", start:2018.0, end:2020.0, confirmed:true, logo:"icons/hbs.png",
   stats:["Night-school, completed while working full time","Program for Leadership Development (PLD29)","Changing the Game: Negotiation and Competitive Decision-Making","Corporate Directorship: Making Corporate Boards More Effective, Compensation Committees, Audit Committees"]},
  {org:"SNHU", title:"BA, General Studies — Applied Mathematics emphasis, Philosophy minor", start:2020.0, end:2021.0, confirmed:true, logo:"icons/snhu.png",
   stats:["Night-school, completed while working full time","GPA: 4.0"]},
  {org:"UT Austin", title:"MS, Information, Security, and Privacy (MSISP)", start:2021.0, end:2023.0, confirmed:true, logo:"icons/ut.png",
   stats:["Night-school, completed while working full time","GPA: 3.9633"]},
  {org:"PPMI", title:"Certification", start:2009.75, end:2009.75, confirmed:true, logo:"icons/ppmi.png",
   stats:["Earned around the start of the McAfee role"]},
  {org:"FAA", title:"Private Pilot Certificate", start:2007.83, end:2009.75, confirmed:false, logo:"icons/faa.png",
   stats:["Earned sometime during the WhiteHat Security years — exact date not yet confirmed","Flying continuously ever since"]},
  {org:"FAA", title:"Instrument Rating (IFR)", start:2023.05, end:2023.05, confirmed:false, logo:"icons/faa.png",
   stats:["Earned sometime during the Vista Equity Partners years (2021–2023) — exact date not yet confirmed","Placed right after UT Austin on the chart for layout, not as the actual date"]},
  {org:"FAA", title:"High-Performance, Complex & Technically Advanced Aircraft Endorsements", start:2016.42, end:2017.9, confirmed:false, logo:"icons/faa.png",
   stats:["Earned sometime during the Heroku years — exact date not yet confirmed"]},
];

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
    + (bandKind === "ongoing" && item.end === "present" ? " forever" : "")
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
  overlay.classList.add("open");
}
document.getElementById("card-close").addEventListener("click", () => overlay.classList.remove("open"));
overlay.addEventListener("click", (e) => { if(e.target === overlay) overlay.classList.remove("open"); });
