// Words and facts for the pop-ups. Edit here; site.js puts them on the page.
const LINKEDIN = 'https://www.linkedin.com/in/kurt-encarnacion/';
const GITHUB = 'https://github.com/saintkurt05';
const EMAIL = 'kurtenca05@gmail.com';

const education = [
  {school:'De La Salle University', program:'Bachelor of Science in Information Security', when:'Sep 2026 – Feb 2030', note:'Term 1 GPA: 3.13', seal:'img/seal-dlsu.png'},
  {school:'Emiliano Tria Tirona Memorial National Integrated High School', program:'Science, Technology, Engineering and Mathematics (STEM)', when:'Jun 2024 – Mar 2026', note:'Ranked 5th among 981 graduates.', seal:'img/seal-ettmnihs.png'}
];
const scholarships = [
  {name:'Jonathan M. Sterling Scholar', text:'Full tuition and fee waiver with a term stipend.'},
  {name:'OWWA-EDSP Scholar', text:''},
  {name:'Binhing Imuseño Educational Full Academic Scholar', text:''},
  {name:'Dr. R.G. Toledo Foundation', text:'Sponsor for top-five academic rankers.'}
];

// type: org | lead | work  (drives the filter chips)
const experience = [
  {org:'Google Developer Groups on Campus, De La Salle University', type:'org', when:'Since Oct 2026', role:'Committee Officer, Educators | Technology Department', sub:'Member since October 2026'},
  {org:'IEEE Industrial Electronics & Photonics Philippine Joint Chapter', type:'org', when:'Since Oct 2026', role:'Documentation & Technical Development Associate', sub:'Volunteer since October 2026'},
  {org:'La Salle Computer Society', type:'org', when:'Since Oct 2026', role:'Junior Officer', sub:'Member since October 2026'},
  {org:'Lasallian Scholars Society, De La Salle University', type:'org', when:'Since Oct 2026', role:'Junior Officer, Documentations & Logistics', sub:'Member since October 2026'},
  {org:'P-VALUE Club', type:'lead', when:'Leadership', role:'Co-Chairperson', points:[
    'Led quality assurance and checked the structural compliance of more than 1,000 research papers.',
    'Built experience in documentation, critical evaluation, attention to detail and systematic problem-solving.',
    'Helped pass on the PHOTOSYNTHESIS browser photobooth project to the next group of club members.']},
  {org:'P-VALUE Club · Capability Enhancement Training', type:'lead', when:'Sep 2026', role:'Resource Speaker', sub:'Certificate of Recognition · 29 September 2026 · Emiliano Tria Tirona Memorial National Integrated High School', points:[
    'Invited back by my former organization to train student leaders in project planning, activity implementation and quality assurance.',
    'Training topic: Project Planning and Activity Implementation.'],
    img:{src:'img/resource-speaker-certificate.jpg', w:1600, h:1138, alt:'Certificate of Recognition awarding Kurt Alvin G. Encarnacion as Resource Speaker at the P-VALUE Club’s Capability Enhancement Training on Project Planning and Activity Implementation, 29 September 2026. Signatures are blurred.'}},
  {org:"McDonald's Philippines", type:'work', when:'May – Oct 2026', role:'Guest Experience Leader', points:[
    'Provided accurate, friendly customer service in a busy environment.',
    'Worked with a diverse team to support efficient operations and maintain safety and cleanliness standards.',
    'Completed Character Workshop Class #26, earning a Local Store Marketing Diploma.']}
];
const KIND = {org:'Campus organization', lead:'Leadership', work:'Work'};

// pageants: to show a real photo, save it in img/pageants/ and put its name in photo, for example photo:'img/pageants/united-nations.jpg'
// alt describes the photo; pos is the part to keep in view, for example '50% 20%'. Until then the gold drawing shows.
const pageants = [
  {title:'King of Academic Learning Camp', year:'2025', note:'Cavite Province • Represented my school (ETTMNIHS)', photo:'img/pageants/academic-learning-camp.jpg', alt:'Kurt on stage in a crown, gold cape and Academic Learning Camp 2025 sash, holding a scepter and a certificate', pos:'52% 0', art:'book'},
  {title:'King of United Nations', year:'2024', note:'Represented Ukraine', photo:'img/pageants/united-nations.jpg', alt:'Kurt as Mr. Ukraine in a handmade national costume with a silver and gold winged headpiece', pos:'60% 30%', art:'globe'},
  {title:'King of National Science Technology Week', year:'2024', note:'Represented my section (STEM 1)', photo:'img/pageants/science-technology-week.jpg', alt:'Kurt smiling in a costume with gold and silver shoulder pieces', pos:'45% 0', art:'atom'},
  {title:'King of Senior High School Caravan', year:'2025', note:'Represented my strand (STEM)', photo:'img/pageants/shs-caravan.jpg', alt:'Kurt in a rose suit wearing the SHS Caravan King 2025 sash and a gold crown', pos:'50% 0', art:'compass'}
];
const pageantAwards = ['Best in National Costume', 'Best in Advocacy Video', 'Mr. Photogenic: Faces of Change', 'Best in Futuristic Future Wear', 'Best in Career Wear', 'Best in Casual Wear'];

