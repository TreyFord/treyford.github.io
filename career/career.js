const MIN_YEAR = 1992.5, MAX_YEAR = 2027.4, PRESENT = 2026.98;

const primary = [
  {org:"Independent Consulting", title:"Desktop Support, Hardware & Software Deployments and Migrations (Part Time)", start:1993.0, end:1998.0, confirmed:true, logo:null, initials:"IA",
   stats:["Desktop support, hardware upgrades, OS migrations","Dial-up set up services (soundblaster, USRobotic modems, webcams & microphones)","Subcontracted to PhazeOne ISP for new customer installs and upgrades"]},
  {org:"ADT Security", title:"Customer Service Specialist & Tech Support (ADT-Tyco) (Part Time)", start:1998.0, end:2000.0, confirmed:true, logo:"icons/adt.png",
   stats:["Call center alarm processing","Outbound customer, Police, Fire, and EMS notifications","Inbound call handling (alarms, alerts, troubleshooting)"]},
  {org:"The Salvation Army", title:"Software Support Specialist II (Full Time)", start:2000.0, end:2003.0, confirmed:true, logo:"icons/salvation-army.png",
   stats:["Administered Lotus Domino/Notes, Novell Netware Networks (3.12 and 4.11), Windows for Workgroups 3.11, NT 4.0, and Windows 2000 domains","Supported Corel productivity software and FoxPro databases","Owned BCP and DRP, primarily Veritas Backup Exec & Iron Mountain","Network Admin, managed WatchGuard and Novell BorderManager firewalls","Led IPX/SPX to IPv4 network migrations","Supported Western Missouri and Kansas"]},
  {org:"Independent Consulting", title:"IT, Systems & Network Engineering (Part Time)", start:2002.5, end:2006.0, confirmed:true, logo:null, initials:"IA", forceRow:0,
   stats:["IT, Systems, and Network engineering for SMB in Kansas City Metropolitan Area","Battled the first durable wave of malware (Code Red, Nimda, Sasser, etc) in the SMB segment without centralized systems management, built backup, imaging, and recovery protocols for corporate and contractor-provided endpoint systems.","Subcontracted to Micrologix and Pomeroy into enterprise customer engagements.","Customers spanned grocery distribution, accounting, construction, architecture, mortgage brokerage, faith-based institutions, and financial services.","Picked up manufacturer (HP, IBM, Compaq), CompTIA (A+, Network+, Security+), Cisco CCNA, and Microsoft MCSE certifications in support of competitive service contracts.","Advisory work overlapped with full-time employment at The Salvation Army and FishNet Security (shown inline with the main chain for timeline clarity, not a sequential role)"]},
  {org:"FishNet Security", title:"Director of Strategic Solutions", start:2004.25, end:2007.83, confirmed:true, logo:"icons/fishnet.png",
   stats:["Practice Principal, led the audit, risk, penetration testing, red team, and compliance business lines.","Hands-on global security assessments: PCI, HIPAA, ISO audits, pen testing, architecture review, social engineering.","Built and delivered security assessments and architecture reviews based on the Carnegie-Melon OCTAVE risk framework.","Technical diligence on vendors pitching to join our portfolio of offerings, roadmap and needs analysis for existing vendor product teams.","In the first validated class of PCI QDSP (qualified data security professional) and then QSA (qualified security assessor), achieved PCI ASV certification.","Forward-deployed for high-profile incident, breach response, and forensics work (major breaches you’ve read about in the news, hostile employee lockouts, LEO-supported engagements, and everything in between)"]},
  {org:"WhiteHat Security", title:"Director of Solutions Architecture", start:2007.83, end:2009.75, confirmed:true, logo:"icons/whitehat.png",
   stats:["Owned GTM messaging, technical sales support, demos, and competitive positioning.","Recruited, hired, and built sales engineering (solutions architecture) team.","Spoke twice at Black Hat USA (2008, 2009), as well as OWASP, ISSA, and ISACA across the US.","Designed and deployed a financial model calculator for enterprise vulnerability management and AppSec cost structures.","WhiteHat Security was later acquired and is now part of Synopsys."]},
  {org:"McAfee", title:"Product Manager, SaaS", start:2009.75, end:2010.75, confirmed:true, logo:"icons/mcafee.png",
   stats:["GM of the McAfee SECURE vulnerability management platform for the SaaS business unit","Maintained trustmark security standard.","Achieved and maintained PCI ASV (approved scanning vendor) endorsement.","First product manager over the business; led a global team of 75+ across marketing, sales, and development"]},
  {org:"Zynga", title:"Manager, Security Response", start:2010.75, end:2012.17, confirmed:true, logo:"icons/zynga.png",
   stats:["Managed CSIRT, Forensics, Abuse, and eCrime teams (~25 people)","Zynga doubled headcount and expanded internationally during this period, as Amazon's top EC2 user","Led incident and abuse investigations in partnership with Facebook’s security team.","Supported audit and compliance preparation and readiness and through the IPO."]},
  {org:"Black Hat", title:"General Manager", start:2012.17, end:2014.0, confirmed:true, logo:"icons/blackhat.png",
   stats:["Led design, organization, and execution for Black Hat USA, Europe, and Abu Dhabi","Planned and executed 20+ events in 6 countries, including speaker and dignitary protection","Core team of 12, plus 80+ onsite personnel, and 100 volunteers for the USA event","Chaired the 22-seat review board recruiting and programming research globally","Led selection, negotiation, and delivery of Black Hat trainings.","Hosted the Q&A with NSA Director Gen. Keith Alexander at Black Hat USA 2013","Spoke at Black Hat multiple times across this tenure."]},
  {org:"Rapid7", title:"Global Security Strategist", start:2014.0, end:2016.17, confirmed:true, logo:"icons/rapid7.png",
   stats:["Company spokesperson — keynotes and briefings at major industry events","Delivered the capstone keynotes at SecTor 2015 and BSides London 2014","Launched C4SR (center for security research) advocating for researcher protections, providing legislative support and hands-on trainings for USSS, NSA, DHS, WH-NSC, DoJ, and others.","Rapid7 exited via IPO"]},
  {org:"Heroku", title:"Chief Information Security Officer", start:2016.42, end:2019.33, confirmed:true, logo:"icons/heroku.png", softEnd:true,
   stats:["Built the compliance program from scratch: ISO 27001/27017/27018, SOC 1/2/3, PCI DSS Service Provider Level 1, and diligence to sign HIPAA BAA’s.","Signup volume tripled, application deployments grew 5x, enterprise contract business grew 18x in my tenure.","Partnered with Product and Engineering to build and bring the security and compliance centric offerings (Heroku Private Spaces, Shield Spaces, Postgres BYOK, and Audit Trails) to market","Partnered with SFDC legal integrating Heroku’s MSA, ToS, and other legal vehicles into Salesforce contracts, supported acquisition integration of Heroku into Salesforce → transitioned into Salesforce corporate (next role, same company tenure)"]},
  {org:"Salesforce", title:"VP, Strategy and Trust", start:2019.33, end:2021.5, confirmed:true, logo:"icons/salesforce.png", softStart:true,
   stats:["Served in the Office of the CISO, developing quantitative risk models to prioritize security investment across Salesforce's public cloud portfolio","Supported Public Cloud business units as BISO."]},
  {org:"Vista Equity Partners", title:"Executive Director, Deputy CISO", start:2021.5, end:2023.75, confirmed:true, logo:"icons/vista.png",
   stats:["100+ acquisition cyber & technology risk diligences, partnering alongside the core deal team","Advised CISOs on security program, supported P&L and risk management plans, and Board Briefings.","Partnered with Corporate Directors and Audit Committees interpreting cyber risk briefings and decisions.","Quarterbacked simultaneous incident response across multiple portfolio companies","Guided over 50+ CISO transitions, both directions, across the portfolio"]},
  {org:"Independent Strategic Advisor", title:"Advisory", start:2023.75, end:2024.75, confirmed:true, logo:null, initials:"IA",
   stats:["Fractional CISO and advisory work.","Confidential CISO advisor to some discerning and visible corporate clients.","Named engagement: Deepwatch CISO, Mar–Aug 2024","Supported cyber M&A diligence and integration for an AI SaaS company's acquisition"]},
  {org:"Bugcrowd", title:"Chief Strategy & Trust Officer", start:2024.75, end:2027.0, confirmed:true, logo:"icons/bugcrowd.png",
   stats:["Oversaw PenTest, Red Team, Triage, HackerOps, Support, Live Hacking Events, Escalations & Appeals","Sponsoring executive and ISSO for Bugcrowd's FedRAMP (Rev 5) Moderate authorization","Series E-backed platform serving 1,200+ customers including OpenAI, Google, Meta, and T-Mobile"]},
];

