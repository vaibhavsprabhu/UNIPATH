/* ============================================================
   script.js — SIT Campus Guide
   Language  : JavaScript (ES6+)
   Purpose   : All interactivity, data, DOM manipulation,
               chatbot logic, map navigation, search, filters
   ============================================================

   HOW TO ADD API KEYS:
   - Line 14: Replace 'YOUR_GEMINI_API_KEY' with your key from aistudio.google.com
   - Line 15: Replace 'YOUR_GOOGLE_MAPS_API_KEY' from console.cloud.google.com
   ============================================================ */

/* ---------- API Keys (replace with your actual keys) ---------- */
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';
let USER_LOCATION = null;

/* ============================================================
   SECTION 1 — DATA
   All campus information stored as JavaScript arrays/objects
   ============================================================ */

/* --- Department Data --- */
const DEPTS = [
  {
    id: 'cse', name: 'Computer Science & Engineering', short: 'CSE',
    cat: 'engineering', emoji: '💻',
    desc: 'The CSE department offers B.E., M.Tech and Ph.D. programmes focusing on software engineering, AI, data science, networking and cyber security.',
    location: 'Block A, North Wing', hod: 'Prof. Dr. R. Shashidhara',
    students: 480, labs: 'Programming Lab, AI Lab, Network Lab', founded: 1980
  },
  {
    id: 'ise', name: 'Information Science & Engineering', short: 'ISE',
    cat: 'engineering', emoji: '🌐',
    desc: 'ISE focuses on information systems, database management, cloud computing and web technologies with strong industry connections.',
    location: 'Block B, 2nd Floor', hod: 'Prof. Dr. M. Siddappa',
    students: 360, labs: 'Database Lab, Web Lab, Cloud Lab', founded: 1998
  },
  {
    id: 'aiml', name: 'AI & Machine Learning', short: 'AIML',
    cat: 'engineering', emoji: '🤖',
    desc: 'Newest department dedicated to Artificial Intelligence, Machine Learning, Deep Learning and Data Science. State-of-the-art GPU labs.',
    location: 'GJCB Block, 4th Floor', hod: 'Prof. Dr. K. Manjunath',
    students: 120, labs: 'GPU Lab, ML Research Lab', founded: 2020
  },
  {
    id: 'ece', name: 'Electronics & Communication Engg.', short: 'ECE',
    cat: 'engineering', emoji: '📡',
    desc: 'ECE covers VLSI design, embedded systems, signal processing, wireless communications and IoT.',
    location: 'Block C, Ground Floor', hod: 'Prof. Dr. S. Suma',
    students: 420, labs: 'VLSI Lab, Embedded Lab, Signal Lab', founded: 1976
  },
  {
    id: 'ete', name: 'Electronics & Telecom Engg.', short: 'ETE',
    cat: 'engineering', emoji: '📻',
    desc: 'ETE specialises in telecommunications, optical fibre, satellite communication and RF engineering.',
    location: 'Block C, 1st Floor', hod: 'Prof. Dr. B. Nataraj',
    students: 120, labs: 'Telecom Lab, RF Lab', founded: 1992
  },
  {
    id: 'mech', name: 'Mechanical Engineering', short: 'MECH',
    cat: 'engineering', emoji: '⚙️',
    desc: 'One of the oldest departments offering design, manufacturing, thermal engineering, robotics and CAD/CAM.',
    location: 'Workshop Block, South Wing', hod: 'Prof. Dr. H. Nagesh',
    students: 360, labs: 'CAD Lab, Workshop, Thermal Lab', founded: 1963
  },
  {
    id: 'civil', name: 'Civil Engineering', short: 'CIVIL',
    cat: 'engineering', emoji: '🏗️',
    desc: 'Civil Engineering covers structural analysis, geotechnical, transportation, environmental and water resource engineering.',
    location: 'Block D, Ground Floor', hod: 'Prof. Dr. V. Kumar',
    students: 240, labs: 'Concrete Lab, Surveying Lab, GIS Lab', founded: 1966
  },
  {
    id: 'eee', name: 'Electrical & Electronics Engg.', short: 'EEE',
    cat: 'engineering', emoji: '⚡',
    desc: 'EEE covers power systems, control systems, electrical machines, power electronics and smart grid technologies.',
    location: 'Block E, West Wing', hod: 'Prof. Dr. P. Ravi',
    students: 180, labs: 'Power Lab, Control Lab, Drives Lab', founded: 1970
  },
  {
    id: 'mba', name: 'Master of Business Administration', short: 'MBA',
    cat: 'management', emoji: '📊',
    desc: '2-year MBA programme covering finance, marketing, HR, operations and entrepreneurship with strong industry exposure.',
    location: 'Management Block, 1st Floor', hod: 'Prof. Dr. A. Lakshmi',
    students: 120, labs: 'Business Simulation Lab, Finance Lab', founded: 2001
  },
  {
    id: 'mca', name: 'Master of Computer Applications', short: 'MCA',
    cat: 'management', emoji: '🖥️',
    desc: '3-year MCA programme focusing on advanced software development, algorithms and enterprise computing.',
    location: 'Management Block, 2nd Floor', hod: 'Prof. Dr. C. Priya',
    students: 90, labs: 'Software Dev Lab, Project Lab', founded: 1999
  },
  {
    id: 'chem', name: 'Chemistry', short: 'CHEM',
    cat: 'science', emoji: '🧪',
    desc: 'Department of Chemistry supports first-year engineering chemistry and offers research in nano-materials, polymers and green chemistry.',
    location: 'Science Block, Ground Floor', hod: 'Prof. Dr. D. Usha',
    students: 0, labs: 'Chemistry Lab 1 & 2, Research Lab', founded: 1963
  },
  {
    id: 'phy', name: 'Physics', short: 'PHY',
    cat: 'science', emoji: '⚛️',
    desc: 'Department of Physics offers engineering physics courses and research in optics, semiconductors and condensed matter.',
    location: 'Science Block, 1st Floor', hod: 'Prof. Dr. G. Mohan',
    students: 0, labs: 'Optics Lab, Electronics Lab', founded: 1963
  },
  {
    id: 'math', name: 'Mathematics', short: 'MATH',
    cat: 'science', emoji: '📐',
    desc: 'Department of Mathematics offers engineering mathematics and research in applied mathematics, cryptography and operations research.',
    location: 'Science Block, 2nd Floor', hod: 'Prof. Dr. R. Devi',
    students: 0, labs: 'Computing Lab', founded: 1963
  }
];

const DEPT_IMAGES = {
  cse: 'cse.jpg',
  ise: 'ise.jpg',
  aiml: 'cse-aiml.jpg',
  ece: 'ece.jpg',
  ete: 'ete.jpg',
  mech: 'mechanical.jpg',
  civil: 'civil.jpg',
  eee: 'eee.jpg',
  mba: 'mba.jpg',
  mca: 'mca.jpg',
  chem: 'chemistry.jpg',
  phy: 'physics.jpg',
  math: 'mathematics.jpg'
};

