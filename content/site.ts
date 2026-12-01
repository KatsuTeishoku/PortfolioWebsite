export const sectionIds = ["home", "work", "about"] as const;
export type SectionId = (typeof sectionIds)[number];

export const nav = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About Me" },
] as const satisfies ReadonlyArray<{ id: SectionId; label: string }>;

export const site = {
  name: "Jhaycee Anthony Acain",
  title:
    "Master of Science in Computer Engineering Candidate - Major in Digital Hardware Systems",
  email: "jhayceeworkfiles@gmail.com",
  lastUpdated: "December 1, 2026",
  location: "Cebu, Philippines",
  institution: "University of San Carlos",
  portrait: {
    src: "/jhaycee-acain.png",
    alt: "Graduation portrait of Jhaycee Anthony Acain in academic regalia",
  },
} as const;

export const home = {
  numbered: [
    { n: "01", text: "Hello, I'm Jhaycee." },
    { n: "02", text: "I design firmware and instruments" },
    { n: "03", text: "for digital hardware systems." },
  ],
  positioning:
    "I work on embedded firmware, hardware interfaces, workflow automation, and real-time visualization for research instruments. I am an Automation Engineer and Full-Stack Developer, and a Master of Science in Computer Engineering Candidate - Major in Digital Hardware Systems at the University of San Carlos.",
  highlights: [
    "Cum Laude",
    "University Scholar",
    "Software Automation Engineer",
    "Full-Stack Developer",
    "Firmware Developer",
    "3D Modelling/Calibrating/Printing",
    "PCB Engineer"
  ],
} as const;

export type CaseStudyRole = {
  title: string;
  dates: string;
};

export type CaseStudyDemo = {
  label: string;
  href: string;
  preview?: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  summary: string;
  roles: CaseStudyRole[];
  demos?: CaseStudyDemo[];
  bullets: string[];
  tech: string[];
  recognition?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "lab-in-a-box",
    title: "Lab in A Box (LAB) / LABSoft",
    summary:
      "Portable electronics trainer with high-speed ADC firmware and a browser oscilloscope.",
    roles: [
      {
        title: "Master of Science Thesis Researcher",
        dates: "Aug 2024 - present",
      },
      {
        title: "Assistant Research Adviser (LAB v3)",
        dates: "Jan 2025 - Dec 2025",
      },
    ],
    demos: [
      {
        label: "Oscilloscope Demo",
        href: "/demo/Oscilloscope.html",
        preview: "/demo/Osciolloscope_Demo.gif",
      },
      {
        label: "Function Generator Demo",
        href: "/demo/Function%20Generator.html",
        preview: "/demo/Function_Generator_Demo.gif",
      },
    ],
    bullets: [
      "Wrote low-level C firmware with DMA-driven ADC acquisition for a portable electronics laboratory.",
      "Built a browser oscilloscope in Go, WebGL, and WebSockets for real-time visualization.",
      "Implemented an Analog Circuit Checker in C++/FLTK using cross-correlation and mean squared error.",
      "Coordinated an SPI multi-MCU stack (RP2040 Pico and Raspberry Pi Zero W); UI navigation around 69.67 ms, compared against Analog Discovery 2.",
    ],
    tech: [
      "C",
      "DMA",
      "ADC",
      "Go",
      "WebGL",
      "WebSockets",
      "C++",
      "FLTK",
      "SPI",
      "RP2040",
      "Raspberry Pi Zero W",
    ],
    recognition:
      "1st Runner-Up, 7th Lear Innovation Olympics 2023; NEECECON 2025; RACCETCON 2026; USC URC 2026; JSME RoboMech 2025.",
  },
  {
    id: "machine-status-perceptron",
    title: "Machine-status Perceptron",
    summary:
      "Python perceptrons for Emerson DeltaV switchover and performance status, trained on 625 load-index cases.",
    roles: [
      {
        title: "Research Assistant, Emerson Electric Co.",
        dates: "Oct 2024 - Jun 2025",
      },
    ],
    bullets: [
      "Built a Perceptron ANN in Python to assess machine status and trigger actions based on activation thresholds.",
      "Implemented a NumPy perceptron (unit-step, labels 0/1) for two DeltaV checks: redundancy switchover and performance issues.",
      "Performance training enumerates all 625 combinations of four 1–5 indices (CPU, comms, system, FR memory) and flags an issue when mapped load is under 75%.",
      "Redundancy uses PAvail, PExist, and RedEnb (40/40/20 weights) over eight binary rows to decide whether switchover is allowed.",
    ],
    tech: ["Python", "NumPy", "Perceptron ANN"],
  },
  {
    id: "printworks-3d",
    title: "PrintWorks 3D",
    summary:
      "3D printing and design business for custom commissions, prototypes, and retail products.",
    roles: [{ title: "Founder & Owner", dates: "Nov 2024 - present" }],
    bullets: [
      "Run the business end to end: quoting, client communication, production, and delivery.",
      "Design parametric models in SolidWorks and OpenSCAD and export print-ready STL files for functional parts, enclosures, and prototypes.",
      "Engineered custom commissions such as an optical retinoscopy training schematic eye and a snap-fit accessory ring for a game controller, using dimensional references and tolerance testing.",
      "Produce prototypes, electronics enclosures, and cosplay props on Bambu Lab A1, X1C, P2S, and H2D printers; publish original designs on MakerWorld.",
    ],
    tech: ["SolidWorks", "OpenSCAD", "Bambu Studio", "3D printing"],
  },
  {
    id: "invoice-sales-automation",
    title: "Invoice and sales automation",
    summary:
      "Automated invoice creation and real-time sales data updates.",
    roles: [
      {
        title: "Software Automation Engineer Intern, Techflow.ai",
        dates: "Jan 2024 - May 2024",
      },
    ],
    bullets: [
      "Developed an automated invoice creation system with Make (Integromat), reducing manual data entry.",
      "Automated real-time sales data updates and processing to improve reporting accuracy.",
      "Improved data validation and processing with regular expressions (RegEx).",
    ],
    tech: ["Make", "RegEx", "Automation"],
  },
  {
    id: "automated-laundry",
    title: "Automated laundry service",
    summary:
      "Weight-based laundry automation with cycle-complete notifications.",
    roles: [{ title: "Freelance Software Developer", dates: "2022" }],
    bullets: [
      "C++ hardware with a Node.js backend, JavaScript frontend, and MySQL.",
      "Weight-based costing and cycle notifications.",
    ],
    tech: ["C++", "Node.js", "JavaScript", "MySQL"],
  },
  {
    id: "water-refilling-pos",
    title: "Water-refilling POS",
    summary:
      "Custom point of sale for sales tracking, inventory, and customer management.",
    roles: [{ title: "Freelance Software Developer", dates: "2022" }],
    bullets: [
      "Point-of-sale system in Java with MongoDB.",
      "Sales, inventory, and customer management.",
    ],
    tech: ["Java", "MongoDB"],
  },
];

