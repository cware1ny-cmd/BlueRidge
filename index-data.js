// =========================================================================
// 1. GLOBAL COURSE METADATA
// =========================================================================
window.CourseMetadata = {
  docTitle: "RCIC Course",
  pageTitle: "Reactor Core Isolation Cooling",
  courseLogo: "logo.png",
  sidebarTitle: "Course Modules",
  dashText: [
    "Imagine a critical plant event where your expertise makes all the difference. Are you ready to keep the reactor core safe when normal cooling is lost? This in-depth course empowers you to master every aspect of the Reactor Core Isolation Cooling (RCIC) system, from understanding its vital safety function to confidently handling complex malfunctions. You'll explore the full spectrum of RCIC operation—purpose, layout, controls, troubleshooting, and technical requirements—gaining the knowledge and skills needed to ensure safe, reliable performance during any plant condition. Designed for licensed nuclear operators and trainees, this course will help you protect the core, meet regulatory demands, and respond decisively in high-stakes scenarios.",
    "To start the course, click the link below for Module 1. All preceding modules must be completed before you can progress to the next module."
    ]
};

// =========================================================================
// 2. COURSE STRUCTURE & MODULE MANIFEST
// =========================================================================
window.CourseManifestA = [
  { id: "1", title: "Text Blocks", data: "brs01-data.js", iconType: "lesson" },
  { id: "2", title: "Objective/Bulleted Lists", data: "brs02-data.js", iconType: "lesson" },
  { id: "3", title: "Accordions", data: "brs03-data.js", iconType: "lesson" },
  { id: "4", title: "Flashcards", data: "brs04-data.js", iconType: "lesson" },
  { id: "5", title: "Process Carousels", data: "brs05-data.js", iconType: "lesson" },
  { id: "6", title: "Tabbed Panels", data: "brs06-data.js", iconType: "lesson" },
  { id: "7", title: "Questions", data: "brs07-data.js", iconType: "lesson" },
  { id: "8", title: "Images", data: "brs08-data.js", iconType: "lesson" },
  { id: "9", title: "PDF Document", data: "brs09-data.js", iconType: "lesson" },
  { id: "10", title: "Blank Elements", data: "brs10-data.js", iconType: "lesson" }
];

window.CourseManifestB = [
  { id: "1", title: "System Introduction", data: "rcic01-data.js", iconType: "lesson" },
  { id: "2", title: "System Purpose and Safety Significance", data: "rcic02-data.js", iconType: "lesson" },
  { id: "3", title: "System Overview and Physical Arrangement", data: "rcic03-data.js", iconType: "lesson" },
  { id: "4", title: "Simplified Block Diagram", data: "rcic04-data.js", iconType: "lesson" },
  { id: "5", title: "Major Components", data: "rcic05-data.js", iconType: "lesson" },
  { id: "6", title: "Power Supplies", data: "rcic06-data.js", iconType: "lesson" },
  { id: "7", title: "Indications, Controls, Interlocks, and Alarms", data: "rcic07-data.js", iconType: "lesson" },
  { id: "8", title: "Response to Component Failures", data: "rcic08-data.js", iconType: "lesson" },
  { id: "9", title: "Interrelated Plant Systems", data: "rcic09-data.js", iconType: "lesson" },
  { id: "10", title: "Response to Loss of Interrelated Systems", data: "rcic10-data.js", iconType: "lesson" },
  { id: "11", title: "Plant Impacts for Loss of System", data: "rcic11-data.js", iconType: "lesson" },
  { id: "12", title: "Malfunctions and Immediate System Effects", data: "rcic12-data.js", iconType: "lesson" },
  { id: "13", title: "Falure Propagation and Cascading Effects", data: "rcic13-data.js", iconType: "lesson" },
  { id: "14", title: "Operational Procedures and Surveillance Testing", data: "rcic14-data.js", iconType: "lesson" },
  { id: "15", title: "Response During Abnormal Transients and Emergencies", data: "rcic15-data.js", iconType: "lesson", },
  { id: "16", title: "Tech Specs and Regulatory Documents", data: "rcic16-data.js", iconType: "lesson" },
  { id: "17", title: "Human Performance and Error Prevention", data: "rcic17-data.js", iconType: "lesson" },
  { id: "18", title: "Learning from Industry Events", data: "rcic18-data.js", iconType: "lesson" },
  { id: "19", title: "Practice Quiz", data: "rcic19-data.js", iconType: "quiz" }
];

let savedTrack = localStorage.getItem("selectedCourseTrack") || "A";
window.CourseManifest = savedTrack === "B" ? window.CourseManifestB : window.CourseManifestA;

// Automated context engine using URL query parameters
(function () {
  const manifest = window.CourseManifest;
  const requestedId = new URLSearchParams(window.location.search).get("id");

  // Fall back to the first module if the ID is missing or unknown
  let index = manifest.findIndex((mod) => mod.id === requestedId);
  if (index === -1) index = 0;

  const currentModule = manifest[index];
  const hasNext = index < manifest.length - 1;

  window.NavigationContext = {
    currentIndex: index,
    currentModuleId: currentModule.id,
    currentDataFile: currentModule.data,
    hasPrevious: index > 0,
    hasNext,
    prevFile: index > 0 ? `./module.html?id=${manifest[index - 1].id}` : "./index.html",
    nextFile: hasNext ? `./module.html?id=${manifest[index + 1].id}` : "./index.html",
  };
})();