const getDeptImage = id => `${DEPT_IMAGES[id] || 'cse.jpg'}`;

/* --- GJCB Block Floor Data --- */
const FLOORS = {
  gf: {
    name: 'Ground Floor', icon: '🏫',
    desc: 'Administrative offices, reception, principal office, exam cell and primary access staircases.',
    rooms: [
      { num: 'GF-01', name: 'Principal Office', type: 'Administrative' },
      { num: 'GF-02', name: 'Administrative Office', type: 'Administrative' },
      { num: 'GF-03', name: 'Exam Cell', type: 'Administrative' },
      { num: 'GF-04', name: 'Accounts Office', type: 'Administrative' },
      { num: 'GF-05', name: 'Reception / Enquiry', type: 'Reception' },
      { num: 'GF-06', name: 'Seminar Hall', type: 'Hall — 150 seats' },
      { num: 'GF-07', name: 'Smart Classroom A', type: 'Classroom — 60 seats' },
      { num: 'GF-08', name: 'Boys Common Room', type: 'Utility' }
    ],
    tags: ['🚻 Restrooms', '🪜 Staircase A', '🪜 Staircase B', '♿ Ramp Access', '📶 WiFi Zone']
  },
  f1: {
    name: 'First Floor', icon: '1️⃣',
    desc: 'Main classrooms for first-year CSE, ECE and CIVIL engineering batches.',
    rooms: [
      { num: 'A-101', name: 'Classroom A-101', type: 'CSE — 60 seats' },
      { num: 'A-102', name: 'Classroom A-102', type: 'CSE — 60 seats' },
      { num: 'A-103', name: 'Classroom A-103', type: 'ECE — 60 seats' },
      { num: 'A-104', name: 'Classroom A-104', type: 'CIVIL — 60 seats' },
      { num: 'A-105', name: 'Tutorial Room', type: 'Small room — 30 seats' },
      { num: 'A-106', name: 'Drawing Hall', type: 'Engineering Drawing — 80 seats' },
      { num: 'A-107', name: 'Staff Room — CSE', type: 'Faculty Room' },
      { num: 'A-108', name: 'Staff Room — ECE', type: 'Faculty Room' }
    ],
    tags: ['🚻 Restrooms', '🪜 Staircase A', '🪜 Staircase B', '📶 WiFi Zone', '📺 Projector Rooms']
  },
  f2: {
    name: 'Second Floor', icon: '2️⃣',
    desc: 'Classrooms for ISE, MECH and EEE first-year batches plus Physics lab.',
    rooms: [
      { num: 'A-201', name: 'Classroom A-201', type: 'ISE — 60 seats' },
      { num: 'A-202', name: 'Classroom A-202', type: 'MECH — 60 seats' },
      { num: 'A-203', name: 'Classroom A-203', type: 'EEE — 60 seats' },
      { num: 'A-204', name: 'Classroom A-204', type: 'Mixed Batch — 60 seats' },
      { num: 'A-205', name: 'Classroom A-205', type: 'Mixed Batch — 60 seats' },
      { num: 'A-206', name: 'Physics Laboratory', type: 'Lab — 40 students' },
      { num: 'A-207', name: 'Staff Room — ISE', type: 'Faculty Room' },
      { num: 'A-208', name: 'Staff Room — MECH', type: 'Faculty Room' }
    ],
    tags: ['🚻 Restrooms', '🪜 Staircase A', '🪜 Staircase B', '📶 WiFi Zone', '🔬 Physics Lab']
  },
  f3: {
    name: 'Third Floor', icon: '3️⃣',
    desc: 'Chemistry lab, MBA classrooms and project rooms.',
    rooms: [
      { num: 'A-301', name: 'Classroom A-301', type: 'MBA — 50 seats' },
      { num: 'A-302', name: 'Classroom A-302', type: 'MBA — 50 seats' },
      { num: 'A-303', name: 'Chemistry Laboratory', type: 'Lab — 40 students' },
      { num: 'A-304', name: 'Math Tutorial Room', type: '30 seats' },
      { num: 'A-305', name: 'Project Room 1', type: 'Project Lab — 20 seats' },
      { num: 'A-306', name: 'Project Room 2', type: 'Project Lab — 20 seats' },
      { num: 'A-307', name: 'Staff Room — MBA', type: 'Faculty Room' },
      { num: 'A-308', name: 'HOD Office', type: 'Administrative' }
    ],
    tags: ['🚻 Restrooms', '🪜 Staircase A', '🧪 Chemistry Lab', '📶 WiFi Zone']
  },
  f4: {
    name: 'Fourth Floor', icon: '4️⃣',
    desc: 'AIML department, GPU Computer labs and research centre.',
    rooms: [
      { num: 'A-401', name: 'AIML Classroom', type: 'AIML — 60 seats' },
      { num: 'A-402', name: 'AI/ML Lab', type: 'Lab — 40 systems' },
      { num: 'A-403', name: 'GPU Research Lab', type: 'Research Lab' },
      { num: 'A-404', name: 'Computer Science Lab', type: 'Lab — 40 systems' },
      { num: 'A-405', name: 'IoT & Embedded Lab', type: 'Lab — 30 stations' },
      { num: 'A-406', name: 'Research Room', type: 'Research — 15 seats' },
      { num: 'A-407', name: 'Staff Room — AIML', type: 'Faculty Room' },
      { num: 'A-408', name: 'Innovation Hub', type: 'Startup Incubation' }
    ],
    tags: ['🚻 Restrooms', '🪜 Staircase A', '💻 GPU Lab', '📶 WiFi Zone', '🚀 Innovation Hub']
  }
};