const ongoing = [
  {org:"Bugcrowd Advisory Board", title:"Board seat, pre-employment", start:2013.92, end:2024.75, confirmed:true, logo:"icons/bugcrowd.png",
   stats:["Advisory board seat for ~12 years prior to joining full time","Supported Founder and executive team across several transitions and launches","Supported messaging and public policy in other roles (Black Hat, Rapid7) advocating for research and disclosure protections in the US and Globally."]},
  {org:"Black Hat", title:"Advisory Board · CISO Summit · Innovation Spotlight", start:2014.0, end:"present", confirmed:true, logo:"icons/blackhat.png",
   stats:["Global Review Board member since stepping down as GM","Program committee support for the CISO Summit (frequent speaker and panelist)","Innovation Spotlight Competition Judge","Black Hat speaker coach: supported speaking teams, shaped positioning and delivery","Frequent speaker and panelist at Black Hat events, globally"]},
  {org:"(ISC)²", title:"North American Advisory Board", start:2014.08, end:2019.0, confirmed:true, logo:"icons/isc2.png",
   stats:["North American Advisory Board member"]},
  {org:"UT Austin", title:"Guest Lecturer, Cybersecurity Masters Program", start:2023.17, end:"present", confirmed:true, logo:"icons/ut.png",
   stats:["Security Strategy & Risk Governance","Board & Executive Communications","M&A Due Diligence & Portfolio Risk","Incident Response & Crisis Management"]},
  {org:"Momentum Cyber", title:"Advisory Council Member", start:2024.5, end:"present", confirmed:true, logo:"icons/momentum.png",
   stats:["Advisory Council Member","Momentum invests exclusively in cybersecurity"]},
  {org:"Center for Cybersecurity Policy and Law", title:"Advisory Committee", start:2024.67, end:"present", confirmed:true, logo:null, initials:"CP",
   stats:["Member, Hacking Policy Council","Policy advisor on security research, disclosure practice, and legal protection for good-faith security research.","Briefings, position development, and advocacy in the US and EU."]},
  {org:"IANS Research", title:"Faculty", start:2026.42, end:"present", confirmed:true, logo:"icons/ians.svg",
   stats:["Faculty, Incident Response & Crisis Management specialty","Faculty, Board & Executive Communications specialty"]},
  {org:"Salesforce Ventures", title:"Advisory", start:2016.42, end:"present", confirmed:false, logo:"icons/salesforce-ventures.png",
   stats:["Advisory relationship started while at Heroku","Diligence and investment advisory","Coaching for prospects and portfolio founders."]},
];

