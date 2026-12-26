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
    {name:'Albularyo', meta:'C · Version 1', text:'Finds SSH brute-force attacks in a login log and explains each one.', link:'#albularyo'},
    {name:'Phishing Email Checker', meta:'Python · Web page and terminal', text:'Checks a saved email for warning signs and explains them in plain words.', link:'#phishing-checker'},
    {name:'Password strength checker', meta:'Demo on this site', text:'Estimates entropy and how long a brute-force attack might take.', link:'#playground'},
    {name:'Caesar cipher and brute-forcer', meta:'Demo on this site', text:'Encrypts a message, then tries all 25 shifts to show why the cipher is weak.', link:'#cipher'}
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


// case studies, in the order they show. Every fact comes from the paper or the lists above.
// results: [figure, what it measures]. links: [label, address, opens in a new tab]. An empty list or '' means nothing is on file, so leave that part out.
const cases = [
  {id:'salttech', name:'SaltTech', kind:'Robotics · Arduino prototype', when:'June – October 2023', where:'Emiliano Tria Tirona Memorial National Integrated High School',
    cover:'img/photos/salttech-salt.webp', coverAlt:'The wooden SaltTech robot with its blue rolling brush, on concrete scattered with salt',
    photos:[['img/photos/salttech-salt.webp',411,730,'The robot with its blue rolling brush, on concrete scattered with salt','In the salt'], ['img/photos/salttech-shafts.webp',437,583,'Two metal shafts with pulleys and couplings on paper','Shafts and pulleys'], ['img/photos/salttech-motors.webp',392,522,'Two motors mounted on a wooden base','Motors on the base'], ['img/photos/salttech-arduino.webp',360,480,'The robot base with motors, batteries, an Arduino and wiring','Arduino wired in'], ['img/photos/salttech-brush.webp',403,488,'The wooden front frame with a blue brush and a clear wedge','Brush and wedge']],
    tagline:'A Bluetooth robot that scrapes and collects salt.', tags:['Arduino UNO','L293D','HC-05','DC motors'],
    facts:[['My role','Main Proponent'], ['Year','2023'], ['Team','Three students'], ['Award','3rd place, DSTF Cavite Province, Robotics and Intelligent Machines, Team category']],
    overview:'SaltTech is a prototype salt harvester driven from a phone. A spiral brush and a wedge scrape salt off the ground and collect it while the operator stands clear. We tested it on a small simulated salt pan.',
    problem:'Coastal salt harvesters in Kawit, Cavite do heavy manual work under heat exposure. SaltTech was designed to reduce both.',
    contribution:['Led the core concept and the overall research.','Led the technical design and development of the prototype.','Wrote the Arduino code and built the robot.'],
    team:'With Kim Justine H. Bantolin and Lauren Ann Azada. Research advisers: Eric Laurence Gandia and Jeremy Gonzales.',
    process:[
      ['Gather materials','Belts, pulleys, bearings, wiring and two brushes were bought. The plywood came from a team member’s home.'],
      ['Build the body','A wooden base carries the motors, batteries and Arduino UNO, with a carbon fiber wedge and a cylindrical spiral brush at the front.'],
      ['Wire the motors','An L293D Motor Driver Shield on the Arduino UNO drives two DC motors.'],
      ['Add Bluetooth and code','An HC-05 module was wired to the shield, and the robot was programmed in the Arduino IDE.'],
      ['Connect the controller','The Gamepad screen in the Dabble phone app steers the robot.'],
      ['Test it','Forward, backward, left and right all worked. Then came five timed trials on a 7 × 4 ft simulated pan with 1 kg of salt.']
    ],
    tech:[['Build',['Wooden base','Carbon fiber','Spiral brush']], ['Motor control',['Arduino UNO','L293D','2 × DC motor']], ['Wireless control',['HC-05','Dabble']], ['Code',['Arduino IDE']]],
    results:[['80.58%','average salt recovery rate, 5 trials with 1 kg of salt each'], ['154 s','average harvest time on a 7 × 4 ft simulated pan, 5 trials']],
    resultsNote:'A small school prototype tested on a simulated pan, not in a working salt farm.',
    lessons:['The paper recommends sturdier, corrosion-resistant parts and better material for the base.','It suggests a brush with finer bristles to pick up more salt.','It recommends programming the robot to harvest without manual control.','It names a trial in an actual salt pan as a next step.'],
    links:[['Read the paper','research/salttech/',false], ['Paper (PDF)','manuscripts/salttech.pdf',true], ['View full poster','img/posters/salttech.webp',true]],
    demo:[['Drive the robot','#robot']]},

  {id:'albularyo', name:'Albularyo', kind:'C · Security tool', when:'Version 1, December 2026', where:'Personal project',
    cover:'img/shots/albularyo.webp', coverAlt:'The Albularyo website: a drawn Kapre beside log lines of failed SSH logins',
    tagline:'An SSH log analyzer that names each attack after a creature from Philippine folklore.', tags:['C11','Command line','Log analysis','Built with Claude'],
    facts:[['My role','Idea, requirements and testing'], ['Year','2026'], ['Built with','Claude, which wrote the code'], ['Checked','23 unit tests pass']],
    overview:'Albularyo reads an SSH login log and looks for brute-force attacks, where one address keeps guessing passwords. Each finding is written as a diagnosis: a creature from Philippine folklore beside the real technical details and what to do next. Version 1 detects one thing, the Kapre, a giant who camps outside your home and won’t leave.',
    problem:'A login log can run to hundreds of lines, and an attack is easy to miss between ordinary typos and logins. An alert also needs to say what happened and what to do about it.',
    contribution:['Came up with the idea of explaining attacks through Philippine folklore, with the real technical details beside each one.','Kept version 1 to one kind of attack, so it could be tested properly before adding more.','Set the requirements: C with no outside libraries, limits that can be changed, and test results that show what it misses.','Tried the tool myself and published it. Claude wrote the code from my requirements.'],
    team:'A personal project. The link between each creature and a type of attack is the project’s own analogy, and these stories vary by region.',
    process:[
      ['Read the log','It keeps failed and successful SSH logins and groups them by address, in order of time.'],
      ['Look for bursts','Five failed logins from one address within 60 seconds count as an attack. Both numbers can be changed.'],
      ['Rate the danger','More failures raise the severity. If the same address then logs in within an hour, it’s marked critical as a suspected break-in.'],
      ['Explain it','The report gives the address, times, usernames tried and steps to take, as text for people or JSON for other programs.'],
      ['Measure it','A benchmark runs the tool on labeled logs and publishes what it misses as well as what it catches.']
    ],
    tech:[['Program',['C11','make','No other libraries']], ['Viewer',['HTML','CSS','JavaScript']], ['Tests',['C unit tests','GitHub Actions','Python for sample logs']], ['Help',['Claude']]],
    results:[['86.7%','of its alerts were real attacks, in the project’s own test logs'], ['47.3%','of the attacks in those logs were caught'], ['157','labeled test cases: 55 attacks and 102 harmless']],
    resultsNote:'The logs are synthetic and were made for this project, including slow and spread-out attacks this rule can’t see. The figures don’t show how it would do on a real server.',
    lessons:['I learned what password guessing looks like in a log: many failed logins from one address in a short time.','I learned that a simple limit is a trade-off. Five failures in 60 seconds catches fast attacks, but misses slow ones and can flag a real user.','I learned that an alert is more useful when it says what happened and what to do next.','It misses slow attacks. With the default settings, waiting more than 15 seconds between guesses avoids an alert.','It misses attacks spread across many addresses, because each address is counted alone.','Several people sharing one address, or a script with an old password, can set off a false alarm.','It reads a saved log and exits. It doesn’t watch a server live or block anyone.','Three more creatures are planned: the Tikbalang, Tiyanak and Aswang. None of them are detected yet.'],
    links:[['Source code on GitHub',GITHUB + '/Albularyo',true]],
    demoLine:'Opens with a sample report already loaded, so there’s nothing to install.',
    demo:[['Try the web viewer','https://saintkurt05.github.io/Albularyo/']]},

  {id:'phishing-checker', name:'Phishing Email Checker', kind:'Python · Security tool', when:'December 2026', where:'Personal project',
    cover:'img/shots/phishing.webp', coverAlt:'The Check before you click website, with sample scam emails to test',
    tagline:'Checks a saved email for signs of phishing and explains each one in plain words.', tags:['Python','Streamlit','Email security','Built with Claude'],
    facts:[['My role','Idea, requirements and testing'], ['Year','2026'], ['Built with','Claude, which wrote the code'], ['Checked','255 automated tests pass']],
    overview:'Phishing Email Checker reads a saved email file and gives it a Low, Medium or High risk level, with the reason for each warning. It pays extra attention to scams common in the Philippines, such as fake GCash, Maya, bank and parcel messages. It runs as a web page or in the terminal.',
    problem:'A scam email can look real because the sender’s name, the link text and the logo are all easy to fake. The clues are often in parts most people never open.',
    contribution:['Came up with the idea of a checker that pays extra attention to scams common in the Philippines.','Set the requirements: which warning signs to look for, a reason for every flag, and a terminal and web version.','Asked for made-up samples with addresses that can’t lead to a real site.','Chose the web page’s design, tried the tool myself and put it online. Claude wrote the code from my requirements.'],
    team:'A personal project. The brands it knows, such as GCash and BDO, have no connection to it.',
    process:[
      ['Read the email','It takes the sender, the route the message took, its links, its wording and its attachments from the file.'],
      ['Check five areas','Sender details, SPF, DKIM and DMARC results, links, wording and attachments each have their own checks.'],
      ['Score the risk','Stronger signs add more points. Each area has a limit, so one area alone can’t make an email High risk.'],
      ['Explain each flag','Every warning says what was found, why it matters and which part of the email it came from.'],
      ['Stay safe','It never opens links or attachments, and shows links in a form that can’t be clicked by accident.']
    ],
    tech:[['Program',['Python']], ['Web page',['Streamlit','CSS']], ['Reports',['Terminal','Markdown','JSON']], ['Tests',['pytest']], ['Help',['Claude']]],
    results:[['5','areas checked in every email'], ['4 of 4','made-up scam samples rated High'], ['1 of 1','harmless sample rated Low']],
    resultsNote:'All five samples were made up for this project, and the points were chosen by hand. The score isn’t a probability, and accuracy on real emails hasn’t been measured.',
    lessons:['I learned what SPF, DKIM and DMARC each say about whether a sender is real.','I learned where scams hide: the sender’s name, the reply address and the link text can all be faked.','I learned that a Low result doesn’t mean an email is safe. Fixed rules miss scams that avoid them.','Some real marketing emails use urgent wording or short links, so they can be flagged too.','It trusts the SPF, DKIM and DMARC results written by the mail provider. It doesn’t repeat those checks.','The online version sends the email to a server, so private emails should be checked on your own computer.'],
    links:[['Source code on GitHub',GITHUB + '/Phishing-Email-Checker',true]],
    demoLine:'Pick one of the five made-up samples and see its report. Don’t upload private emails: files go to the server running the app.',
    demo:[['Try the checker','https://check-before-you-click.streamlit.app']]},

  {id:'quercetin', name:'Shallot-derived quercetin', kind:'Life Science · in silico + in vitro', when:'January – October 2025', where:'Emiliano Tria Tirona Memorial National Integrated High School',
    cover:'img/photos/quercetin-extracts.webp', coverAlt:'Eight bottles of shallot extract in green, tan, dark red and pink',
    photos:[['img/photos/quercetin-drying.webp',437,329,'Shallot shoots, flesh, skin and roots on the shelves of a drying incubator','Drying shallots'], ['img/photos/quercetin-extracts.webp',487,298,'Eight bottles of shallot extract in green, tan, dark red and pink','Shallot extracts'], ['img/photos/quercetin-test.webp',481,361,'A rack of labeled test tubes with extracts from yellow to dark red','Testing for flavonoids'], ['img/photos/quercetin-samples.webp',457,363,'Seven small labeled brown vials on a lab bench','Samples for HPLC']],
    tagline:'Computer modeling and lab tests of a shallot compound for lupus research.', tags:['AutoDock Vina','SwissADME','HPLC','Jamovi'],
    facts:[['My role','Co-lead'], ['Year','2025'], ['Team','Five students'], ['Award','1st place, DSTF Cavite Province, Life Science, Team category']],
    overview:'We studied quercetin, a compound found in shallots, first with computer models and then in the laboratory. We compared skin, flesh, shoots and roots, both fresh and dried. The findings are early and don’t show that quercetin treats lupus.',
    problem:'The study asked whether quercetin from shallots could be a research candidate for systemic lupus erythematosus (SLE), judged by its predicted binding, pharmacokinetics and laboratory activity.',
    contribution:['Co-led the multi-phase study.','Helped evaluate the data in Jamovi.','Led technical documentation for the team’s academic manuscripts.'],
    team:'With Sean Michael S. Caguiwa, Jhorge Avan S. Germino, Althea Cassandra I. Delara and Calixe Joe Balbastro. Research adviser: Ceejay P. Isaac. In collaboration with Dr. Hosea DL. Matel, Director of the Macapuno Research and Development Center (MRDC) and Associate Professor at Cavite State University (CvSU).',
    process:[
      ['Set the scope','The team kept to one extraction method and one in vitro activity assay, with no testing in living subjects.'],
      ['Predict','SwissADME, OSIRIS and PASS Online were used to predict drug-likeness, safety risks and antioxidant activity.'],
      ['Dock','AutoDock Vina modeled how quercetin might bind to lupus-related proteins.'],
      ['Collect and extract','Shallots were authenticated and split into skin, flesh, shoots and roots. Fresh and dried samples were then extracted in ethanol.'],
      ['Measure','An alkaline reagent test checked for flavonoids, and HPLC measured quercetin in each part.'],
      ['Test in the lab','A spectrophotometric egg albumin assay measured how well each extract prevented protein denaturation, a sign of anti-inflammatory activity.'],
      ['Analyze','The results were evaluated statistically in Jamovi.']
    ],
    tech:[['Molecular docking',['AutoDock Vina','PyMOL']], ['ADMET and drug-likeness',['SwissADME','OSIRIS','Way2Drug PASS Online']], ['Compound quantification',['HPLC']], ['In vitro assay',['Egg albumin assay','Spectrophotometry']], ['Data evaluation',['Jamovi']]],
    results:[['−10.1 kcal/mol','predicted docking energy with S100A8'], ['−9.5 kcal/mol','predicted docking energy with KEAP1 and with NRF2'], ['92.78%','anti-inflammatory inhibition by fresh shallot skin in the egg albumin assay. The study’s NSAID control, diclofenac sodium, reached 89.00%.']],
    resultsNote:'Predicted high gastrointestinal absorption and compliance with five standard oral drug-likeness filters. The study also reported predicted antioxidant activity compared with prednisone. These are research results from a school study, including computer predictions. The findings are computational and in vitro only. They are not clinical evidence, and quercetin is not an approved or proven treatment for lupus.',
    lessons:['The study used one in vitro assay for this activity and did no testing in living subjects.','It recommends in vivo and clinical trials, which it calls essential for judging whether quercetin works and is safe.','It recommends work on a pharmaceutical formulation of isolated quercetin.','It points to shallot parts that are often thrown away, such as the skin, as a possible source of useful compounds.'],
    links:[['Read the paper','research/shallot-quercetin/',false], ['Paper (PDF)','manuscripts/shallot-quercetin.pdf',true], ['View full poster','img/posters/quercetin.webp',true]],
    demo:[['Turn the molecule','#molecule'], ['Play the shallot game','#guess']]},

  {id:'seatrack', name:'SEATRACK', kind:'Engineering · Embedded systems', when:'February 2026', where:'Grade 12 STEM capstone · Emiliano Tria Tirona Memorial National Integrated High School',
    cover:'img/shots/seatrack.webp', coverAlt:'The SEATRACK login page, with Student, Faculty and Admin access and a student portal form',
    photos:[['img/shots/seatrack.webp',1200,750,'The SEATRACK login page, with Student, Faculty and Admin access and a student portal form','Login page'], ['img/photos/seatrack-sensor.webp',879,641,'Two hands holding a small circuit board with wires','Preparing the hardware'], ['img/photos/seatrack-arduino.webp',537,380,'An Arduino Uno wired to a breadboard','Arduino on a breadboard'], ['img/photos/seatrack-dashboard.webp',897,640,'A hand pointing at the SEATRACK attendance list on a laptop, with the names blurred','Attendance screen, names blurred']],
    tagline:'Classroom attendance that checks the seat, not only the card.', tags:['Arduino Uno','RFID','FSR','ESP8266','GitHub'],
    facts:[['My role','Project leader and main idea'], ['Year','2026'], ['Team','Five students'], ['Award','Best Capstone Project, Grade 12 STEM']],
    overview:'SEATRACK pairs pressure sensors under the seats with RFID student cards and logs attendance online. The study asked whether a low-cost system like this can record attendance accurately while taking less class time than a manual roll call.',
    problem:'Manual roll calls take class time, invite errors such as proxy attendance, and interrupt lessons, while RFID and biometric systems are often too costly for public schools.',
    contribution:['Led the project team of five.','Came up with the main idea.','Helped with the code, which Sean Michael S. Caguiwa wrote.'],
    team:'With Sean Michael S. Caguiwa, who wrote the code, Jhorge Avan S. Germino, Althea Cassandra I. Delara and Calixe Joe Balbastro. Research adviser: Ceejay P. Isaac.',
    process:[
      ['Choose parts for a small budget','The Arduino Uno was picked for its price and ease of programming. A separate ESP8266 adds Wi-Fi without a more expensive board, and the budget set the prototype at twelve seats.'],
      ['Design the circuit','Planned in Tinkercad, with voltage dividers for the sensors and 5 V and 3.3 V logic levels handled safely.'],
      ['Install the sensors','Twelve force-sensitive resistors went under the seats, each tied to one seat number. An RFID reader and cards identify which student is checking in.'],
      ['Program and calibrate','Pressure thresholds were tuned so each seat reads as occupied or empty.'],
      ['Log online','A Wi-Fi module sends each seat number and timestamp to a GitHub repository.'],
      ['Test and debug','Each sensor was checked on its own. Loose wires, timing and thresholds were fixed until readings were steady.'],
      ['Evaluate','10 trials were checked against manual records, followed by a Likert survey and a one-way ANOVA against manual attendance.']
    ],
    tech:[['Seat sensing',['12 × FSR','Arduino Uno']], ['Student identification',['RFID reader','RFID cards']], ['Circuit and firmware',['Tinkercad','Arduino IDE']], ['Logging',['ESP8266','GitHub']], ['Evaluation',['Excel','Jamovi','ANOVA']]],
    results:[['98.33%','of attendance entries matched expected records, 118 of 120'], ['95.00%','mean seat-detection accuracy across 10 trials'], ['0.6 vs 4.8 min','attendance time per session, SEATRACK vs manual, over 20 sessions (87.5% less)'], ['98.9%','uptime over 30 hours of operation, 6 hours a day for 5 days'], ['4.45 / 5','overall user satisfaction, Likert grand mean']],
    resultsNote:'As reported in the paper. One-way ANOVA found significant differences from manual attendance in correctness, time, efficiency and consistency (p < .001). Tested with a 12-seat prototype in a controlled classroom setting.',
    lessons:['The paper traced most logging errors to delayed Wi-Fi, not faulty sensors, and stresses the need for a stable network.','It linked missed seat readings to partial sitting and brief shifts in the seat.','It recommends stronger data security and a backup for attendance records.','It suggests longer studies in other schools, and exploring biometric or AI checks.'],
    links:[['Read the paper','research/seatrack/',false], ['Paper (PDF)','manuscripts/seatrack.pdf',true], ['View full poster','img/posters/seatrack.webp',true]],
    demo:[['Try the chair','#chair']]},

  {id:'quakescape', name:'QuakEscape', kind:'Mathematics and Computational Sciences', when:'2024', where:'Emiliano Tria Tirona Memorial National Integrated High School',
    cover:'img/shots/quakescape.webp', coverAlt:'The QuakEscape page, with a table for smoke, exits, distance, exit capacity, speed and population',
    tagline:'An evacuation planner that weighs smoke and crowds, not only distance.', tags:['Modified Dijkstra’s algorithm','HTML','AI-assisted'],
    facts:[['My role','Co-lead with Sean Michael S. Caguiwa'], ['Year','2024'], ['Team','Five students, AI-assisted build'], ['Award','2nd place, DSTF Cavite Province, Mathematics and Computational Sciences. Entered by another student who borrowed the project.']],
    overview:'QuakEscape is a web-based planner for earthquake and fire evacuation routes. It weighs conditions such as smoke and crowding, not only distance. It was made for citizens and disaster-response (DRRMO) staff.',
    problem:'Evacuation plans are drawn up by hand, which leaves room for human error, and route-optimization models are too complex for most people to use directly. The proposal asked how quickly the tool could compute the best route once building data is entered, how users and MDRRMO officials would rate its routes, and whether it would differ from an MDRRMO-approved plan in evacuation time and path selection.',
    contribution:['Co-led the project with Sean Michael S. Caguiwa, the team leader and lead programmer, on a team of five.','Helped set requirements for the AI-assisted build, then reviewed and tested the output.','Designed the interface for panicked users with no technical background, keeping it to a few clear steps.','Delegated tasks and ran repeated test-and-fix cycles with the team.'],
    team:'Proponents: Sean Michael S. Caguiwa, Kurt Alvin G. Encarnacion, Yumika Dane P. Alvarez, Marc John Vince S. Guevarra and Rosemarie D. Oliver. Research adviser: Eric Laurence Gandia. Our team didn’t enter the fair. Another student later borrowed the project and placed 2nd with it.',
    process:[
      ['Proposed: route model','A network-flow model with route-capacity limits, finding the best routes step by step.'],
      ['Proposed: webpage','Planned in HTML, CSS and JavaScript in VS Code, adapting open-source reference code.'],
      ['Proposed: field data','Exits of the Imelda Building and distances from rooms 1 to 10, by Google geolocation and hand measurement. Path capacity and walking pace would come from guidance and PE teachers.'],
      ['Proposed: validation','Average load time over 20 trials, an earthquake drill against the DRRM plan, Likert ratings, and Big O analysis of time complexity.'],
      ['Built: routing','A modified Dijkstra’s algorithm finds the lowest-cost route, counting smoke and crowd size as well as distance.'],
      ['Built: AI-assisted','AI coding tools helped with the implementation. The team set requirements, then reviewed and tested it in repeated test-and-fix cycles.']
    ],
    tech:[['Built with',['Modified Dijkstra’s algorithm','HTML','AI coding tools']], ['Planned in the proposal',['CSS','JavaScript','VS Code','Network flow','Route capacity']], ['Planned checks',['Geolocation','Hand measurement','Likert scale','Big O']]],
    results:[],
    resultsNote:'We ran repeated test-and-fix cycles. We also planned 20 load-time trials and user ratings, but there are no documented numerical results.',
    lessons:['I learned how important simple interfaces are during emergencies.','Next, I would improve the route display and run structured user testing with realistic evacuation scenarios.','The planned checks have no reported results: load-time trials, a drill against the approved plan, and user ratings. They would show whether the routes really help.','The 3D demo on this site is a small version with a made-up floor. It isn’t the original app.'],
    links:[['Read the proposal','research/quakescape/',false], ['Proposal (PDF)','manuscripts/quakescape.pdf',true]],
    demo:[['Try the planner','#planner']]},

  {id:'balatro-assist', name:'Balatro Assist', kind:'C · Coursework', when:'Enhanced edition, December 2026', where:'CCPROG1, De La Salle University',
    cover:'img/shots/balatro.webp', coverAlt:'The Balatro Assist title screen in a terminal, with five playing cards and a menu',
    tagline:'A terminal companion that scores poker hands the way Balatro does.', tags:['C99','Terminal UI','WebAssembly','AI-assisted'],
    facts:[['My role','Author'], ['Year','2026'], ['Team','I’m the only listed author. Enhanced with AI help.'], ['Checked','84 scoring tests pass']],
    overview:'Balatro Assist scores poker hands like the card game Balatro. You enter your Jokers and the 8 cards you were dealt, choose up to 5 to play, and it shows how the score adds up. It also points out the best play in your hand. It began as my CCPROG1 machine project, and the real C program runs on this site.',
    problem:'A Balatro score depends on the hand, each scoring card, and the order your Jokers trigger in. That is hard to work out in your head, and a final number alone doesn’t show where it came from.',
    contribution:['Wrote the original machine project in C, without AI.','Reworked and extended it after it was graded, with help from Claude and my instructor’s permission to use AI.','Put the C program on this site, also with AI help.'],
    team:'I’m the only author listed in the code. The console helper, interface.c, is by Thomas Tiam-Lee of DLSU and is used unmodified. Balatro belongs to its makers, and this project isn’t affiliated with them.',
    process:[
      ['Start from the course spec','The original assignment scored every selected card.'],
      ['Follow the real game','The enhanced version scores only the cards that form the hand. The course rule is still there as a setting.'],
      ['Keep scoring separate','The scoring code does no input or output, so it can be tested without the terminal.'],
      ['Show the work','A live preview and a step-by-step log explain each score. The animation can be sped up or turned off.'],
      ['Make it feel like a card table','A new drawing layer in plain C adds colored cards, panels and meters with ANSI codes, and no libraries. The scoring code didn’t change.'],
      ['Suggest the best play','It scores every choice of 1 to 5 cards from the hand and shows the highest one, with the reason.'],
      ['Bring it to the browser','The C source was compiled to WebAssembly without changes and runs in a terminal on this page.']
    ],
    tech:[['Program',['C99','interface.c']], ['Interface',['Terminal','ANSI true color','Keyboard controls']], ['On this site',['WebAssembly','JavaScript']], ['Tests',['C unit tests','Python','pyte']], ['Help',['Claude']]],
    results:[['30','Jokers supported, with up to 5 in play'], ['84 of 84','scoring checks pass'], ['500,578','random hands gave the same scores as the original graded version, as reported in the project README']],
    resultsNote:'The tests cover the scoring rules. They don’t measure how useful it is to players.',
    lessons:['I learned to separate scoring logic from the interface and to test calculations systematically.','I also learned to make complex scoring rules easier to understand with step-by-step explanations.','The new interface was tested on macOS. The Windows version hasn’t been tested, so that is the next check to make.','It needs a terminal of at least 80 × 30 characters. Some terminals can’t draw the card suits, so there is a letters setting.','You type in your own cards. It doesn’t connect to the game.'],
    links:[['C source on GitHub',GITHUB + '/Machine-Project-for-CCPROG1-BALATRO-ASSIST',true]],
    demo:[['Play Balatro Assist','#balatro']]},

  {id:'photosynthesis', name:'PHOTOSYNTHESIS', kind:featured.kind, when:'Started January 2026 · public code since July 2026', where:'P-VALUE Club',
    cover:'img/shots/photosynthesis.webp', coverAlt:'The PHOTOSYNTHESIS start screen with its logo and an Initiate booth button',
    tagline:'A browser photobooth led by Sean Michael Caguiwa.', tags:['JavaScript','Canvas','No framework','AI-assisted'],
    facts:[['Project lead','Sean Michael Caguiwa, main proponent and developer'], ['My role',featured.role], ['Team','Five students, AI-assisted'], ['Team result',featured.result]],
    overview:'A browser photobooth led by Sean Michael Caguiwa, the project’s main proponent and developer. You take six photos, choose four, select a frame and get your strip.',
    problem:'It started as a class business with little capital, so the booth had to run on what the group already had. Using it at events raised new problems, which the December 2026 update worked on: photos and clips were mirrored differently in some browsers, and an unattended booth could leave one guest’s strip on screen for the next.',
    contribution:['Collaborator, not the main developer. Sean leads the project and wrote most of the code.','Contributed one update to the public code in December 2026, made with help from Claude Code. It added strip printing, saving the photo by QR code, asking before anything uploads, and a result screen that resets itself.','Helped pass the project on to the next group of P-VALUE Club members.'],
    team:'Led by Sean Michael Caguiwa, with our senior high group, LOCK IN. A groupmate created the frame designs. Five students, AI-assisted. P-VALUE Club members ran the booth at the school’s 2026 Caravan and added a frame of their own.',
    process:[
      ['Student business','It began as our group’s entrepreneurship project, with a booth built from leftover materials. The money went to paper and ink.'],
      ['Keep it simple','Plain HTML, CSS and JavaScript, with no framework or build step, so it opens in a browser.'],
      ['Load less','The frame picker shows small previews. The full-size frame loads only once a guest picks it.'],
      ['Handover','It was later handed over to the P-VALUE Club, where it’s still in use.'],
      ['New features','Sean has since added a vintage style, animated strips, a short clip with each shot, and saving by QR code.'],
      ['Ready for events','The December update I contributed to asks guests before anything uploads, prints two strips on a 4 × 6 sheet, and resets the screen after a minute.']
    ],
    tech:[['Page',['HTML','CSS','JavaScript','No framework']], ['Camera and strips',['getUserMedia','Canvas','MediaRecorder','Web Audio']], ['Sharing',['Cloudinary','QR code']], ['Help',['Claude Code']], ['Features Sean has since added',featured.later]],
    results:[['₱2,500','profit from ₱500 of materials, earned by the team'], ['30','frames in the public version, designed by a groupmate']],
    resultsNote:'The profit is the whole team’s result.',
    lessons:['I learned how to build around limited resources and prepare a web application for real event use.','Next, I would improve camera compatibility, printing reliability and the guest experience.','The booth needs a camera and a secure page, so opening the file directly doesn’t work.','The project has no automated tests. The camera steps have to be checked by hand.','A strip saved by QR code can be opened by anyone with the link, so the booth now asks first.'],
    links:[['Try the live booth',featured.live,true], [featured.label,featured.link,true], ['Source code on GitHub','https://github.com/SeanYooo/photosynthesisbooth',true], ['Sean Michael Caguiwa on LinkedIn',featured.lead.link,true]],
    demo:[['Try the live booth',featured.live]]}
];