/* --- Campus Location Data (for Map) --- */
const LOCATIONS = [
  {
    id: 'admin', name: 'Administrative Block', icon: '🏛️', cat: 'admin',
    lat: 13.3465, lng: 77.0947,
    desc: 'Main administrative building with principal office, registrar and accounts.',
    dist: 'Entry Gate — 200m', time: '3 min walk',
    steps: [
      'Enter from main gate',
      'Walk straight 100m',
      'Turn left at the fountain',
      'Administrative block is on the right'
    ]
  },
  {
    id: 'gjcb', name: 'GJCB Block', icon: '🏫', cat: 'academic',
    lat: 13.3470, lng: 77.0940,
    desc: 'First-year students study here. Ground + 4 floors, 30+ classrooms.',
    dist: 'Main Gate — 150m', time: '2 min walk',
    steps: [
      'Enter main gate',
      'Take the first right',
      'Walk 80m straight',
      'GJCB Block will be on your left'
    ]
  },
  {
    id: 'library', name: 'Central Library', icon: '📚', cat: 'facility',
    lat: 13.3460, lng: 77.0952,
    desc: 'One of the best technical libraries in Karnataka with 1 lakh+ books.',
    dist: 'Admin Block — 100m', time: '2 min walk',
    steps: [
      'From Admin block',
      'Walk towards the east',
      'Cross the open courtyard',
      'Library building with glass facade on your left'
    ]
  },
  {
    id: 'canteen', name: 'Main Canteen', icon: '🍽️', cat: 'facility',
    lat: 13.3455, lng: 77.0942,
    desc: 'Main student canteen. Open 7:30 AM – 8 PM.',
    dist: 'GJCB Block — 100m', time: '2 min walk',
    steps: [
      'Exit GJCB block from south door',
      'Walk 60m straight',
      'Canteen is behind the parking area'
    ]
  },
  {
    id: 'cse', name: 'CSE Department', icon: '💻', cat: 'academic',
    lat: 13.3475, lng: 77.0955,
    desc: 'Computer Science & Engineering — Block A, North Wing.',
    dist: 'Admin Block — 250m', time: '3 min walk',
    steps: [
      'From admin block walk north',
      'Cross the basketball court',
      'Enter Block A',
      'CSE is on Ground and 1st floor'
    ]
  },
  {
    id: 'ise', name: 'ISE Department', icon: '🌐', cat: 'academic',
    lat: 13.3473, lng: 77.0954,
    desc: 'Information Science & Engineering — Block B, 2nd Floor.',
    dist: 'CSE Dept — 80m', time: '2 min walk',
    steps: [
      'From CSE Dept walk east',
      'Enter Block B',
      'Take staircase to 2nd floor',
      'ISE labs and classrooms are on the 2nd floor'
    ]
  },
  {
    id: 'aiml', name: 'AIML Department', icon: '🤖', cat: 'academic',
    lat: 13.3470, lng: 77.0940,
    desc: 'AI & Machine Learning — 4th Floor, GJCB Block.',
    dist: 'GJCB Block — same building', time: '1 min walk',
    steps: [
      'Enter GJCB Block',
      'Take the elevator or staircase to 4th floor',
      'AIML classrooms are in the north wing',
      'GPU lab and research rooms are nearby'
    ]
  },
  {
    id: 'ete', name: 'ETE Department', icon: '📻', cat: 'academic',
    lat: 13.3467, lng: 77.0957,
    desc: 'Electronics & Telecom Engineering — Block C, 1st Floor.',
    dist: 'ECE Dept — same block', time: '1 min walk',
    steps: [
      'From ECE Dept go to Block C staircase',
      'Climb to 1st floor',
      'Turn left to the ETE section',
      'ETE classrooms are on the east side'
    ]
  },
  {
    id: 'eee', name: 'EEE Department', icon: '⚡', cat: 'academic',
    lat: 13.3466, lng: 77.0959,
    desc: 'Electrical & Electronics Engineering — Block E, West Wing.',
    dist: 'Main Gate — 380m', time: '5 min walk',
    steps: [
      'From main gate walk straight past admin block',
      'Turn left towards Block E',
      'Enter the west wing',
      'EEE classrooms are on the ground floor'
    ]
  },
  {
    id: 'mba', name: 'MBA Department', icon: '📊', cat: 'academic',
    lat: 13.3471, lng: 77.0948,
    desc: 'Master of Business Administration — Management Block, 1st Floor.',
    dist: 'Admin Block — 220m', time: '3 min walk',
    steps: [
      'From admin block walk north-east',
      'Reach the management block',
      'Take stairs to 1st floor',
      'MBA classrooms are on the left wing'
    ]
  },
  {
    id: 'mca', name: 'MCA Department', icon: '🖥️', cat: 'academic',
    lat: 13.3471, lng: 77.0949,
    desc: 'Master of Computer Applications — Management Block, 2nd Floor.',
    dist: 'MBA Dept — one floor above', time: '1 min walk',
    steps: [
      'From MBA Dept take the staircase up one floor',
      'Turn right after exiting the stairs',
      'MCA classrooms are on the north side',
      'Software labs are nearby'
    ]
  },
  {
    id: 'chem', name: 'Chemistry Department', icon: '🧪', cat: 'academic',
    lat: 13.3462, lng: 77.0953,
    desc: 'Chemistry department — Science Block, Ground Floor.',
    dist: 'Library — 120m', time: '2 min walk',
    steps: [
      'From library head east',
      'Enter the Science Block',
      'Chemistry labs are on the ground floor',
      'Research lab and tutorial rooms are nearby'
    ]
  },
  {
    id: 'phy', name: 'Physics Department', icon: '⚛️', cat: 'academic',
    lat: 13.3461, lng: 77.0954,
    desc: 'Physics department — Science Block, 1st Floor.',
    dist: 'Chemistry Dept — upstairs', time: '1 min walk',
    steps: [
      'From Chemistry Dept take the stairs to 1st floor',
      'Walk straight down the corridor',
      'Physics classrooms and lab are on the left',
      'Optics and electronics lab are nearby'
    ]
  },
  {
    id: 'math', name: 'Mathematics Department', icon: '📐', cat: 'academic',
    lat: 13.3463, lng: 77.0951,
    desc: 'Mathematics department — Science Block, 2nd Floor.',
    dist: 'Library — 130m', time: '2 min walk',
    steps: [
      'From library enter the Science Block',
      'Take stairs to 2nd floor',
      'Math department rooms are along the north corridor',
      'Tutorial classes and faculty rooms are nearby'
    ]
  },
  {
    id: 'hostel_boys', name: "Boys' Hostel", icon: '🏠', cat: 'hostel',
    lat: 13.3440, lng: 77.0935,
    desc: "Kaveri, Tungabhadra, Sharavathi hostel blocks with 2000+ beds.",
    dist: 'Main Gate — 600m', time: '8 min walk',
    steps: [
      'From main gate turn right',
      'Walk along the boundary wall',
      'Cross the sports ground',
      'Hostel blocks on the south-west corner'
    ]
  },
  {
    id: 'hostel_girls', name: "Girls' Hostel", icon: '🏡', cat: 'hostel',
    lat: 13.3442, lng: 77.0930,
    desc: "Cauvery, Hemavathi blocks for girl students.",
    dist: 'Main Gate — 550m', time: '7 min walk',
    steps: [
      'From main gate turn right',
      'Walk along boundary wall',
      'Girls hostel is adjacent to boys hostel'
    ]
  },
  {
    id: 'sports', name: 'Sports Ground & Gym', icon: '⚽', cat: 'facility',
    lat: 13.3445, lng: 77.0948,
    desc: 'Football, cricket, basketball, gym, volleyball.',
    dist: 'Main Gate — 500m', time: '7 min walk',
    steps: [
      'Walk straight from admin block',
      'Pass the academic blocks',
      'Sports complex is at the rear of campus'
    ]
  },
  {
    id: 'medical', name: 'Medical Centre', icon: '🏥', cat: 'facility',
    lat: 13.3462, lng: 77.0944,
    desc: 'Doctor on duty Mon–Sat 9 AM – 5 PM. Ambulance available.',
    dist: 'Admin Block — 100m', time: '1 min walk',
    steps: ['Medical centre is immediately east of admin block']
  },
  {
    id: 'bank', name: 'SBI ATM & Bank', icon: '🏦', cat: 'facility',
    lat: 13.3467, lng: 77.0943,
    desc: 'SBI branch (Mon–Fri 10–4). ATM open 24×7.',
    dist: 'GJCB Block — 50m', time: '1 min walk',
    steps: ['SBI branch is right next to GJCB block', 'ATM is open 24×7']
  }
];

