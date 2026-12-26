// Every research paper on the site. This is the only file to edit when you add or change one.
//
// To add a paper:
//   1. sh add-paper.sh "/path/to/paper.pdf" short-name last-page "Paper title" "Author names"
//      This puts a safe copy in manuscripts/ without the appendices that hold addresses, numbers or signatures.
//   2. Copy a block below and fill it in. slug becomes the address: /research/short-name/
//   3. node source/build-research.mjs     to see it here
//      sh update-site.sh                  to put it live
//
// finding is one plain sentence with the study’s main result, worded as the study’s own claim.
// badge: true shows your role as a solid blue tag.
//
// hold: true keeps a paper on your computer only. Delete that line when it's ready to go live.
// A paper with an empty contributions list is a draft: you see it on your computer, but it is never uploaded.
module.exports = [
  {
    slug: 'seatrack',
    name: 'SEATRACK',
    title: 'SEATRACK: An Automated Classroom Attendance System Integrating Force-Sensitive Resistors (FSR) for Seat Occupancy Detection and RFID-Based Student Identification with Arduino Data Logging',
    year: '2026', date: 'February 2026', field: 'Engineering', type: 'Grade 12 capstone',
    pdf: 'manuscripts/seatrack.pdf', pages: 68,
    stat: ['98.33%', 'of expected attendance entries recorded'],
    summary: 'A classroom attendance system that pairs pressure sensors under the seats with RFID student cards, then logs each entry online. The team checked its accuracy against expected attendance and its speed against a manual roll call.',
    finding: 'The study reports that a 12-seat prototype recorded 118 of 120 expected attendance entries correctly, in a controlled classroom setting.',
    role: 'Project leader',
    contributions: ['Led the team of five.', 'Came up with the main idea.', 'Helped with the code, which Sean Michael S. Caguiwa wrote.'],
    method: ['Placed twelve pressure sensors under seats, read by an Arduino Uno.', 'Sent seat numbers and times to GitHub over Wi-Fi.', 'Checked 10 trials against expected attendance and compared it with manual roll calls.'],
    tools: ['Arduino Uno', 'FSR sensors', 'RFID', 'ESP8266', 'Tinkercad', 'GitHub', 'Jamovi', 'Excel'],
    outcomes: ['118 of 120 expected entries recorded correctly.', 'Best Capstone Project, Grade 12 STEM.'],
    authors: ['Kurt Alvin G. Encarnacion', 'Sean Michael S. Caguiwa', 'Jhorge Avan S. Germino', 'Althea Cassandra I. Delara', 'Calixe Joe Balbastro'],
    adviser: 'Ceejay P. Isaac',
    note: ''
  },
  {
    slug: 'shallot-quercetin',
    name: 'Shallot quercetin',
    title: 'In Silico and In Vitro Analyses of the Antioxidant, Immunotropic, and Pharmacokinetic Properties of Isolated Quercetin from Shallot (A. ascalonicum) Parts Ethanolic Extract for Systemic Lupus Erythematosus Therapeutic Potential',
    year: '2025', date: 'November 2025', field: 'Life science', type: 'Experimental study',
    pdf: 'manuscripts/shallot-quercetin.pdf', pages: 93,
    stat: ['92.78%', 'inhibition of protein denaturation by fresh shallot skin, in a lab test'],
    summary: 'A study of quercetin from shallot skin, flesh, shoots and roots as a possible research candidate for lupus, using computer modeling followed by laboratory tests.',
    finding: 'The study reports that fresh shallot skin had the most quercetin and the highest activity in one laboratory assay, an early finding that has not been tested in people.',
    role: 'Co-lead',
    contributions: ['Co-led the multi-phase study.', 'Helped evaluate the data in Jamovi.', 'Led technical documentation for the team’s manuscripts.'],
    method: ['Modeled how quercetin binds to lupus-related proteins.', 'Predicted its drug-like properties and safety risks.', 'Measured quercetin in each shallot part with HPLC.', 'Tested the extracts with an egg albumin assay.'],
    tools: ['AutoDock Vina', 'PyMOL', 'SwissADME', 'OSIRIS', 'PASS Online', 'HPLC', 'Jamovi'],
    outcomes: ['Fresh skin showed the highest activity in the egg albumin test.', '1st place, Life Science (Team), DSTF Cavite Province.'],
    authors: ['Sean Michael S. Caguiwa', 'Kurt Alvin G. Encarnacion', 'Jhorge Avan S. Germino', 'Althea Cassandra I. Delara', 'Calixe Joe Balbastro'],
    adviser: 'Ceejay P. Isaac',
    note: 'These are computer and laboratory findings only. They don’t show that quercetin treats lupus.'
  },
  {
    slug: 'solar-lighting',
    name: 'Solar street lighting',
    title: 'Perceived Lighting Quality and its Relationship to Residents’ Sense of Safety and Satisfaction with Solar Street Lighting in Selected Communities of Imus and Kawit, Cavite',
    year: '2026', date: 'March 2026', field: 'Community study', type: 'Survey research',
    pdf: 'manuscripts/solar-lighting.pdf', pages: 55,
    stat: ['0.667', 'correlation between lighting quality and feeling safe'],
    summary: 'A survey of 91 residents on how they rate solar street lights, and whether people who rate the lighting higher also feel safer and more satisfied.',
    finding: 'The study found that residents who rated the lighting higher also tended to feel safer (r = 0.667) and more satisfied (r = 0.534), which shows a link but not a cause.',
    role: 'Main Proponent', badge: true,
    contributions: ['Led the core concept of the study.', 'Led its research design and development.', 'Led the overall research, carried out with four teammates.'],
    method: ['Surveyed residents of Pag-asa III in Imus and Gahak in Kawit.', 'Used a five-point questionnaire on lighting, safety and satisfaction.', 'Tested the relationships with Pearson correlation.'],
    tools: ['Survey questionnaire', 'Weighted mean', 'Pearson correlation'],
    outcomes: ['Moderate link between lighting quality and sense of safety (r = 0.667).', 'Moderate link between lighting quality and satisfaction (r = 0.534).'],
    authors: ['Kurt Alvin G. Encarnacion', 'Sean Michael S. Caguiwa', 'Jhorge Avan S. Germino', 'Althea Cassandra I. Delara', 'Calixe Joe Balbastro'],
    adviser: 'Ceejay P. Isaac',
    note: 'A correlation shows that two things move together, not that one causes the other.'
  },
  {
    slug: 'quakescape',
    name: 'QuakEscape',
    title: 'QuakEscape: Webpage for Optimal Earthquake and Fire Emergency Evacuation Route Planning',
    year: '2024', date: '2024', field: 'Computational science', type: 'Research proposal',
    pdf: 'manuscripts/quakescape.pdf', pages: 13, complete: true,
    stat: ['Proposal', 'with route measurements planned for 1 to 10 rooms'],
    summary: 'The proposal behind QuakEscape, a webpage meant to work out the best evacuation route for a school building during an earthquake or fire.',
    finding: 'This is a proposal, so it has no findings yet: it sets out the research questions, the planned webpage and how the team meant to test it.',
    role: 'Co-lead',
    contributions: ['Co-led the project with Sean Michael S. Caguiwa, the team leader and lead programmer.', 'Helped set requirements for the AI-assisted build, then reviewed and tested it.', 'Designed the interface for panicked users with no technical background.'],
    method: ['Planned a webpage that computes the best route from building data.', 'Planned to measure distances from rooms to exits.', 'Planned load-time trials, a drill and user ratings.'],
    tools: ['HTML', 'CSS', 'JavaScript', 'VS Code'],
    outcomes: ['This paper is a proposal, so it reports no measured results.', 'Another student later entered the project and placed 2nd at DSTF Cavite Province.'],
    authors: ['Sean Michael S. Caguiwa', 'Kurt Alvin G. Encarnacion', 'Yumika Dane P. Alvarez', 'Marc John Vince S. Guevarra', 'Rosemarie D. Oliver'],
    adviser: 'Eric Laurence Gandia',
    note: ''
  },
  {
    slug: 'salttech',
    name: 'SaltTech',
    title: 'SaltTech: An Arduino-based Salt Harvesting Technology',
    year: '2023', date: 'School year 2023–2024', field: 'Robotics', type: 'Prototype study',
    pdf: 'manuscripts/salttech.pdf', pages: 21,
    stat: ['80.58%', 'of the salt collected, on average'],
    summary: 'A Bluetooth-controlled robot that scrapes and collects salt, built to ease the heavy work of salt farmers. The team tested it on a small simulated salt pan.',
    finding: 'The study reports that the prototype collected 80.58% of 1 kg of salt in 154 seconds, averaged over five trials on a simulated pan.',
    role: 'Main Proponent', badge: true,
    contributions: ['Led the core concept and the overall research.', 'Led the technical design and development of the prototype.', 'Wrote the Arduino code and built the robot.'],
    method: ['Drove two DC motors from an Arduino Uno and motor shield.', 'Controlled it from a phone over Bluetooth.', 'Ran five trials on a 7 × 4 ft simulated salt pan.'],
    tools: ['Arduino Uno', 'Arduino IDE', 'L293D motor shield', 'HC-05 Bluetooth', 'Dabble'],
    outcomes: ['80.58% of the salt collected in 154 seconds, averaged over five trials.', '3rd place, Robotics and Intelligent Machines (Team), DSTF Cavite Province.'],
    authors: ['Kim Justine H. Bantolin', 'Kurt Alvin G. Encarnacion', 'Lauren Ann Azada'],
    adviser: 'Eric Laurence Gandia and Jeremy Gonzales',
    note: ''
  }
];