export type ExperienceItem = {
  dates: string;
  title: string;
  org?: string;
  detail?: string;
};

export const experience: ExperienceItem[] = [
  {
    dates: "Aug 2024 - present",
    title: "Master of Science Thesis Researcher",
    org: "University of San Carlos",
    detail:
      "Firmware, ADC acquisition, and a browser-based oscilloscope for Lab in a Box / LABSoft; proposal approved and findings presented at academic conferences.",
  },
  {
    dates: "Nov 2024 - present",
    title: "Founder & Owner",
    org: "PrintWorks 3D",
    detail:
      "3D printing and design business: custom commissions, prototypes, enclosures, and retail products.",
  },
  {
    dates: "2025 - 2026",
    title: "Member",
    org: "Japan Society of Mechanical Engineers (JSME)",
    detail: "Robotics and Mechatronics (RoboMech) 2025, Yamagata, Japan.",
  },
  {
    dates: "Jan 2025 - Dec 2025",
    title: "Assistant Research Adviser",
    org: "University of San Carlos",
    detail:
      "Co-advised undergraduate hardware/software co-design on Lab in a Box (LAB v3).",
  },
  {
    dates: "Oct 2024 - Jun 2025",
    title: "Research Assistant",
    org: "Emerson Electric Co.",
    detail: "Python perceptron ANN for machine-status assessment.",
  },
  {
    dates: "Jan 2024 - May 2024",
    title: "Software Automation Engineer Intern",
    org: "Techflow.ai",
    detail: "Invoice and sales-data automation with Make and RegEx.",
  },
  {
    dates: "2022 - 2026",
    title: "Computer Engineering Laboratory Staff",
    org: "University of San Carlos (PCB and CRA laboratories)",
    detail: "PCB design/assembly and CRA; KiCad, SolidWorks, Bambu.",
  },
  {
    dates: "2022 - present",
    title: "Freelance Software Developer",
    org: "Independent",
    detail:
      "Laundry automation (C++, Node.js, JavaScript, MySQL) and a water-refilling POS (Java, MongoDB).",
  },
];