/* --- Clubs Data --- */
const CLUBS = [
  { name: 'IEEE Student Branch', cat: 'technical', emoji: '⚡', color: '#e3f0ff', desc: 'IEEE SIT chapter organises workshops, technical talks, paper presentations and competitions in electronics and computing.', contact: 'ieee.sit@sit.ac.in' },
  { name: 'CSI Student Chapter', cat: 'technical', emoji: '💻', color: '#e3f0ff', desc: 'Computer Society of India chapter focuses on software development, coding contests, hackathons and IT industry interactions.', contact: 'csi.sit@sit.ac.in' },
  { name: 'ACM Student Chapter', cat: 'technical', emoji: '🖥️', color: '#e3f0ff', desc: 'Association for Computing Machinery hosts competitive programming, algorithm workshops and research discussions.', contact: 'acm.sit@sit.ac.in' },
  { name: 'Robotics Club', cat: 'technical', emoji: '🤖', color: '#e3f0ff', desc: 'Build robots, participate in national competitions and explore automation, IoT and embedded systems projects.', contact: 'robotics@sit.ac.in' },
  { name: 'Culturals Committee', cat: 'cultural', emoji: '🎭', color: '#fff3cd', desc: 'Organises annual cultural fest SPANDAN with music, dance, drama, art and literary events.', contact: 'culturals@sit.ac.in' },
  { name: 'Music Club', cat: 'cultural', emoji: '🎵', color: '#fff3cd', desc: 'Classical and western music, jam sessions, college band performances and inter-college competitions.', contact: 'music@sit.ac.in' },
  { name: 'Fine Arts Club', cat: 'cultural', emoji: '🎨', color: '#fff3cd', desc: 'Painting, sculpture, photography and digital art — showcased at annual exhibition.', contact: 'arts@sit.ac.in' },
  { name: 'Drama & Theatre Club', cat: 'cultural', emoji: '🎬', color: '#fff3cd', desc: 'Street plays, one-act plays, monologues and participation in state-level drama competitions.', contact: 'drama@sit.ac.in' },
  { name: 'Innovation & Startup Cell', cat: 'innovation', emoji: '🚀', color: '#d4edda', desc: 'SIT incubation centre supports student startups with mentorship, funding guidance and prototype development.', contact: 'startup@sit.ac.in' },
  { name: 'KSCST Project Club', cat: 'innovation', emoji: '🔬', color: '#d4edda', desc: 'Karnataka State Council for Science & Technology — government-funded research projects for undergrads.', contact: 'kscst@sit.ac.in' },
  { name: 'NSS Unit', cat: 'innovation', emoji: '🌱', color: '#d4edda', desc: 'National Service Scheme — community service, blood donation, tree plantation, rural camp activities.', contact: 'nss@sit.ac.in' },
  { name: 'Sports Board', cat: 'sports', emoji: '⚽', color: '#f8d7da', desc: 'Organises cricket, football, basketball, volleyball, athletics, chess — intra and inter-college tournaments.', contact: 'sports@sit.ac.in' },
  { name: 'Cycling Club', cat: 'sports', emoji: '🚴', color: '#f8d7da', desc: 'Long-distance cycling events, campus cycling tours and fitness rides. Open to all students.', contact: 'cycling@sit.ac.in' }
];

/* --- Facilities Data --- */
const FACILITIES = [
  { name: 'Central Library', icon: 'fas fa-book', color: '#1a3c6e', loc: 'Near Admin Block', desc: '1 lakh+ books, e-journals, digital library, reading halls. Open 8 AM – 9 PM.' },
  { name: 'Main Canteen', icon: 'fas fa-utensils', color: '#2a5298', loc: 'Central Campus', desc: 'Hygienic canteen serving breakfast, lunch, snacks and dinner.' },
  { name: "Boys' Hostels", icon: 'fas fa-home', color: '#1a3c6e', loc: 'South-West Campus', desc: '3 hostel blocks with 2000+ beds, WiFi, hot water, laundry and 24-hour security.' },
  { name: "Girls' Hostels", icon: 'fas fa-home', color: '#2a5298', loc: 'South-West Campus', desc: '2 hostel blocks for girl students with enhanced security and all modern amenities.' },
  { name: 'Sports Complex', icon: 'fas fa-futbol', color: '#1a3c6e', loc: 'South Campus', desc: 'Football, cricket, basketball, volleyball, badminton, gym and athletics tracks.' },
  { name: 'Medical Centre', icon: 'fas fa-hospital', color: '#2a5298', loc: 'Near Admin Block', desc: 'Qualified doctor, nurse, first-aid, emergency care. Ambulance on campus.' },
  { name: 'Workshop', icon: 'fas fa-tools', color: '#1a3c6e', loc: 'South Wing', desc: 'Mechanical workshop with lathes, welding, carpentry and fabrication equipment.' },
  { name: 'Computer Centre', icon: 'fas fa-desktop', color: '#2a5298', loc: 'Block A', desc: '300+ high-performance computers, 24-hour internet, licensed software.' },
  { name: 'Auditorium', icon: 'fas fa-microphone', color: '#1a3c6e', loc: 'Central Campus', desc: '1500-seat auditorium for convocations, cultural events and seminars.' },
  { name: 'SBI Bank & ATM', icon: 'fas fa-landmark', color: '#2a5298', loc: 'Near GJCB Block', desc: 'SBI branch with ATM available 24×7 for students and staff.' },
  { name: 'Post Office', icon: 'fas fa-envelope', color: '#1a3c6e', loc: 'Near Main Gate', desc: 'Campus post office for courier, money orders and postal services.' },
  { name: 'Cooperative Store', icon: 'fas fa-store', color: '#2a5298', loc: 'Central Campus', desc: 'Stationery, books, electronics and daily essentials at subsidised rates.' }
];