const education = [
  {org:"Harvard Business School", title:"Executive Education", start:2018.0, end:2020.0, confirmed:true, logo:"icons/hbs.png",
   stats:["Night-school, completed while working full time","Program for Leadership Development (PLD29)","Changing the Game: Negotiation and Competitive Decision-Making","Corporate Directorship Certificate:","Making Corporate Boards More Effective","Compensation Committees","Audit Committees"]},
  {org:"SNHU", title:"BA, General Studies", start:2020.0, end:2021.0, confirmed:true, logo:"icons/snhu.png",
   stats:["Applied Mathematics emphasis","Philosophy minor","Night-school, completed while working full time","GPA: 4.0"]},
  {org:"UT Austin", title:"MS, Information, Security, and Privacy (MSISP)", start:2021.0, end:2023.0, confirmed:true, logo:"icons/ut.png",
   stats:["Night-school, completed while working full time","GPA: 3.9633 (I got an A- in a single class…)"]},
  {org:"PPMI", title:"Certification", start:2009.75, end:2009.75, confirmed:true, logo:"icons/ppmi.png",
   stats:[]},
  {org:"FAA", title:"Private Pilot Certificate", start:2007.83, end:2009.75, confirmed:false, logo:"icons/faa.png",
   stats:[]},
  {org:"FAA", title:"Instrument Rating (IFR)", start:2023.05, end:2023.05, confirmed:false, logo:"icons/faa.png",
   stats:[]},
  {org:"FAA", title:"High-Performance, Complex & Technically Advanced Aircraft Endorsements", start:2016.42, end:2017.9, confirmed:false, logo:"icons/faa.png",
   stats:[]},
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
  overlay.classList.add("open");
}
document.getElementById("card-close").addEventListener("click", () => overlay.classList.remove("open"));
overlay.addEventListener("click", (e) => { if(e.target === overlay) overlay.classList.remove("open"); });