export const about = {
  bio: "I earned my Bachelor of Science in Computer Engineering at the University of San Carlos (2020-2024) with a GPA of 1.46, graduating Cum Laude. I am continuing at USC as a Master of Science in Computer Engineering Candidate - Major in Digital Hardware Systems (2024-present). Lab staff work, freelance builds, and my 3D printing business, PrintWorks 3D, led into research on portable electronics instrumentation.",
  education: [
    {
      degree:
        "Master of Science in Computer Engineering Candidate - Major in Digital Hardware Systems",
      school: "University of San Carlos, Talamban, Cebu, Philippines",
      dates: "2024 - present",
    },
    {
      degree: "Bachelor of Science in Computer Engineering",
      school: "University of San Carlos, Talamban, Cebu, Philippines",
      dates: "2020 - 2024",
      detail: "GPA 1.46 · Cum Laude",
    },
  ],
  scholarships: [
    {
      name: "Department of Science and Technology (DOST) - Engineering Research and Development for Technology (ERDT) Scholarship Program",
      dates: "2024 - 2026",
    },
    {
      name: "Yap Yok, Jr. and Betty Yap School of Engineering Charity Foundation",
      dates: "2022 - 2024",
    },
    {
      name: "Liloan Scholarship Program",
      dates: "2018 - 2024",
    },
  ],
  presentations: [
    {
      dates: "Apr 23-24, 2026",
      role: "Poster Presenter",
      event: "10th University of San Carlos (USC) University Research Conference (URC 2026)",
      title: "Performance Assessment and Proposed Reimplementation of Lab in A Box Software",
    },
    {
      dates: "Mar 12-13, 2026",
      role: "Oral Presenter",
      event:
        "Robotics and Automation Conference / Computer Engineering and Technology Conference (RACCETCON) 2026",
      title: "Lab in A Box: Performance Assessment and Reimplementation of LABSoft",
    },
    {
      dates: "Aug 21-22, 2025",
      role: "Poster Presenter",
      event: "National Electrical, Electronics, and Computer Engineering Conference (NEECECON) 2025",
      title:
        "Lab in A Box v3: Development of Analog Circuit Checker, Software Navigation Module and Reimplementation of LABSoft",
    },
    {
      dates: "Jun 4-7, 2025",
      role: "Attendee",
      event: "Robotics and Mechatronics (RoboMech) 2025 Conference, Yamagata, Japan",
    },
    {
      dates: "Aug 15-31, 2023",
      role: "Research Booth Exhibitor",
      event:
        "Technology Advocacy (Techvocacy) Expo 2023, Ramon Aboitiz Foundation Inc. (RAFI), SM City Cebu",
    },
  ],
  skills: [
    {
      group: "Programming Languages",
      items: ["C", "C++", "Go", "Python", "Java", "JavaScript"],
    },
    {
      group: "GUI and Tools",
      items: ["FLTK (desktop)", "WebGL", "Git", "Analog Discovery 2"],
    },
    {
      group: "Automation",
      items: [
        "Workflow automation",
        "n8n",
        "Make",
        "Zapier",
        "REST APIs",
        "Webhooks",
        "RegEx",
        "Invoice and sales-data automation",
      ],
    },
    {
      group: "Design and Fabrication",
      items: ["KiCad", "SolidWorks", "OpenSCAD", "Bambu Studio", "3D printing"],
    },
    {
      group: "Web and Backend",
      items: ["Node.js", "WebSockets", "WebAssembly", "MySQL", "MongoDB"],
    },
    {
      group: "Machine Learning",
      items: [
        "Python neural networks",
        "Data preprocessing",
        "Annotating",
        "Analysis and presentation",
      ],
    },
    {
      group: "Embedded and Hardware",
      items: [
        "Embedded C firmware",
        "DMA",
        "ADC",
        "SPI",
        "Raspberry Pi Pico (RP2040)",
        "Raspberry Pi Zero W",
        "Sensor integration",
        "Signal processing (cross-correlation, MSE)",
      ],
    },
    {
      group: "Soft Skills",
      items: [
        "Technical presentation",
        "Research mentoring",
        "Client communication",
        "Documentation",
      ],
    },
  ],
} as const;