/* --- Chatbot Knowledge Base ---
   Each entry has:
   q: array of keywords to match
   a: HTML response string
   action: optional function to navigate to relevant section
*/
const KB = [
  {
    q: ['where is gjcb', 'gjcb block', 'gjcb location'],
    a: '📍 <b>GJCB Block</b> is near the <b>Main Gate</b>. Walk straight after entering — take first right. 2 min walk! It\'s the <b>first-year hub</b> with Ground + 4 floors.',
    action: () => show('gjcb')
  },
  {
    q: ['which floor', 'classroom a-', 'room number', 'a-101', 'a-102', 'a-205', 'a-401'],
    a: '🏫 <b>GJCB Block Floors:</b><br>• <b>Ground:</b> Admin, Principal, Seminar Hall<br>• <b>1st:</b> A-101 to A-108 (CSE, ECE, CIVIL)<br>• <b>2nd:</b> A-201 to A-208 (ISE, MECH, EEE + Physics Lab)<br>• <b>3rd:</b> A-301 to A-308 (MBA + Chemistry Lab)<br>• <b>4th:</b> A-401 to A-408 (AIML + GPU Lab)',
    action: () => show('gjcb')
  },
  {
    q: ['cse department', 'computer science'],
    a: '💻 <b>CSE Dept</b> is in <b>Block A, North Wing</b>. From main gate walk north, cross basketball court, enter Block A. HOD: Prof. Dr. R. Shashidhara.',
    action: () => { selectLoc('cse'); show('mappage'); }
  },
  {
    q: ['ece', 'electronics communication'],
    a: '📡 <b>ECE Dept</b> is in <b>Block C, Ground Floor</b>. From main gate go straight, take right after admin block, walk 150m.',
    action: () => { selectLoc('ece'); show('mappage'); }
  },
  {
    q: ['mechanical', 'mech department'],
    a: '⚙️ <b>Mechanical Dept</b> is in <b>Workshop Block, South Wing</b>. Walk straight past canteen, turn right to Workshop Block.',
    action: () => { selectLoc('mech'); show('mappage'); }
  },
  {
    q: ['aiml', 'ai department', 'machine learning'],
    a: '🤖 <b>AIML Dept</b> is on the <b>4th Floor of GJCB Block</b> (Rooms A-401 to A-408). Includes GPU Research Lab.',
    action: () => show('gjcb')
  },
  {
    q: ['library', 'central library'],
    a: '📚 <b>Central Library</b> is east of Admin Block. Walk east, cross the courtyard. Open <b>8 AM – 9 PM</b>. 1 lakh+ books!',
    action: () => { selectLoc('library'); show('mappage'); }
  },
  {
    q: ['canteen', 'food', 'mess', 'eat'],
    a: '🍽️ <b>Main Canteen</b> is 100m south of GJCB Block. Exit south door, walk 60m — behind parking area. Open <b>7:30 AM – 8 PM</b>.',
    action: () => { selectLoc('canteen'); show('mappage'); }
  },
  {
    q: ['hostel', 'boys hostel', 'girls hostel', 'stay'],
    a: '🏠 <b>Hostels</b> are in South-West campus.<br>• <b>Boys:</b> Kaveri, Tungabhadra, Sharavathi<br>• <b>Girls:</b> Cauvery, Hemavathi<br>From gate turn right, walk ~600m past sports ground.',
    action: () => { selectLoc('hostel_boys'); show('mappage'); }
  },
  {
    q: ['sports', 'gym', 'football', 'cricket', 'basketball'],
    a: '⚽ <b>Sports Complex</b> is at the rear south side. Football, cricket, basketball, gym, volleyball, badminton.',
    action: () => { selectLoc('sports'); show('mappage'); }
  },
  {
    q: ['principal', 'principal office'],
    a: '🏛️ <b>Principal\'s Office</b> is Room <b>GF-01 on the Ground Floor of GJCB Block</b>. Immediately on the right as you enter.',
    action: () => show('gjcb')
  },
  {
    q: ['medical', 'hospital', 'doctor', 'health'],
    a: '🏥 <b>Medical Centre</b> is east of Admin Block. Doctor: Mon–Sat 9 AM – 5 PM. Ambulance available on campus.',
    action: () => { selectLoc('medical'); show('mappage'); }
  },
  {
    q: ['clubs', 'activities', 'join', 'student club'],
    a: '🎯 <b>SIT Clubs:</b><br>• <b>Technical:</b> IEEE, CSI, ACM, Robotics<br>• <b>Cultural:</b> Culturals, Music, Drama, Fine Arts<br>• <b>Innovation:</b> Startup Cell, KSCST, NSS<br>• <b>Sports:</b> Sports Board, Cycling Club',
    action: () => show('clubs')
  },
  {
    q: ['atm', 'bank', 'sbi', 'money'],
    a: '🏦 <b>SBI Branch & ATM</b> next to GJCB Block. Branch: Mon–Fri 10 AM – 4 PM. ATM: <b>24×7</b>.',
    action: () => { selectLoc('bank'); show('mappage'); }
  },
  {
    q: ['wifi', 'internet', 'network'],
    a: '📶 <b>WiFi</b> is available campus-wide. Connect to <b>"SIT-Campus"</b> and log in with your student ID. GJCB block has full coverage on all floors.'
  },
  {
    q: ['hello', 'hi', 'hey', 'good morning', 'start'],
    a: '👋 Hello! I\'m your <b>SIT Campus Assistant</b>! I can help you find:<br>• Departments & classrooms<br>• GJCB block floors & rooms<br>• Facilities & clubs<br>• Navigation directions<br><br>What would you like to know?'
  },
  {
    q: ['thank', 'thanks', 'thank you'],
    a: '😊 You\'re welcome! Feel free to ask anything else about SIT campus!'
  },
  {
    q: ['bye', 'goodbye'],
    a: '👋 Goodbye! Have a great time at SIT. Come back anytime you need help!'
  }
];

/* ============================================================
   SECTION 2 — SEARCH INDEX
   Flat list of all searchable items for the global search bar
   ============================================================ */
const SEARCH_INDEX = [
  // Departments
  ...DEPTS.map(d => ({
    name: d.name, type: 'Department', icon: 'fas fa-building',
    action: () => { openDeptModal(d); show('departments'); }
  })),
  // Map locations
  ...LOCATIONS.map(l => ({
    name: l.name, type: 'Location', icon: 'fas fa-map-marker-alt',
    action: () => { selectLoc(l.id); show('mappage'); }
  })),
  // Clubs
  ...CLUBS.map(c => ({
    name: c.name, type: 'Club', icon: 'fas fa-users',
    action: () => show('clubs')
  })),
  // Facilities
  ...FACILITIES.map(f => ({
    name: f.name, type: 'Facility', icon: 'fas fa-star',
    action: () => show('facilities')
  })),
  // Individual classrooms
  { name: 'A-101 Classroom (GJCB 1F)', type: 'Classroom', icon: 'fas fa-door-open', action: () => { show('gjcb'); showFloor('f1'); } },
  { name: 'A-205 Classroom (GJCB 2F)', type: 'Classroom', icon: 'fas fa-door-open', action: () => { show('gjcb'); showFloor('f2'); } },
  { name: 'A-303 Chemistry Lab', type: 'Lab', icon: 'fas fa-flask', action: () => { show('gjcb'); showFloor('f3'); } },
  { name: 'A-206 Physics Lab', type: 'Lab', icon: 'fas fa-flask', action: () => { show('gjcb'); showFloor('f2'); } },
  { name: 'A-402 AI/ML Lab', type: 'Lab', icon: 'fas fa-robot', action: () => { show('gjcb'); showFloor('f4'); } },
  { name: 'A-403 GPU Research Lab', type: 'Lab', icon: 'fas fa-microchip', action: () => { show('gjcb'); showFloor('f4'); } },
  { name: 'A-106 Drawing Hall', type: 'Classroom', icon: 'fas fa-ruler', action: () => { show('gjcb'); showFloor('f1'); } },
  { name: 'GF-01 Principal Office', type: 'Office', icon: 'fas fa-user-tie', action: () => { show('gjcb'); showFloor('gf'); } },
  { name: 'GF-06 Seminar Hall', type: 'Hall', icon: 'fas fa-chalkboard', action: () => { show('gjcb'); showFloor('gf'); } }
];

