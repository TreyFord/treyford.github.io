// Single source of truth for Trey's employment/role history. career.js (the
// /career timeline) and company-card.js (proof-point cards on the advisory
// pages) both read from window.CAREER_DATA — edit the org/title/dates/logo/
// stats here once, and both surfaces stay in sync.
window.CAREER_DATA = (function(){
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
    {org:"Black Hat", id:"blackhat-gm", title:"General Manager", start:2012.17, end:2014.0, confirmed:true, logo:"icons/blackhat.png",
     stats:["Led design, organization, and execution for Black Hat USA, Europe, and Abu Dhabi","Planned and executed 20+ events in 6 countries, including speaker and dignitary protection","Core team of 12, plus 80+ onsite personnel, and 100 volunteers for the USA event","Chaired the 22-seat review board recruiting and programming research globally","Led selection, negotiation, and delivery of Black Hat trainings.","Hosted the Q&A with NSA Director Gen. Keith Alexander at Black Hat USA 2013","Spoke at Black Hat multiple times across this tenure."]},
    {org:"Rapid7", title:"Global Security Strategist", start:2014.0, end:2016.17, confirmed:true, logo:"icons/rapid7.png",
     stats:["Company spokesperson — keynotes and briefings at major industry events","Delivered the capstone keynotes at SecTor 2015 and BSides London 2014","Launched C4SR (center for security research) advocating for researcher protections, providing legislative support and hands-on trainings for USSS, NSA, DHS, WH-NSC, DoJ, and others.","Rapid7 exited via IPO"]},
    {org:"Heroku", title:"Chief Information Security Officer & Head of Trust", start:2016.42, end:2019.33, confirmed:true, logo:"icons/heroku.png", softEnd:true,
     stats:["Built the compliance program from scratch: ISO 27001/27017/27018, SOC 1/2/3, PCI DSS Service Provider Level 1, and diligence to sign HIPAA BAA’s.","Signup volume tripled, application deployments grew 5x, enterprise contract business grew 18x in my tenure.","Partnered with Product and Engineering to build and bring the security and compliance centric offerings (Heroku Private Spaces, Shield Spaces, Postgres BYOK, and Audit Trails) to market","Partnered with SFDC legal integrating Heroku’s MSA, ToS, and other legal vehicles into Salesforce contracts, supported acquisition integration of Heroku into Salesforce → transitioned into Salesforce corporate (next role, same company tenure)"]},
    {org:"Salesforce", title:"VP, Strategy and Trust", start:2019.33, end:2021.5, confirmed:true, logo:"icons/salesforce.png", softStart:true,
     stats:["Served in the Office of the CISO, developing quantitative risk models to prioritize security investment across Salesforce's public cloud portfolio","Supported Public Cloud business units as BISO."]},
    {org:"Vista Equity Partners", title:"Executive Director, Deputy CISO", start:2021.5, end:2023.75, confirmed:true, logo:"icons/vista.png", confidential:true,
     stats:["100+ acquisition cyber & technology risk diligences, partnering alongside the core deal team","Advised CISOs on security program, supported P&L and risk management plans, and Board Briefings.","Partnered with Corporate Directors and Audit Committees interpreting cyber risk briefings and decisions.","Quarterbacked simultaneous incident response across multiple portfolio companies","Guided over 50+ CISO transitions, both directions, across the portfolio"]},
    {org:"Independent Strategic Advisor", title:"Advisory", start:2023.75, end:2024.75, confirmed:true, logo:null, initials:"IA",
     stats:["Fractional CISO and advisory work.","Confidential CISO advisor to some discerning and visible corporate clients.","Named engagement: Deepwatch CISO, Mar–Aug 2024","Supported cyber M&A diligence and integration for an AI SaaS company's acquisition"]},
    {org:"Bugcrowd", title:"Chief Strategy & Trust Officer", start:2024.75, end:"present", confirmed:true, logo:"icons/bugcrowd.png",
     stats:["Oversees PenTest, Red Team, Triage, HackerOps, Support, Live Hacking Events, Escalations & Appeals","Sponsoring executive and ISSO for Bugcrowd's FedRAMP (Rev 5) Moderate authorization","Series E-backed platform serving 1,200+ customers including OpenAI, Google, Meta, and T-Mobile"]},
  ];

  const ongoing = [
    {org:"Bugcrowd Advisory Board", title:"Board seat, pre-employment", start:2013.92, end:2024.75, confirmed:true, logo:"icons/bugcrowd.png",
     stats:["Advisory board seat for ~12 years prior to joining full time","Supported Founder and executive team across several transitions and launches","Supported messaging and public policy in other roles (Black Hat, Rapid7) advocating for research and disclosure protections in the US and Globally."]},
    {org:"Black Hat", id:"blackhat-board", title:"Advisory Board · CISO Summit · Innovation Spotlight", start:2014.0, end:"present", confirmed:true, logo:"icons/blackhat.png",
     stats:["Global Review Board member since stepping down as GM","USA CISO Summit Advisory Board (frequent speaker and panelist)","Judge: Startup Spotlight USA (2023, 2024, 2025, 2026) and Europe (2025); Innovation Spotlight USA (2022)","Black Hat speaker coach: supported speaking teams, shaped positioning and delivery","Black Hat talks and sessions since 2008:","2008, USA: Get Rich or Die Trying","2009, DC: Get Rich or Die Trying","2009, USA: Mo' Money Mo' Problems","2013, USA: Introduced Gen. Keith Alexander's keynote and ran the Q&A","2014, USA: The Big Chill","2014, USA: Responsible Disclosure Roundtable: You Mad Bro?","2015, USA: Getting It Right panel on threat sharing","2015, USA: Academic Welcome Breakfast preview","2016, USA: How to Survive Black Hat, Day Zero","2022, USA: CISO Summit Advisory Panel Lock Note"]},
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

  return {MIN_YEAR, MAX_YEAR, PRESENT, primary, ongoing, education};
})();