const strengths = ['Research quality assurance','Documentation and technical development','Critical evaluation and attention to detail','Organizational leadership and teamwork','Customer service and adaptability','Early experience with browser-based project development'];
const foundations = ['C','Python','Statistics','HTML'];

const featured = {
  name:'PHOTOSYNTHESIS', kind:'Team project · Browser photobooth',
  lead:{name:'Sean Michael Caguiwa', link:'https://www.linkedin.com/in/sean-caguiwa/'},
  role:'Collaborator, helping enhance the code',
  text:'A browser photobooth led by Sean Michael Caguiwa, the project’s main proponent and developer. It began as our group’s student entrepreneurship project and was later handed over to the P-VALUE Club, where it’s still in use. A groupmate created the frame designs. I’m now working with Sean to enhance it further.',
  size:'Five students', built:'AI-assisted', result:'Turned ₱500 of materials into ₱2,500 profit',
  live:'https://seanyooo.github.io/photosynthesisbooth/',
  flow:['Take six photos','Choose four','Select a frame','Get your strip'],
  later:['Vintage style','Animated strips','Short clip with each shot','Save by QR code'],
  link:'https://www.linkedin.com/feed/update/urn:li:activity:7538506057346662403/', label:'Read Sean’s post about it'
};
const repos = [
  {name:'DLSU CCS Term 1 Grade Tracker', kind:'HTML · Personal tool', text:'Computes weighted grades and GWA, tracks pending assessments and shows the scores needed to reach target grades for scholarships.', link:GITHUB+'/DLSU-CCS-Term-1-Grade-Tracker'}
];


// case studies: figures are results reported by each project, kept exactly as given
const research = {
  id:'quercetin', kind:'Research · in silico + in vitro', when:'January – October 2025', where:'Emiliano Tria Tirona Memorial National Integrated High School',
  title:'In Silico and In Vitro Analyses of Shallot-Derived Quercetin: Antioxidant, Immunotropic, and Pharmacokinetic Properties for Lupus Therapy',
  problem:'Explore shallot-derived quercetin as a potential research candidate for systemic lupus erythematosus (SLE), using both laboratory extraction and computational modeling.',
  role:['Co-led the multi-phase study.','Helped evaluate the data in Jamovi.','Led technical documentation for the team’s academic manuscripts.'],
  collab:'In collaboration with Dr. Hosea DL. Matel, Director of the Macapuno Research and Development Center (MRDC) and Associate Professor at Cavite State University (CvSU).',
  methods:[
    ['Molecular docking','Modeled docking against lupus-related protein targets',['AutoDock Vina','PyMOL']],
    ['ADMET and drug-likeness','Assessed predicted pharmacokinetic properties',['SwissADME','Way2Drug PASS Online']],
    ['Compound quantification','Quantified compounds across shallot tissue samples',['HPLC']],
    ['In vitro assay','In vitro testing with a spectrophotometric egg albumin assay',['Egg albumin assay','Spectrophotometry']],
    ['Data evaluation','Statistical evaluation of the results',['Jamovi']]
  ],
  award:{place:'1st place', event:'DSTF Cavite Province · Life Science, Team category'}
};
const salttech = {
  id:'salttech', kind:'Robotics · Arduino prototype', when:'June – October 2023', where:'Emiliano Tria Tirona Memorial National Integrated High School',
  title:'SaltTech: An Arduino-based Salt Harvesting Technology',
  problem:'Coastal salt harvesters in Kawit, Cavite do heavy manual work under heat exposure. SaltTech is a prototype robotic harvester designed to reduce both.',
  myRole:'Main Proponent',
  role:['Led the core concept and the overall research.','Led the technical design and development of the prototype.','Wrote the Arduino code and built the robot.'],
  methods:[
    ['Build','Wooden base, carbon fiber wedge, and a cylindrical spiral brush for scraping and collecting salt',['Carbon fiber','Spiral brush']],
    ['Motor control','Arduino UNO with an L293D Motor Driver Shield driving two DC motors',['Arduino UNO','L293D','2 × DC motor']],
    ['Wireless control','HC-05 Bluetooth module, driven from the Dabble app’s Gamepad interface',['HC-05','Dabble']],
    ['Testing','Five trials on a 7 × 4 ft salt pan containing 1 kg of salt',['5 trials']]
  ],
  award:{place:'3rd place', event:'DSTF Cavite Province · Robotics and Intelligent Machines, Team category'}
};