/* ============================================================
   SECTION 3 — PAGE NAVIGATION
   ============================================================ */

/**
 * show(id) — Switch between page sections
 * Hides all sections, shows the one with matching id,
 * updates active nav link, closes mobile menu, scrolls to top
 */
function show(id) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  // Show requested section
  const sec = document.getElementById(id);
  if (sec) sec.classList.add('active');

  // Update active nav link
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('data-p') === id);
  });

  // Close mobile nav menu
  document.getElementById('navLinks').classList.remove('open');

  // Scroll back to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * toggleNav() — Toggle mobile hamburger menu
 */
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ============================================================
   SECTION 4 — SPLASH SCREEN
   ============================================================ */
window.addEventListener('load', () => {
  // Wait 2.6 seconds (matching CSS animation), then hide splash
  setTimeout(() => {
    document.getElementById('splash').classList.add('gone');

    // Initialize all sections after splash
    renderDepts();
    renderGJCB();
    renderMap();
    renderClubs();
    renderFacilities();
    showFloor('gf');   // show ground floor by default
    initChatbot();     // start chatbot with welcome message
  }, 2600);
});

/* ============================================================
   SECTION 5 — GLOBAL SEARCH
   ============================================================ */

/**
 * doSearch() — Search all campus items as user types
 */
function doSearch() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const drop = document.getElementById('searchDrop');

  // Clear if empty
  if (!query) {
    drop.classList.remove('open');
    drop.innerHTML = '';
    return;
  }

  // Filter search index
  const results = SEARCH_INDEX
    .filter(item => item.name.toLowerCase().includes(query))
    .slice(0, 8); // max 8 results

  if (!results.length) {
    drop.innerHTML = '<div class="sr-item"><i class="fas fa-search"></i><div><div class="sr-name">No results found</div><div class="sr-cat">Try a different keyword</div></div></div>';
    drop.classList.add('open');
    return;
  }

  // Build result HTML
  drop.innerHTML = results.map((r, i) => `
    <div class="sr-item" onclick="handleSearchClick(${SEARCH_INDEX.indexOf(r)})">
      <i class="${r.icon}"></i>
      <div>
        <div class="sr-name">${r.name}</div>
        <div class="sr-cat">${r.type}</div>
      </div>
    </div>`).join('');

  drop.classList.add('open');
}

/**
 * handleSearchClick(index) — Execute search result action
 */
function handleSearchClick(index) {
  SEARCH_INDEX[index].action();
  clearSearch();
}

/**
 * clearSearch() — Reset search bar
 */
function clearSearch() {
  document.getElementById('searchInput').value = '';
  const drop = document.getElementById('searchDrop');
  drop.classList.remove('open');
  drop.innerHTML = '';
}

// Close search dropdown when clicking outside
document.addEventListener('click', e => {
  if (!e.target.closest('#gsearch')) {
    document.getElementById('searchDrop').classList.remove('open');
  }
});

/* ============================================================
   SECTION 6 — DEPARTMENT FUNCTIONS
   ============================================================ */

/**
 * renderDepts(filter) — Build department cards in the DOM
 */
function renderDepts(filter = 'all') {
  const grid = document.getElementById('deptGrid');
  const list = filter === 'all' ? DEPTS : DEPTS.filter(d => d.cat === filter);

  grid.innerHTML = list.map(d => `
    <div class="dept-card" onclick="openDeptModal(DEPTS.find(x => x.id === '${d.id}'))">
      <div class="dept-top"><img src="${getDeptImage(d.id)}" alt="${d.name}" /></div>
      <div class="dept-body">
        <h3>${d.name} <small style="font-size:.74rem;color:var(--tl)">(${d.short})</small></h3>
        <p>${d.desc.substring(0, 110)}...</p>
        <div class="dept-footer">
          <span class="dept-loc"><i class="fas fa-map-marker-alt"></i> ${d.location}</span>
          <button class="dept-nav-btn"
                  onclick="event.stopPropagation(); selectLoc('${d.id}'); show('mappage')">
            <i class="fas fa-directions"></i> Navigate
          </button>
        </div>
      </div>
    </div>`).join('');
}

/**
 * filterDepts(cat, btn) — Filter departments by category
 */
