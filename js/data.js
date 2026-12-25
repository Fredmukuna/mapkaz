/* ==========================================================
   EDIT THIS FILE to update the portfolio content.
   Everything below is SAMPLE content — replace it with
   Mapalo's real details before publishing.
   ========================================================== */

const PROFILE = {
  name: "Mapalo Kazembe",
  location: "Lusaka, Zambia",          // sample
  status: "Open to projects and roles",
  email: "hello@mapalokazembe.com",    // sample
  links: [
    { label: "GitHub",   url: "https://github.com/" },      // sample
    { label: "LinkedIn", url: "https://www.linkedin.com/" },// sample
    { label: "YouTube",  url: "https://www.youtube.com/" }, // sample
  ],
};

/* Line drawings for each project, in the same style as the hero arm.
   S = line stroke, Y = brass fill. */
const S = 'stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const Y = 'fill="var(--brass)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"';

const ART = {
  rover: `<svg viewBox="0 0 200 140" aria-hidden="true">
    <rect x="40" y="58" width="120" height="38" rx="6" ${Y}/>
    <rect x="86" y="34" width="28" height="24" rx="3" ${S}/>
    <path d="M100 34V20M92 20h16" ${S}/>
    <circle cx="62" cy="106" r="14" ${S}/><circle cx="62" cy="106" r="4" fill="var(--ink)"/>
    <circle cx="138" cy="106" r="14" ${S}/><circle cx="138" cy="106" r="4" fill="var(--ink)"/>
    <path d="M20 122h160" ${S} stroke-dasharray="6 6"/>
    <path d="M114 46 L150 30 M114 46 L150 62" ${S} stroke-dasharray="3 5"/>
  </svg>`,
  arm: `<svg viewBox="0 0 200 140" aria-hidden="true">
    <path d="M30 124h80" ${S}/><path d="M48 124 L56 108h28l8 16" fill="var(--ink)"/>
    <path d="M70 108 L96 58" stroke="var(--ink)" stroke-width="16" stroke-linecap="round"/>
    <path d="M70 108 L96 58" stroke="var(--brass)" stroke-width="10" stroke-linecap="round"/>
    <path d="M96 58 L142 50" stroke="var(--ink)" stroke-width="13" stroke-linecap="round"/>
    <path d="M96 58 L142 50" stroke="var(--brass)" stroke-width="7" stroke-linecap="round"/>
    <circle cx="96" cy="58" r="7" fill="var(--paper-hi)" stroke="var(--ink)" stroke-width="3"/>
    <path d="M146 44 L160 44 M146 56 L160 56" ${S}/>
    <rect x="150" y="92" width="20" height="20" ${S}/><rect x="176" y="92" width="14" height="20" ${Y}/>
    <path d="M120 124h76" ${S} stroke-dasharray="6 6"/>
  </svg>`,
  humanoid: `<svg viewBox="0 0 200 140" aria-hidden="true">
    <rect x="76" y="14" width="48" height="36" rx="8" ${Y}/>
    <circle cx="91" cy="32" r="4" fill="var(--ink)"/><circle cx="109" cy="32" r="4" fill="var(--ink)"/>
    <path d="M100 50v8" ${S}/>
    <rect x="80" y="58" width="40" height="44" rx="6" ${S}/>
    <path d="M80 66 L58 90 M120 66 L142 90" ${S}/>
    <path d="M90 102v26M110 102v26" ${S}/>
    <path d="M136 22 q10 8 0 16 M144 16 q16 14 0 28" ${S}/>
  </svg>`,
  iot: `<svg viewBox="0 0 200 140" aria-hidden="true">
    <path d="M20 118 q40 -14 80 0 t80 0" ${S}/>
    <rect x="44" y="70" width="22" height="32" rx="3" ${Y}/><path d="M55 102v18" ${S}/>
    <rect x="134" y="70" width="22" height="32" rx="3" ${Y}/><path d="M145 102v18" ${S}/>
    <path d="M100 48v60" ${S}/><rect x="90" y="38" width="20" height="12" ${S}/>
    <path d="M86 28 q14 -12 28 0 M78 20 q22 -20 44 0" ${S}/>
    <path d="M66 80 L90 50 M134 80 L110 50" ${S} stroke-dasharray="3 5"/>
  </svg>`,
  drone: `<svg viewBox="0 0 200 140" aria-hidden="true">
    <rect x="80" y="52" width="40" height="22" rx="4" ${Y}/>
    <path d="M80 58 L46 40 M120 58 L154 40 M80 68 L46 86 M120 68 L154 86" ${S}/>
    <ellipse cx="46" cy="40" rx="24" ry="5" ${S}/><ellipse cx="154" cy="40" rx="24" ry="5" ${S}/>
    <ellipse cx="46" cy="86" rx="24" ry="5" ${S}/><ellipse cx="154" cy="86" rx="24" ry="5" ${S}/>
    <path d="M92 74 L70 126 M108 74 L130 126" ${S} stroke-dasharray="3 5"/>
    <path d="M60 126h80" ${S}/>
  </svg>`,
  kit: `<svg viewBox="0 0 200 140" aria-hidden="true">
    <path d="M100 18 L156 46 V100 L100 128 L44 100 V46Z" ${S}/>
    <path d="M100 74 L156 46 M100 74V128 M100 74 L44 46" ${S}/>
    <path d="M100 74 L156 46 V100 L100 128Z" fill="var(--brass)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="72" cy="80" r="6" ${S}/><circle cx="72" cy="104" r="3" fill="var(--ink)"/>
  </svg>`,
};