// words for the main page. Named siteCopy because site.js already has a function called copy.
const siteCopy = {
  hero:{
    headline:'Things you can drive, test and break.',
    intro:'I’m a first-year Information Security student at De La Salle University. Drive the salt-harvesting robot I led and built, read the research behind it, or crack a cipher right here in your browser.'
  },
  projects:{
    salttech:{
      pitch:'A phone-controlled robot that scrapes and collects salt, built to ease heavy work under the sun.',
      points:['Main Proponent. I led the concept and research.','I wrote the Arduino code and built the robot.','3rd place, Robotics team category, DSTF Cavite Province.'],
      stat:['80.58%','of the salt recovered on average, over five trials on a small simulated pan']},
    seatrack:{
      pitch:'An attendance system that checks both the student’s card and the seat before marking anyone present.',
      points:['Project leader and main idea, team of five.','Code by Sean Michael S. Caguiwa, with my help.','Best Capstone Project, Grade 12 STEM.'],
      stat:['98.33%','of expected entries recorded correctly, 118 of 120, with a 12-seat prototype']},
    quakescape:{
      pitch:'An evacuation planner that looks for the safest way out, not only the shortest.',
      points:['Co-led with Sean Michael S. Caguiwa, the lead programmer. Built with AI help.','I designed the interface for people in a panic: a few clear steps.','The 3D demo here is a small version made for this site, with a made-up floor.'],
      stat:['Smoke + crowds','count toward the route, along with distance']}
  },
  more:{
    quercetin:'Co-lead, team of five. Computer modeling and lab tests of a shallot compound for lupus research. Early findings, not a treatment. 1st place, Life Science team category, DSTF Cavite Province.',
    balatro:'My C coursework, enhanced after grading with AI help. A poker-hand scorer that runs in your browser.',
    photosynthesis:'Led by Sean Michael Caguiwa, the main proponent and developer. I’m a collaborator, helping enhance the code of this browser photobooth.'
  },
  lab:{
    title:'Interactive Lab',
    intro:'Eight small demos of my projects, research and security basics. Pick one and try it. Everything works by click or tap.',
    stations:{
      robot:{name:'SaltTech robot', line:'Open the cover, then drive it.'},
      chair:{name:'SEATRACK chair', line:'Try a card without the student.'},
      planner:{name:'Evacuation planner', line:'Add smoke and watch the route change.'},
      molecule:{name:'Quercetin molecule', line:'Turn the compound we studied.'},
      shallot:{name:'Shallot quiz', line:'Guess which part worked best.'},
      balatro:{name:'Balatro Assist', line:'Play a poker hand in real C.'},
      password:{name:'Password strength', line:'See how long a guess might take.'},
      cipher:{name:'Caesar cipher', line:'Encrypt a message, then break it.'}
    }
  },
  about:{
    lead:'Rejection is redirection.',
    paragraphs:[
      'Every setback is fuel to build smarter and push harder. I’m a BS Information Security student at De La Salle University and a proud Jonathan M. Sterling Scholar. I treat every opportunity as both a privilege and a responsibility.',
      'I learn best by building. In high school, my teammates and I took research and tech projects from the ground up, from a salt-harvesting robot to a classroom attendance system. A lot of my learning still happens outside class: I’m working through CS50, Python, Docker and GitHub on my own time.',
      'I want to keep learning, contribute to a real engineering or security team through an internship, and one day give back to the people and communities that helped me get here.'
    ]
  },
  contact:{
    headline:'Have an internship open? Let’s talk.',
    intro:'I’m looking for a team where I can contribute to real engineering or security work and keep learning.',
    looking:['Entry-level internship','On-site or remote','Based in Imus, Calabarzon, Philippines']
  }
};