function filterDepts(cat, btn) {
  document.querySelectorAll('.filter-bar .fb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderDepts(cat);
}

/**
 * openDeptModal(d) — Open department detail popup
 */
function openDeptModal(d) {
  if (!d) return;

  document.getElementById('deptModalBody').innerHTML = `
    <div class="modal-head">${d.emoji}</div>
    <div class="modal-body">
      <img class="dept-modal-img" src="${getDeptImage(d.id)}" alt="${d.name}" />
      <h2>${d.name}</h2>
      <span class="modal-tag">${d.short} · ${d.cat.charAt(0).toUpperCase() + d.cat.slice(1)}</span>
      <p>${d.desc}</p>
      <div class="modal-chips">
        <span class="chip"><i class="fas fa-map-marker-alt"></i> ${d.location}</span>
        <span class="chip"><i class="fas fa-user-tie"></i> HOD: ${d.hod}</span>
        ${d.students ? `<span class="chip"><i class="fas fa-users"></i> ${d.students}+ Students</span>` : ''}
        <span class="chip"><i class="fas fa-calendar"></i> Est. ${d.founded}</span>
      </div>
      <p><strong>Labs & Facilities:</strong> ${d.labs}</p>
      <button class="btn btn-gold"
              onclick="closeDeptModal(); selectLoc('${d.id}'); show('mappage')">
        <i class="fas fa-directions"></i> Get Directions on Map
      </button>
    </div>`;

  document.getElementById('deptModal').classList.add('show');
}

/**
 * closeDeptModal() — Close department popup
 */
function closeDeptModal() {
  document.getElementById('deptModal').classList.remove('show');
}

/* ============================================================
   SECTION 7 — GJCB BLOCK FUNCTIONS
   ============================================================ */

/**
 * renderGJCB() — Build all floor panels from FLOORS data
 */
function renderGJCB() {
  const container = document.getElementById('gjcbFloorContent');

  container.innerHTML = Object.entries(FLOORS).map(([key, f]) => `
    <div class="floor-pane ${key === 'gf' ? 'on' : ''}" id="floor-${key}">

      <div class="floor-title">${f.icon} ${f.name}</div>
      <div class="floor-desc">${f.desc}</div>

      <!-- Room cards grid -->
      <div class="rooms-grid">
        ${f.rooms.map(r => `
          <div class="room-card">
            <span class="rnum">${r.num}</span>
            <div class="rinfo">
              <h4>${r.name}</h4>
              <p>${r.type}</p>
            </div>
          </div>`).join('')}
      </div>

      <!-- Facility tags (stairs, restrooms etc.) -->
      <div class="floor-tags">
        ${f.tags.map(t => `<span class="ftag">${t}</span>`).join('')}
      </div>
    </div>`).join('');
}

/**
 * showFloor(key, btn) — Switch visible floor panel
 */
function showFloor(key, btn) {
  // Hide all floor panels
  document.querySelectorAll('.floor-pane').forEach(p => p.classList.remove('on'));

  // Show selected floor
  const pane = document.getElementById('floor-' + key);
  if (pane) pane.classList.add('on');

  // Update active tab button
  if (btn) {
    document.querySelectorAll('.ftab').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
  }
}

/* ============================================================
   SECTION 8 — CAMPUS MAP FUNCTIONS
   ============================================================ */

/**
 * renderMap() — Build category pills and location cards
 */
function renderMap() {
  // Build unique category pills from location data
  const cats = [...new Set(LOCATIONS.map(l => l.cat))];

  document.getElementById('locPills').innerHTML =
    `<span class="lpill on" onclick="filterLocsByPill('all', this)">All</span>` +
    cats.map(c =>
      `<span class="lpill" onclick="filterLocsByPill('${c}', this)">
        ${c.charAt(0).toUpperCase() + c.slice(1)}
      </span>`
    ).join('');

  // Render all location cards
  renderLocList('all');
}

/**
 * renderLocList(cat) — Render the location cards grid
 */
function renderLocList(cat) {
  const list = cat === 'all' ? LOCATIONS : LOCATIONS.filter(l => l.cat === cat);

  document.getElementById('locList').innerHTML = list.map(l => `
    <div class="loc-card" onclick="selectLoc('${l.id}')">
      <div class="loc-icon">${l.icon}</div>
      <div>
        <h4>${l.name}</h4>
        <p>${l.dist} · ${l.time}</p>
      </div>
    </div>`).join('');
}

/**
 * filterLocsByPill(cat, btn) — Filter location list by category pill
 */
function filterLocsByPill(cat, btn) {
  document.querySelectorAll('.loc-pills .lpill').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderLocList(cat);
}

/**
 * filterLocs() — Live search filter for the map search box
 */
function filterLocs() {
  const query = document.getElementById('mapSearch').value.toLowerCase();
  const list = LOCATIONS.filter(l => l.name.toLowerCase().includes(query));

  document.getElementById('locList').innerHTML = list.map(l => `
    <div class="loc-card" onclick="selectLoc('${l.id}')">
      <div class="loc-icon">${l.icon}</div>
      <div>
        <h4>${l.name}</h4>
        <p>${l.dist} · ${l.time}</p>
      </div>
    </div>`).join('');
}

/**
 * selectLoc(id) — Show location on map with navigation directions
 */
function selectLoc(id) {
  const loc = LOCATIONS.find(l => l.id === id);
  if (!loc) return;

  // Keep the campus map fixed; only update the navigation panel.
  document.getElementById('navPh').style.display = 'none';
  document.getElementById('navDest').style.display = 'block';

  document.getElementById('navDest').innerHTML = `
    <div class="nav-dest">
      <div style="font-size:2rem;margin-bottom:8px">${loc.icon}</div>
      <div class="nav-dest-name">${loc.name}</div>
      <div class="nav-dest-desc">${loc.desc}</div>
      <div class="nav-metric"><i class="fas fa-route"></i> ${loc.dist}</div>
      <div class="nav-metric"><i class="fas fa-walking"></i> ${loc.time}</div>
      <div class="nav-metric"><i class="fas fa-map-marker-alt"></i> SIT Campus, Tumkur</div>
      <div class="nav-steps">
        <h5>📍 Walking Directions</h5>
        ${loc.steps.map((step, i) => `
          <div class="nav-step">
            <i class="fas fa-arrow-right"></i>
            <span><strong>Step ${i + 1}:</strong> ${step}</span>
          </div>`).join('')}
      </div>
    </div>`;

  showToast(`📍 Showing: ${loc.name}`);
}

/**
 * getMyLoc() — Get user's current GPS location via browser API
 */
function getMyLoc() {
  if (!navigator.geolocation) {
    showToast('Geolocation not supported by your browser');
    return;
  }

  showToast('📡 Getting your location...');

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      USER_LOCATION = { lat, lng };
      // Update map to show user's location
      const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.005}%2C${lat - 0.005}%2C${lng + 0.005}%2C${lat + 0.005}&layer=mapnik&marker=${lat}%2C${lng}`;
      document.getElementById('mapIframe').src = src;
      showToast('✅ Your location found!');
    },
    () => {
      showToast('❌ Could not access location. Please allow permission.');
    }
  );
}

/* ============================================================
   SECTION 9 — CLUBS FUNCTIONS
   ============================================================ */

/**
 * renderClubs(filter) — Build club cards in DOM
 */
function renderClubs(filter = 'all') {
  const grid = document.getElementById('clubsGrid');
  const list = filter === 'all' ? CLUBS : CLUBS.filter(c => c.cat === filter);

  grid.innerHTML = list.map(c => {
    // Map category to CSS tag class
    const tagClass = {
      technical: 't-tech',
      cultural: 't-cult',
      innovation: 't-inno',
      sports: 't-sport'
    }[c.cat] || 't-tech';

    return `
      <div class="club-card">
        <div class="club-banner" style="background:${c.color}">${c.emoji}</div>
        <div class="club-body">
          <span class="ctag ${tagClass}">${c.cat}</span>
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
          <div class="club-contact">
            <i class="fas fa-envelope"></i> ${c.contact}
          </div>
        </div>
      </div>`;
  }).join('');
}

/**
 * filterClubs(cat, btn) — Filter clubs by category
 */
function filterClubs(cat, btn) {
  document.querySelectorAll('#clubs .filter-bar .fb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderClubs(cat);
}

/* ============================================================
   SECTION 10 — FACILITIES FUNCTIONS
   ============================================================ */

/**
 * renderFacilities() — Build facility cards in DOM
 */
function renderFacilities() {
  document.getElementById('facGrid').innerHTML = FACILITIES.map(f => `
    <div class="fac-card">
      <div class="fac-icon" style="background:linear-gradient(135deg,${f.color},var(--navy-light))">
        <i class="${f.icon}"></i>
      </div>
      <h3>${f.name}</h3>
      <p>${f.desc}</p>
      <div class="fac-loc"><i class="fas fa-map-marker-alt"></i> ${f.loc}</div>
    </div>`).join('');
}

/* ============================================================
   SECTION 11 — VIRTUAL TOUR FUNCTIONS
   ============================================================ */

/**
 * playTour(url, title) — Embed a YouTube video in the player
 */
function playTour(url, title) {
  const box = document.getElementById('vpBox');
  box.classList.add('show');
  document.getElementById('vpTitle').textContent = title;
  // Add autoplay parameter
  document.getElementById('vpFrame').src = url + '?autoplay=1';
  // Scroll to player
  box.scrollIntoView({ behavior: 'smooth' });
}

/**
 * closeTour() — Close the video player
 */
function closeTour() {
  document.getElementById('vpBox').classList.remove('show');
  document.getElementById('vpFrame').src = ''; // stop video
}

/**
 * addCustomVideo() — Add a user-submitted YouTube video
 */
function addCustomVideo() {
  const inputEl = document.getElementById('ytUrlInput');
  const url = inputEl.value.trim();

  if (!url) { showToast('Please enter a YouTube URL'); return; }

  // Extract YouTube video ID from various URL formats
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  const embedUrl = match
    ? `https://www.youtube.com/embed/${match[1]}`
    : url;

  // Create a new thumbnail card for the custom video
  const div = document.createElement('div');
  div.style.cssText = 'background:#fff;border:1.5px solid var(--border);border-radius:12px;overflow:hidden;margin-top:12px;';
  div.innerHTML = `
    <div style="height:120px;background:linear-gradient(135deg,var(--navy),var(--navy-light));
                display:flex;align-items:center;justify-content:center;
                font-size:2.5rem;color:rgba(255,255,255,.7);cursor:pointer"
         onclick="playTour('${embedUrl}', 'Student Video')">
      <i class="fas fa-play-circle"></i>
    </div>
    <div style="padding:10px;font-size:.82rem;font-weight:600;color:var(--navy)">
      Student Submitted Video
    </div>`;

  document.getElementById('customVids').appendChild(div);
  inputEl.value = '';
  showToast('✅ Video added successfully!');
}