// research studies: every figure is as reported by the study itself
const seatrack = {
  id:'seatrack', tone:'t-eng', area:'Engineering · Embedded systems', short:'SEATRACK', size:'Five students',
  title:'SEATRACK: An Automated Classroom Attendance System Integrating Force-Sensitive Resistors (FSR) for Seat Occupancy Detection and RFID-Based Student Identification with Arduino Data Logging',
  when:'February 2026', where:'Grade 12 STEM capstone · Emiliano Tria Tirona Memorial National Integrated High School',
  myRole:'Project leader',
  question:'Can a low-cost system that combines seat sensing with RFID identification record classroom attendance accurately while taking less class time than a manual roll call?',
  problem:'Manual roll calls take class time, invite errors such as proxy attendance, and interrupt lessons, while RFID and biometric systems are often too costly for public schools.',
  role:['Led the project team.'],
  team:'With Sean Michael S. Caguiwa, Jhorge Avan S. Germino, Althea Cassandra I. Delara and Calixe Joe Balbastro. Research adviser: Ceejay P. Isaac.',
  methods:[
    ['Seat sensing','Twelve force-sensitive resistors under the seats, read through voltage dividers',['12 × FSR','Arduino Uno']],
    ['Student identification','An RFID reader and card module identify which student is checking in',['RFID reader','RFID cards']],
    ['Circuit design','Designed in Tinkercad, with 5 V and 3.3 V logic levels handled safely',['Tinkercad']],
    ['Firmware','Calibrated pressure thresholds so each seat reads as occupied or empty',['Arduino IDE']],
    ['Logging','Wi-Fi module sends each seat number and timestamp to a GitHub repository',['ESP8266','GitHub']],
    ['Evaluation','10 trials checked against manual records, a Likert survey, and one-way ANOVA against manual attendance',['Excel','Jamovi','ANOVA']]
  ],
  key:['98.33%','of expected attendance entries recorded correctly'],
  award:{place:'Best Capstone Project', event:'Grade 12 STEM capstone'}
};
const quakescape = {
  id:'quakescape', tone:'t-comp', area:'Mathematics and Computational Sciences', short:'QuakEscape', size:'Five students', built:'AI-assisted',
  title:'QuakEscape: Webpage for Optimal Earthquake and Fire Emergency Evacuation Route Planning',
  when:'2024', where:'Emiliano Tria Tirona Memorial National Integrated High School',
  myRole:'Co-lead',
  question:'From the proposal: how quickly can the tool compute the best evacuation route once building data is entered, how do users and MDRRMO officials rate its routes, and does it differ from an MDRRMO-approved plan in evacuation time and path selection?',
  problem:'Evacuation plans are drawn up by hand, which leaves room for human error, and route-optimization models are too complex for most people to use directly. QuakEscape set out to do the calculation for citizens and DRRMO staff. The result is a web-based planner that weighs conditions such as smoke and crowding, not only distance.',
  role:['Co-led the project with Sean Michael S. Caguiwa, the team leader and lead programmer, on a team of five.',
        'Helped set requirements for the AI-assisted build, then reviewed and tested the output.',
        'Designed the interface for panicked users with no technical background, keeping it to a few clear steps.',
        'Delegated tasks and ran repeated test-and-fix cycles with the team.'],
  team:'Proponents: Sean Michael S. Caguiwa, Kurt Alvin G. Encarnacion, Yumika Dane P. Alvarez, Marc John Vince S. Guevarra and Rosemarie D. Oliver. Research adviser: Eric Laurence Gandia. Our team didn’t enter the fair. Another student later borrowed the project and placed 2nd with it.',
  methods:[
    ['Built: routing','A modified Dijkstra’s algorithm finds the lowest-cost route, counting smoke and crowd size as well as distance',['Modified Dijkstra’s algorithm','HTML']],
    ['Built: AI-assisted','AI coding tools helped with the implementation; the team set requirements, reviewed and tested it',['AI coding tools','Test-and-fix cycles']],
    ['Proposal: route model','A network-flow model with route-capacity limits, finding the best routes step by step',['Network flow','Route capacity']],
    ['Proposal: webpage','Planned in HTML, CSS and JavaScript in VS Code, adapting open-source reference code',['HTML','CSS','JavaScript']],
    ['Proposal: field data','Exits of the Imelda Building and distances from rooms 1 to 10, by Google geolocation and hand measurement; path capacity and walking pace from guidance and PE teachers',['Geolocation','Measurement']],
    ['Proposal: validation','Average load time over 20 trials, an earthquake drill against the DRRM plan, Likert ratings, and Big O analysis of time complexity',['Likert scale','Big O']]
  ],
  key:['Dijkstra','modified to avoid smoke and crowds'],
  award:{place:'2nd place, entered by another student', event:'DSTF Cavite Province · Mathematics and Computational Sciences category'}
};
Object.assign(research, {tone:'t-life', area:'Life Science', short:'Shallot-derived quercetin', size:'Five students', myRole:'Co-lead',
  question:'Could quercetin from shallots be a research candidate for systemic lupus erythematosus, judged by its predicted binding, pharmacokinetics and laboratory activity?',
  key:['92.78%','anti-inflammatory inhibition, fresh shallot skin (in vitro)']});
