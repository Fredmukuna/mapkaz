/* ==========================================================
   EDIT THIS FILE to update the portfolio content.
   Projects use Mapalo's real videos. Profile, email, links,
   parts list and timeline are still SAMPLE content — replace
   them with Mapalo's real details before publishing.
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

/* "What I build" list. field must match one of FIELDS so a click can filter the projects. */
const SERVICES = [
  { label: "Humanoid robots",    field: "Humanoid" },
  { label: "Mobile robots",      field: "Mobile" },
  { label: "Embedded systems",   field: "Embedded" },
  { label: "Robotics education", field: "Education" },
];

/* The statement in the cocoa band */
const STATEMENT = "I build humanoids, rovers and robots that teach";

const FIELDS = ["All", "Humanoid", "Mobile", "Embedded", "Education"];

/* ----------------------------------------------------------
   PROJECTS — Mapalo's own videos (media/ folder).
   The descriptions were written from what the videos show.
   Ask Mapalo to check names, materials and parts, and add years.
   clips: one or more videos; the first clip's poster is the card image.
   ---------------------------------------------------------- */
const PROJECTS = [
  {
    name: "Life-size humanoid robot", field: "Humanoid", year: "",
    summary: "A full-body humanoid that stands on its own feet and moves its arms with servo motors.",
    what: "A standing humanoid robot with a head, torso, arms with hands, and legs.",
    build: "The frame is cut from white sheet material and joined with rivets. Servos at the shoulders and elbows drive the arms, with the wiring routed through the torso.",
    shows: "The robot lifts both arms out to the sides and swings them forward and back.",
    tags: ["Servo motors", "Mechanical design", "Humanoid"],
    clips: [{ src: "media/humanoid.mp4", poster: "media/humanoid.jpg" }],
  },
  {
    name: "Servo-arm robot torso", field: "Embedded", year: "",
    summary: "Two jointed arms on a round body, driven by an Arduino and servo motors.",
    what: "An upper-body robot: a round translucent body with two long arms and three-finger hands.",
    build: "An Arduino and the servo wiring sit inside the body. Each arm is made of riveted white links with servos at the shoulder and elbow.",
    shows: "The arms reach forward and the hands swing, then the camera looks inside at the Arduino and wiring.",
    tags: ["Arduino", "Servo motors", "Wiring"],
    clips: [{ src: "media/torso.mp4", poster: "media/torso.jpg" }],
  },
  {
    name: "Robot head with moving neck", field: "Humanoid", year: "",
    summary: "A white robot head on a motorised neck that turns and tilts.",
    what: "A robot head and neck, a step towards a humanoid that can look around.",
    build: "A white head shell mounted on a black neck mechanism, wired to control boards on the workbench.",
    shows: "The head turns and tilts as if looking around the room.",
    tags: ["Servo motors", "Animatronics", "Electronics"],
    clips: [{ src: "media/head.mp4", poster: "media/head.jpg" }],
  },
  {
    name: "Cup-carrying gripper rover", field: "Mobile", year: "",
    summary: "A LEGO SPIKE robot that drives to a cup, grips it with a claw and carries it along a taped route.",
    what: "A small wheeled robot with a two-jaw claw at the front for picking up and moving objects.",
    build: "Built on a LEGO Education SPIKE hub with two drive wheels and a motorised claw.",
    shows: "Clip 1: the rover grips a cup and carries it along the floor markings. Clip 2: it drives across the room to collect another cup.",
    tags: ["LEGO SPIKE", "Gripper", "Programming"],
    clips: [
      { src: "media/rover-1.mp4", poster: "media/rover-1.jpg" },
      { src: "media/rover-2.mp4", poster: "media/rover-2.jpg" },
    ],
  },
  {
    name: "Dancing LEGO robot", field: "Education", year: "",
    summary: "A LEGO SPIKE character with a sensor face and LED display that waves its arms and moves its legs.",
    what: "A robot character built to show students how motors, linkages and code make movement.",
    build: "A SPIKE hub in the base drives the arm and leg linkages. The ultrasonic sensor forms the face and the hub's light matrix shows an expression.",
    shows: "Three clips of the robot dancing: arms waving, legs stepping, and a close-up of its face.",
    tags: ["LEGO SPIKE", "Linkages", "STEM"],
    clips: [
      { src: "media/dancer-2.mp4", poster: "media/dancer-2.jpg" },
      { src: "media/dancer-1.mp4", poster: "media/dancer-1.jpg" },
      { src: "media/dancer-3.mp4", poster: "media/dancer-3.jpg" },
    ],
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