/* ============================================================
   SECTION 12 — CHATBOT FUNCTIONS
   ============================================================ */
let chatOpen = false; // track if chatbot window is open

/**
 * initChatbot() — Send initial welcome message
 */
function initChatbot() {
  addBotMsg(
    "👋 Hi! I'm your <b>SIT Campus Assistant</b>! Ask me anything about the campus — " +
    "classrooms, departments, facilities, clubs, or navigation. How can I help you today?"
  );
}

/**
 * toggleChat() — Open/close chatbot window
 */
function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatbot-win').classList.toggle('open', chatOpen);
  document.getElementById('chatbot-btn').classList.toggle('open', chatOpen);
  // Switch icon between robot and X
  document.getElementById('chatIcon').className = chatOpen ? 'fas fa-times' : 'fas fa-robot';
  // Hide notification badge once opened
  document.getElementById('notifBadge').style.display = 'none';
}

// Alias for hero button
function openChat() {
  if (!chatOpen) toggleChat();
}

/**
 * addBotMsg(html) — Add a bot message bubble to chat
 */
function addBotMsg(html) {
  const msgs = document.getElementById('cbMsgs');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const div = document.createElement('div');
  div.className = 'msg bot';
  div.innerHTML = `
    <div class="bubble">${html}</div>
    <div class="msg-time">${time}</div>`;

  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight; // auto-scroll
}

/**
 * addUserMsg(text) — Add a user message bubble to chat
 */
function addUserMsg(text) {
  const msgs = document.getElementById('cbMsgs');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `
    <div class="bubble">${text}</div>
    <div class="msg-time">${time}</div>`;

  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

/**
 * showTyping() — Show "..." typing animation
 */
function showTyping() {
  const msgs = document.getElementById('cbMsgs');
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="typing">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

/**
 * hideTyping() — Remove typing animation
 */
function hideTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

/**
 * sendMsg() — Main function to process user input and reply
 */
function sendMsg() {
  const input = document.getElementById('cbInput');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  addUserMsg(text);
  showTyping();

  // Use Gemini API if key is provided, else use local knowledge base
  if (GEMINI_API_KEY && GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY') {
    callGeminiAPI(text);
  } else {
    // Simulate a natural delay before replying
    setTimeout(() => {
      hideTyping();
      const response = findLocalResponse(text);
      addBotMsg(response.a);
      // If response has a navigation action, run it after a short delay
      if (response.action) setTimeout(response.action, 600);
    }, 800 + Math.random() * 500);
  }
}

/**
 * quickMsg(text) — Send a predefined quick reply
 */
function quickMsg(text) {
  if (!chatOpen) toggleChat();
  document.getElementById('cbInput').value = text;
  sendMsg();
}

/**
 * findLocalResponse(text) — Match user text against knowledge base
 */
function findLocalResponse(text) {
  const t = text.toLowerCase();

  // Check each KB entry's keyword array
  for (const entry of KB) {
    if (entry.q.some(keyword => t.includes(keyword))) {
      return entry;
    }
  }

  // Default fallback response
  return {
    a: `🤔 I'm not sure about that. I can help with:<br>
        • Department locations (CSE, ECE, MECH etc.)<br>
        • GJCB Block floors & room numbers<br>
        • Library, Canteen, Hostel, Medical Centre<br>
        • Clubs & activities<br><br>
        Try: <em>"Where is CSE department?"</em> or <em>"Which floor is A-205?"</em>`
  };
}

/**
 * callGeminiAPI(userText) — Call Google Gemini AI for smarter responses
 * Requires GEMINI_API_KEY to be set at top of file
 */
async function callGeminiAPI(userText) {
  // System context about SIT campus
  const systemContext = `You are SIT Campus Assistant for Siddaganga Institute of Technology, Tumkur, Karnataka.
  Help students navigate the campus. Key campus facts:
  - GJCB Block: near main gate, 5 floors (Ground to 4th), first year classes
  - CSE: Block A North Wing | ECE: Block C | MECH: Workshop South Wing | AIML: GJCB 4th Floor
  - Library: near admin block, open 8AM-9PM | Canteen: central campus, 7:30AM-8PM
  - Boys Hostel: south-west campus | Girls Hostel: adjacent to boys
  - Sports Complex: south campus | Medical Centre: near admin block
  - SBI ATM: near GJCB block, 24/7 | WiFi: "SIT-Campus" network across campus
  Keep answers concise, friendly and helpful for new students. Use emojis.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemContext + '\n\nStudent asks: ' + userText }] }],
          generationConfig: { maxOutputTokens: 300, temperature: 0.7 }
        })
      }
    );

    const data = await response.json();
    hideTyping();

    // Extract text from Gemini response
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text
      || findLocalResponse(userText).a;

    addBotMsg(reply);

  } catch (err) {
    // If API fails, fall back to local knowledge base
    console.error('Gemini API error:', err);
    hideTyping();
    addBotMsg(findLocalResponse(userText).a);
  }
}

/* ============================================================
   SECTION 13 — UTILITY FUNCTIONS
   ============================================================ */

/**
 * showToast(msg) — Show a temporary notification popup
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ============================================================
   SECTION 14 — SCROLL EVENT LISTENERS
   ============================================================ */
window.addEventListener('scroll', () => {
  // Show/hide back-to-top button
  const btt = document.getElementById('btt');
  btt.classList.toggle('show', window.scrollY > 300);

  // Darken navbar shadow on scroll
  document.querySelector('nav').style.boxShadow =
    window.scrollY > 10
      ? '0 4px 30px rgba(0,0,0,.3)'
      : '0 2px 20px rgba(26,60,110,.25)';
});