/* "What I build" list. field must match one of FIELDS so a click can filter the projects. */
const SERVICES = [
  { label: "Autonomous robots", field: "Autonomous" },
  { label: "Machine vision",    field: "Machine vision" },
  { label: "Embedded systems",  field: "Embedded" },
  { label: "Robotics education", field: "Education" },
];

/* The statement in the cocoa band */
const STATEMENT = "I build robots for farms, factories and classrooms";

const FIELDS = ["All", "Autonomous", "Machine vision", "Embedded", "Education"];

const PROJECTS = [
  {
    name: "Warehouse delivery rover", year: "2025", field: "Autonomous", art: "rover",
    summary: "Self-driving rover that maps a building and carries small loads between stations.",
    problem: "Staff were walking several kilometres a day moving small parts between workstations.",
    build: "Welded aluminium chassis, LiDAR and wheel encoders, ROS 2 with Nav2 for mapping and path planning, and a charging dock it finds by itself.",
    result: "Runs a full shift indoors, steers around people, and returns to charge when its battery is low.",
    tags: ["ROS 2", "LiDAR", "SLAM", "Python"],
  },
  {
    name: "Vision-guided sorting arm", year: "2024", field: "Machine vision", art: "arm",
    summary: "Five-axis arm that recognises items on a conveyor and sorts them into bins.",
    problem: "Sorting produce by hand was slow and the grading was inconsistent between shifts.",
    build: "3D-printed five-axis arm with inverse kinematics written in Python, plus an object-detection model trained on photos taken on site.",
    result: "Sorts items in real time at a fraction of the cost of a commercial arm.",
    tags: ["OpenCV", "YOLO", "Inverse kinematics", "3D printing"],
  },
  {
    name: "Humanoid event guide", year: "2025", field: "Autonomous", art: "humanoid",
    summary: "Humanoid robot that greets visitors, answers questions and points them the right way.",
    problem: "Exhibitions needed a guide that could talk to hundreds of visitors a day without tiring.",
    build: "Servo-driven head and arms, face tracking so it looks at whoever is speaking, speech recognition and a conversational back end.",
    result: "Worked full days at public events and drew crowds to the stand.",
    tags: ["Speech recognition", "Face tracking", "Raspberry Pi", "C++"],
  },
  {
    name: "Smart farm sensor network", year: "2023", field: "Embedded", art: "iot",
    summary: "Solar-powered soil and weather sensors that text farmers when a field needs water.",
    problem: "Small farms lost crops because there was no easy way to tell when fields were too dry.",
    build: "Custom PCB around an ESP32, LoRa radio to a single gateway, solar charging, and a simple dashboard.",
    result: "Farmers get an SMS when to irrigate, which saves water and protects yields.",
    tags: ["ESP32", "LoRa", "PCB design", "MQTT"],
  },
  {
    name: "Crop inspection drone", year: "2024", field: "Machine vision", art: "drone",
    summary: "Quadcopter that flies set routes and flags stressed crops from the air.",
    problem: "Walking large fields to check plant health took days, so problems were found late.",
    build: "PX4 flight controller with waypoint missions, a downward camera, and a plant-health model run after each flight.",
    result: "One flight produces a field map with the problem areas marked.",
    tags: ["PX4", "Computer vision", "Mapping"],
  },
  {
    name: "Low-cost robotics kit", year: "2023", field: "Education", art: "kit",
    summary: "Affordable modular robot kit and lesson plan for school robotics clubs.",
    problem: "Imported robotics kits cost more than most schools can spend.",
    build: "Kit made from local and 3D-printed parts, with lessons that go from first wiring to a line-following robot.",
    result: "Students build a working robot in their first session.",
    tags: ["Arduino", "3D printing", "Curriculum"],
  },
];

const PARTS = [
  { part: "Robot software", tools: "ROS and ROS 2, Python, C and C++, Linux" },
  { part: "Electronics", tools: "Microcontrollers (ESP32, STM32, Arduino), sensors, motor drivers, KiCad PCB design" },
  { part: "Mechanical design", tools: "Fusion 360 and SolidWorks, 3D printing, laser cutting, basic machining" },
  { part: "Perception", tools: "OpenCV, object detection, LiDAR and depth cameras, SLAM" },
  { part: "Control", tools: "PID and state-space control, inverse kinematics, path planning" },
  { part: "Teaching", tools: "Workshop design, competition coaching, beginner-friendly documentation" },
];

const TIMELINE = [
  { years: "2023–now",  role: "Robotics engineer",        org: "Robotics lab, Lusaka",       desc: "Leads mobile robot and humanoid builds, writes embedded control code and runs hands-on robotics programmes." },
  { years: "2021–2023", role: "Embedded systems engineer", org: "Technology solutions firm", desc: "Built IoT sensor networks and firmware for agriculture and energy monitoring clients." },
  { years: "2020–2021", role: "Robotics intern",          org: "Innovation hub",              desc: "Prototyped robotic arms and 3D-printed parts and helped run STEM workshops for secondary schools." },
  { years: "2016–2020", role: "BEng, mechatronics",        org: "University", edu: true,       desc: "Final-year project: a vision-guided sorting robot. Led the university robotics team." },
];