salttech.short = 'SaltTech'; salttech.poster = {full:'img/posters/salttech.webp', thumb:'img/posters/salttech-thumb.webp'};
seatrack.poster = {full:'img/posters/seatrack.webp', thumb:'img/posters/seatrack-thumb.webp'};
research.poster = {full:'img/posters/quercetin.webp', thumb:'img/posters/quercetin-thumb.webp', note:'The findings are computational and in vitro only. They don’t show that quercetin treats lupus.'};
const studies = [seatrack, research, quakescape];

const cert = {name:'DevFest Manila 2026', full:'Certificate of Attendance', issuer:'Google Developer Group Manila', date:'28 November 2026', venue:'Main Stage · The Green Lounge Events Place',
  img:{src:'img/devfest-manila-2026-certificate.jpg', w:1170, h:808, alt:'Certificate of Attendance from Google Developer Group Manila awarding Kurt Encarnacion for attending DevFest Manila 2026 Main Stage on 28 November 2026 at The Green Lounge Events Place. The signature is blurred.'}, id:'VER-DFM26-1DA39B',
  topics:['Agentic AI development','Prompt engineering'], note:'A session on AI application security strengthened my interest in cybersecurity.'};
const diploma = {name:'Local Store Marketing Diploma', issuer:"Character Workshop Class #26 · McDonald's Philippines"};
const developing = ['Cybersecurity','Information security','AI application security'];

// cybersecurity page (Projects > Cybersecurity). Only add things that are finished: an empty list shows its "none yet" line.
const security = {
  labs: [],       // {name:'Title of the lab or write-up', meta:'Lab · Jan 2027', text:'One line about it', link:'https://…'}
  tools: [        // tools that work and can be opened
    {name:'Password strength checker', meta:'Demo on this site', text:'Estimates entropy and how long a brute-force attack might take.', link:'#playground'},
    {name:'Caesar cipher and brute-forcer', meta:'Demo on this site', text:'Encrypts a message, then tries all 25 shifts to show why the cipher is weak.', link:'#playground'}
  ],
  certs: [        // certificates and courses that are complete
    {name:cert.name, meta:`${cert.full} · ${cert.date}`, text:cert.note, link:'#credentials'}
  ]
};

// recruiter view: everything else on that page comes from the lists above
const recruiter = {
  line:'First-year Information Security student building a technical foundation through coursework, research and hands-on projects.',
  open:'Looking for an entry-level internship, on-site or remote.',
  skills:[['Programming','C, Python, HTML'], ['Hardware','Arduino IDE, Tinkercad'], ['Networking','Cisco Packet Tracer'], ['Research and data','Statistics, Jamovi, SwissADME, OSIRIS, PASS'], ['Productivity','GitHub, VS Code, Microsoft Office, Google Workspace']],
  projects:[
    {name:'SaltTech', role:'Main Proponent: led the concept, research and development', text:'Bluetooth-controlled salt-harvesting robot. 80.58% average salt recovery over five trials.', link:'#salttech'},
    {name:'SEATRACK', role:'Project leader and main idea · code by Sean Michael S. Caguiwa', text:'Classroom attendance using seat sensors and RFID. 98.33% of expected entries recorded correctly.', link:'#seatrack'},
    {name:'Shallot-derived quercetin study', role:'Co-lead, team of five', text:'Computer modeling and lab tests of a compound for lupus research. Early findings, not a treatment.', link:'#quercetin'},
    {name:'Balatro Assist', role:'C coursework, enhanced after grading with AI assistance', text:'Poker-hand scorer that runs in the browser.', link:'#balatro'}
  ],
  wins:[
    ['1st place','Life Science, Team category, DSTF Cavite Province (quercetin study)'],
    ['3rd place','Robotics and Intelligent Machines, Team category, DSTF Cavite Province (SaltTech)'],
    ['Best Capstone Project','Grade 12 STEM (SEATRACK)'],
    ['5th of 981','Graduating rank, senior high school'],
    ['1,000+ papers','Led quality checks as Co-Chairperson, P-VALUE Club']
  ]
};
