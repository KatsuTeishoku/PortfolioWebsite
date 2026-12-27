export const sectionIds = ["home", "work", "about"] as const;
export type SectionId = (typeof sectionIds)[number];

export const nav = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About Me" },
] as const satisfies ReadonlyArray<{ id: SectionId; label: string }>;

export const site = {
  name: "Jhaycee Anthony P. Acain",
  role: "AI Automation Engineer & Full-Stack Developer",
  title:
    "Master of Science in Computer Engineering Candidate - Major in Digital Hardware Systems",
  email: "jhayceeworkfiles@gmail.com",
  lastUpdated: "December 27, 2026",
  location: "Liloan, Cebu, Philippines",
  institution: "University of San Carlos",
  url: "https://portfolio-website-zeta-six-27.vercel.app",
  github: {
    href: "https://github.com/KatsuTeishoku",
  },
  resume: {
    href: "/Acain_Resume.pdf",
    fileName: "Acain_Resume.pdf",
  },
  portrait: {
    /** 4:5 upper-body crop, used in the About section. */
    src: "/profile.jpg",
    /** Square face crop, used in the round sidebar and header avatars. */
    headshot: "/profile-headshot.jpg",
    alt: "Jhaycee Anthony P. Acain smiling on a city street in Japan",
  },
} as const;

export type Metric = {
  value: string;
  label: string;
  detail?: string;
};

export const home = {
  availability: "Open to engineering roles · Cebu or remote",
  greeting: "Hello, I'm Jhaycee.",
  headline: "I take firmware, instruments, and AI automations from prototype to product.",
  positioning:
    "Embedded C and DMA on the Raspberry Pi, WebSocket and WebGL pipelines in the browser, and workflow automation with n8n, Make, and Zapier. My master's research rebuilt a lab instrument's software and cut its CPU load from 98.6% to about 25% of one core.",
  metrics: [
    {
      value: "4×",
      label: "Lower CPU load",
      detail: "98.6% → 24.6% of one Pi core",
    },
    {
      value: "26×",
      label: "More frames per second",
      detail: "3.7 → 96.7 FPS at 200 kHz",
    },
    {
      value: "±0.06%",
      label: "Sampling-rate accuracy",
      detail: "Checked against an Analog Discovery 2",
    },
    {
      value: "3",
      label: "Conference presentations",
      detail: "RACCETCON 2026, USC URC 2026, NEECECON 2025",
    },
  ] satisfies Metric[],
  highlights: [
    "Cum Laude",
    "DOST-ERDT Scholar",
    "Embedded C & DMA",
    "Full-Stack Development",
    "Workflow Automation",
    "PCB Design",
    "3D Modelling & Printing",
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

export type CaseStudyLink = {
  label: string;
  href: string;
};

export type CaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** An interactive GLB 3D model, e.g. a KiCad PCB export. */
export type BoardModel = {
  src: string;
  alt: string;
  /** Still render of the board, shown in its column and beside the 3D view. */
  render: { src: string; alt: string; width: number; height: number };
};

/** Mermaid source rendered to SVG at build time and shown under the card's image. */
export type CaseStudyDiagram = {
  code: string;
  alt: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  eyebrow?: string;
  summary: string;
  roles: CaseStudyRole[];
  image?: CaseStudyImage;
  diagram?: CaseStudyDiagram;
  metrics?: Metric[];
  demos?: CaseStudyDemo[];
  links?: CaseStudyLink[];
  bullets: string[];
  tech: string[];
  recognition?: string;
};

export const featuredStudy: CaseStudy = {
  id: "lab-in-a-box",
  eyebrow: "Featured · Master's thesis",
  title: "Lab in A Box (LAB) / LABSoft v2",
  summary:
    "LAB is a low-cost, Raspberry Pi-based electronics trainer for remote and on-site labs. I re-architected its oscilloscope and function generator: a DMA capture server on the Pi streams raw samples over WebSockets, and the browser decodes, triggers, and draws them with WebGL.",
  roles: [
    {
      title: "Master of Science Thesis Researcher",
      dates: "Aug 2024 – present",
    },
    {
      title: "Assistant Research Adviser (LAB v3)",
      dates: "Jan 2025 – Dec 2025",
    },
  ],
  image: {
    src: "/projects/lab-in-a-box.png",
    alt: "3D render of the Lab in A Box trainer kit: a translucent case with breadboard, oscilloscope and function generator boards, connected to a laptop showing the LABSoft v2 browser oscilloscope with two waveforms",
    width: 1557,
    height: 1311,
  },
  metrics: [
    { value: "98.6% → 25%", label: "Pi CPU, one core" },
    { value: "3.7 → 97 FPS", label: "Frames shown at 200 kHz" },
    { value: "6× steadier", label: "Trigger placement at 40 kHz" },
    { value: "4.3× faster", label: "Function generator updates" },
  ],
  demos: [
    {
      label: "Oscilloscope demo",
      href: "/demo/Oscilloscope.html",
      preview: "/demo/Osciolloscope_Demo.gif?v=2",
    },
    {
      label: "Function generator demo",
      href: "/demo/Function%20Generator.html",
      preview: "/demo/Function_Generator_Demo.gif",
    },
  ],
  links: [
    {
      label: "Source: ADC module",
      href: "https://github.com/KatsuTeishoku/LABSoft-v2-ADC-Module-Only",
    },
  ],
  bullets: [
    "Profiled the original C++/FLTK LABSoft on a Raspberry Pi Zero 2 W: one core pinned at 98.4–98.7% and only 3.4–3.9 FPS, traced to per-sample object copies on every display tick.",
    "Wrote a C capture server on three DMA channels (PWM pacing, SPI TX, SPI RX) with a three-block receive ring and hardware timestamps, streaming raw samples over WebSockets on a USB link.",
    "Built the browser client in Go/WebAssembly, JavaScript, and WebGL, with sub-sample trigger interpolation and hysteresis that never fired on the wrong edge.",
    "Derived a sampling-rate model, f_max = 1 / (32·T_bit + 0.985 µs), that predicted every pass and fail across 107 SPI-clock runs, up to 500 kHz paced with the browser connected.",
    "Validated against an Analog Discovery 2: sampling rate within ±0.06%, oscilloscope gain within ±0.5 dB from 1 Hz to 100 kHz (Pearson r ≥ 0.9997 up to 10 kHz), and generator output within +0.26 dB up to 100 kHz.",
    "Found and fixed four decode and timing faults, including a 2× voltage error from a one-bit SPI shift and a 1.6× SPI clock error, and added a one-core mode for single-core Pi boards.",
    "As Assistant Research Adviser, co-advised the undergraduate team behind LAB v3, which builds on my earlier version.",
    "Their analog circuit checker in LABSoft compares student circuits with the instructor's using cross-correlation and MSE, scoring correct circuits 96–100% and faulty ones as low as 5.81%.",
    "A Raspberry Pi Pico linked to the Pi Zero W over SPI runs a macro-key and rotary-encoder navigation module (about 70 ms) and a logic analyzer checked against an Analog Discovery 2.",
  ],
  tech: [
    "C",
    "DMA",
    "SPI",
    "WebSockets",
    "Go",
    "WebAssembly",
    "JavaScript",
    "WebGL",
    "C++",
    "FLTK",
    "Raspberry Pi Zero 2 W",
    "RP2040",
    "Analog Discovery 2",
  ],
  recognition:
    "1st Runner-Up, 7th Lear Innovation Olympics 2023 · Presented at RACCETCON 2026 (oral), USC URC 2026, and NEECECON 2025",
};

/** One Lab in A Box board. Its column shows `tagline` and the first metric; the rest is in its viewer. */
export type LabBoard = {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  model: BoardModel;
  metrics: Metric[];
  bullets: string[];
  tech: string[];
};

export type LabHardware = {
  eyebrow: string;
  title: string;
  summary: string;
  roles: CaseStudyRole[];
  boards: LabBoard[];
};

/** Shown inside the featured Lab in A Box card, in this order. */
export const labHardware: LabHardware = {
  eyebrow: "Hardware · Undergraduate thesis, 2023",
  title: "The boards inside",
  summary:
    "Reworked and tested by my thesis team. The oscilloscope board now runs LABSoft v2.",
  roles: [{ title: "Undergraduate Thesis Researcher (Acain et al.)", dates: "2023" }],
  boards: [
    {
      id: "lab-oscilloscope-board",
      title: "Oscilloscope",
      tagline: "Captures signals on two analog channels and plots them live in LABSoft.",
      summary:
        "The two-channel oscilloscope board of Lab in A Box, a Raspberry Pi electronics trainer, which our thesis team redesigned, tested, and fabricated.",
      model: {
        src: "/models/lab-osc-board.glb",
        render: {
          src: "/models/lab-osc-board-top.webp",
          alt: "Top-down KiCad render of the Lab in A Box oscilloscope board, showing its op-amps, ADCs, trimmers, input terminals, and Raspberry Pi headers",
          width: 900,
          height: 1342,
        },
        alt: "Interactive 3D model of the Lab in A Box oscilloscope board, exported from KiCad, with its op-amps, trimmers, terminal blocks, and Raspberry Pi headers",
      },
      metrics: [
        { value: "100 kHz", label: "Bandwidth at +6 dB gain" },
        { value: "2 channels", label: "Analog inputs" },
        { value: "200 kS/s", label: "Sampling rate" },
        { value: "4 ranges", label: "Input scaling, ×2 to ×0.125" },
      ],
      bullets: [
        "Tested the first version on breadboard prototypes and found it reached only about 10 kHz of its planned 150 kHz bandwidth.",
        "Added 15 pF and 5 pF lead-lag compensation capacitors that brought the bandwidth up to 100 kHz at +6 dB gain.",
        "Fixed a downward signal drift by giving floating divider resistors a path to ground, which also let the input accept signals above 20 Vpp.",
        "Stopped the ADC from overheating and burning out by adding a 22 Ω resistor that stabilises its input.",
        "Kept a multiplexer that switches each channel between four input ranges, from ×2 down to ×0.125.",
        "Laid out, fabricated, and assembled the PCB, then confirmed its frequency response and phase delay from 1 Hz to 100 kHz in MATLAB.",
        "The board was later revised with dual ADS7883 ADCs and trimmer capacitors, and it now runs LABSoft v2 from my master's thesis.",
      ],
      tech: ["KiCad", "PCB design", "Analog circuits", "Op-amps", "Raspberry Pi Zero", "MATLAB"],
    },
    {
      id: "lab-function-generator-board",
      title: "Function Generator",
      tagline: "Generates sine, square, triangle, and DC signals for the oscilloscope to measure.",
      summary:
        "The function generator board of Lab in A Box, built around an AD9833 waveform chip, which our thesis team redesigned, tested, and fabricated.",
      model: {
        src: "/models/lab-fg-board.glb",
        render: {
          src: "/models/lab-fg-board-top.webp",
          alt: "Top-down KiCad render of the Lab in A Box function generator board, showing its op-amp, offset and amplitude potentiometer sockets, output terminal, and Raspberry Pi headers",
          width: 900,
          height: 981,
        },
        alt: "Interactive 3D model of the Lab in A Box function generator board, exported from KiCad, with its op-amp, potentiometer sockets, and Raspberry Pi headers",
      },
      metrics: [
        { value: "0.1 Hz – 1 MHz", label: "Frequency range" },
        { value: "4 signals", label: "Sine, square, triangle, and DC" },
        { value: "10 Vpp", label: "Maximum output swing" },
        { value: "±5 V", label: "Output range with offset" },
      ],
      bullets: [
        "Replaced the first version's two digital potentiometers, which could not hold a stable offset calibration, with 10 kΩ analog potentiometers for offset and amplitude.",
        "Added an offset compensator so the AD9833's output, which normally sits above zero, can swing below ground.",
        "Built the gain stage as an LF412 inverting amplifier with a potentiometer for coarse amplitude control.",
        "Followed it with a fixed-gain inverting stage and a third potentiometer that sets the final output offset.",
        "Raised the AD9833's fixed 0.65 Vpp output to as much as 10 Vpp, between −5 V and +5 V.",
        "Laid out, fabricated, and assembled the PCB, then measured its frequency response across the module's range.",
        "Connected the board to LABSoft so students can pick a waveform and set its frequency from 0.1 Hz to 1 MHz.",
      ],
      tech: ["KiCad", "PCB design", "Analog circuits", "Op-amps", "AD9833", "Raspberry Pi Zero"],
    },
    {
      id: "lab-digital-circuit-checker-board",
      title: "Automated Digital Circuit Checker",
      tagline: "Runs a student's logic circuit and grades its outputs.",
      summary:
        "The digital circuit checker board of Lab in A Box, which drives a student's logic circuit through every input and grades its outputs against the instructor's truth table.",
      model: {
        src: "/models/lab-dcc-board.glb",
        render: {
          src: "/models/lab-dcc-board-top.webp",
          alt: "Top-down KiCad render of the Lab in A Box automated digital circuit checker board, showing its 8-position DIP switch, tristate buffers, GPIO expander, terminal blocks, output LEDs, and Raspberry Pi headers",
          width: 900,
          height: 1453,
        },
        alt: "Interactive 3D model of the Lab in A Box automated digital circuit checker board, exported from KiCad, with its 8-position DIP switch, tristate buffers, GPIO expander, terminal blocks, and output LEDs",
      },
      metrics: [
        { value: "8 inputs", label: "Set by DIP switch or by LABSoft" },
        { value: "8 LEDs", label: "Show the circuit's outputs" },
        { value: "2 modes", label: "Manual and automated input" },
        { value: "MCP23S17", label: "GPIO expander over SPI" },
      ],
      bullets: [
        "Picked up the checker board from the first version of Lab in A Box, where it had been designed and fabricated but never implemented or tested.",
        "Uses an MCP23S17 GPIO expander to drive the student's circuit and read back its outputs.",
        "Places two 74LS244 tristate buffers between the board and the student's circuit so it stays isolated while LABSoft runs a check.",
        "Fixed the board's ground so it comes from the copper fill instead of the mounting pads.",
        "Corrected the mismatched GPIO pin assignments and the mixed-up input and output ports between the board and LABSoft.",
        "Added the missing pull-down resistors on the LED outputs.",
        "Tested it on a 74LS08 AND gate and an XOR-style circuit, using both the DIP switch and automated input from LABSoft, and the scores came out accurate.",
        "Lets instructors enter the correct truth table in LABSoft while students load their circuit, run the check, and see their score.",
      ],
      tech: ["KiCad", "PCB design", "Digital logic", "74LS244", "MCP23S17", "Raspberry Pi Zero"],
    },
    {
      id: "lab-power-supply-board",
      title: "Power Supply",
      tagline: "Powers all the Lab in A Box hardware and supplies students' electronics lab work.",
      summary:
        "The power supply board of Lab in A Box, which turns a 5 V power bank into the clean, regulated rails that every other module runs on.",
      model: {
        src: "/models/lab-power-supply-board.glb",
        render: {
          src: "/models/lab-power-supply-board-top.webp",
          alt: "Top-down KiCad render of the Lab in A Box power supply board, showing its DC-DC converter header, four voltage regulators, filter capacitors, power switch, and output terminal block",
          width: 900,
          height: 1713,
        },
        alt: "Interactive 3D model of the Lab in A Box power supply board, exported from KiCad, with its DC-DC converter header, four voltage regulators, filter capacitors, power switch, and output terminals",
      },
      metrics: [
        { value: "4 rails", label: "+3.3 V, +5 V, +12 V, and −12 V" },
        { value: "5 V in", label: "Runs from a power bank" },
        { value: "±15 V", label: "From the DC-DC converter" },
        { value: "No mains", label: "Removes 60 Hz noise" },
      ],
      bullets: [
        "Replaced the first version's mains-powered transformer design, which picked up 60 Hz noise from the wall outlet.",
        "Added the +3.3 V rail the first version was missing, which the multiplexer and ADC chips need.",
        "Powers the whole kit from a 5 V power bank through a DC-DC converter that steps it up to ±15 V.",
        "Regulates that down to +12 V, −12 V, +5 V, and +3.3 V with 7812, 7912, 7805, and LD1117 regulators.",
        "Uses Schottky diodes, regulators, and capacitors to keep each rail within its limits and protect the rest of the system.",
        "Laid out, fabricated, and assembled the PCB, adding a power switch and terminal blocks for the other modules.",
        "Produced much cleaner signals in LABSoft than the old design, which we confirmed by logging each rail's voltage over time.",
      ],
      tech: ["KiCad", "PCB design", "Power electronics", "DC-DC conversion", "Linear regulators"],
    },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    id: "n8n-self-hosted",
    eyebrow: "Project 1 of 14",
    title: "Self-hosted n8n Stack",
    summary:
      "The free, self-hosted n8n server the rest of my automation series runs on: n8n with PostgreSQL behind a Caddy reverse proxy, plus a backup container that dumps and archives everything on a schedule.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart TD
  subgraph serve ["Request path"]
    direction LR
    U(["Browser or webhook"]) -->|"HTTPS :8443"| C["Caddy 2<br/>TLS + headers"]
    C -->|proxy_net| N["n8n :5678"]
    N -->|"db_net, internal"| P[("PostgreSQL 16")]
  end
  subgraph keep ["Backups"]
    direction LR
    B["Backup sidecar<br/>daily 02:30"] -->|"pg_dump + data archive"| K["./backups<br/>SHA-256 sums, newest 7 kept"]
  end
  serve -.-> keep
`,
      alt: "Diagram: a browser or webhook caller reaches Caddy over HTTPS on port 8443; Caddy proxies to n8n on port 5678, which stores data in PostgreSQL 16 on an internal-only network. A backup sidecar dumps PostgreSQL and archives n8n data daily at 02:30 into ./backups, with SHA-256 sums and the newest 7 sets kept.",
    },
    image: {
      src: "/projects/n8n-self-hosted-demo.gif",
      alt: "Replay of the self-hosted n8n stack's recorded test run: the architecture of Caddy, n8n, PostgreSQL 16, and a backup sidecar on two Docker networks; verify.sh ending in 44 passed, 0 failed; idle memory and HTTPS latency; a backup and a restore test with 200 of 200 tables restored; a tampered backup failing its checksum; and a deleted record coming back after a full restore",
      width: 880,
      height: 495,
    },
    metrics: [
      { value: "44/44", label: "Verification checks passed" },
      { value: "4", label: "Containers on 2 networks" },
      { value: "2", label: "Host ports, both on Caddy" },
      { value: "$0", label: "Monthly software cost" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-self-hosted" },
    ],
    bullets: [
      "Runs n8n, PostgreSQL 16, Caddy 2, and a backup sidecar with Docker Compose; only Caddy is published, and the database sits on an internal-only network.",
      "Caddy serves HTTPS with security headers and redirects HTTP, and switches to automatic Let's Encrypt certificates once a real domain is set.",
      "Backs up the database and n8n's data daily at 02:30 Manila time, keeps the seven newest sets, and checks each one with SHA-256 sums.",
      "Includes a non-destructive restore test that loads the latest dump into a temporary database and compares it, plus a guarded full restore.",
      "A 44-check verification script covers health, network isolation, TLS, headers, the database, backups, and the restore test.",
      "Generates random secrets into a git-ignored .env file and ships one-click start and stop scripts for Windows with Docker Desktop.",
    ],
    tech: ["n8n", "Docker", "PostgreSQL", "Caddy", "Bash"],
  },
  {
    id: "n8n-ai-agent-mcp",
    eyebrow: "Project 2 of 14",
    title: "AI Agent with Tools over MCP",
    summary:
      "A free, self-hosted AI agent that answers questions by calling tools through a hardened Model Context Protocol (MCP) server: read-only PostgreSQL queries, allow-listed public APIs, and a task list, all on a local Ollama model and wired into n8n.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  U(["Web chat or n8n webhook"]) --> A["agent-app :8090<br/>tool loop + intent guard"]
  A -->|"chat + tool calls"| O["Ollama<br/>qwen2.5:3b"]
  A -->|"MCP JSON-RPC, bearer key"| M["MCP server :8091<br/>5 tools + guardrails"]
  M -->|"least-privilege SQL"| P[("PostgreSQL 16")]
  M -->|"allow-listed HTTPS GET"| X["Public APIs"]
`,
      alt: "Diagram: a web chat or n8n webhook calls agent-app on port 8090, which runs the tool loop and intent guard. agent-app gets chat and tool calls from Ollama running qwen2.5:3b, and calls the MCP server on port 8091 over JSON-RPC with a bearer key. The MCP server exposes 5 guarded tools that use least-privilege SQL on PostgreSQL 16 and allow-listed HTTPS GETs to public APIs.",
    },
    image: {
      src: "/projects/n8n-ai-agent-mcp-demo.gif",
      alt: "Demo of the AI agent's web chat: the question \u201cShow me the blocked tasks for the IoT Energy Monitor project\u201d is sent, the local model thinks, and the agent answers with the one blocked task it found through the list_tasks tool",
      width: 960,
      height: 540,
    },
    metrics: [
      { value: "90.7%", label: "Benchmark runs passed" },
      { value: "97.6%", label: "Right tool chosen" },
      { value: "30/30", label: "SQL and SSRF attacks blocked" },
      { value: "4.1 ms", label: "Database tool round trip" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-ai-agent-mcp" },
    ],
    bullets: [
      "Built a FastAPI agent with a web chat UI that runs a tool loop on a CPU-only local model (qwen2.5:3b on Ollama), with an optional free Gemini tier.",
      "Wrote an MCP server with five tools: read-only SQL, HTTPS calls to public APIs, and creating, listing, and updating tasks.",
      "Locked each tool down: single-statement read-only SQL with a 3 s timeout under least-privilege database roles, and an API host allow-list that blocks private and loopback addresses.",
      "Rejected all 30 attack probes (16 SQL injection, 14 SSRF), and the agent itself can reach the database only through MCP.",
      "Passed 90.7% of 54 benchmark runs with 97.6% tool-selection accuracy; direct database tool calls take about 4 ms, and the model is 97% of the answer time.",
      "A 9-node n8n workflow routes each answer by the tools it used and passed 5 of 5 live webhook runs; a 55-check verification script passes in Bash and PowerShell.",
    ],
    tech: ["n8n", "Python", "FastAPI", "MCP", "Ollama", "PostgreSQL", "Docker"],
  },
  {
    id: "n8n-rag-chatbot",
    eyebrow: "Project 3 of 14",
    title: "RAG Knowledge-Base Chatbot",
    summary:
      "A free, self-hosted chatbot that answers from your own documents. Every answer cites its sources as clickable badges, and questions the documents can't answer are refused instead of made up.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  D(["Docs via /rag-ingest<br/>deduped, chunked"]) --> Q[("Qdrant<br/>embeddings + BM25")]
  U(["Question via /rag-chat"]) --> Q
  Q --> G{"Score ≥ 0.55?"}
  G -->|yes| L["qwen2.5:3b answers<br/>from numbered context"]
  L --> A(["Answer with<br/>checked citations"])
  G -->|no| R(["Refusal,<br/>LLM not called"])
`,
      alt: "Diagram: documents sent to the rag-ingest webhook are deduplicated, chunked, and embedded into Qdrant. A question sent to the rag-chat webhook is embedded with nomic-embed-text and searched in Qdrant with a BM25 hybrid. If the best score is at least 0.55, qwen2.5:3b answers from numbered context and a citation check returns the answer with clickable citations; otherwise the bot refuses without calling the model.",
    },
    image: {
      src: "/projects/n8n-rag-chatbot-demo.gif",
      alt: "Demo of the RAG chatbot: uploading a document, asking a question, getting an answer with clickable numbered citations, and a question outside the documents being refused",
      width: 880,
      height: 495,
    },
    metrics: [
      { value: "100%", label: "Fact and citation accuracy" },
      { value: "100%", label: "Out-of-scope questions refused" },
      { value: "3.7 ms", label: "Vector search, mean" },
      { value: "2.3 s", label: "Answer on CPU, mean" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-rag-chatbot" },
    ],
    bullets: [
      "Ingests Markdown, text, and PDF files with heading-aware chunking, and skips or updates re-uploads by their SHA-256 hash.",
      "Stores embeddings (nomic-embed-text on Ollama) in Qdrant and retrieves by meaning or by a 70/30 hybrid with BM25 keyword scores.",
      "Hybrid retrieval raised exact-identifier Hit@1 from 0.625 to 0.875.",
      "Answers with qwen2.5:3b, then checks every citation in code; below the similarity threshold it refuses without calling the model at all.",
      "Scored 100% on fact accuracy, citation validity, and out-of-scope refusal across 15 test questions, with a 3.7 ms vector search and a 2.3 s mean answer on CPU.",
      "Two n8n workflows handle chat and ingestion over webhooks; the app is a read-only, non-root container with an upload allow-list and size limits.",
    ],
    tech: ["n8n", "Python", "FastAPI", "Qdrant", "Ollama", "Docker"],
  },
  {
    id: "n8n-nodes-doc-grounding",
    eyebrow: "Project 4 of 14",
    title: "Doc Grounding Custom n8n Node",
    summary:
      "A custom n8n node I wrote in TypeScript that chunks documents, ranks passages with BM25, builds a citation-required prompt, and checks that every [n] marker in an answer points at a real passage. No database or API key needed.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  W(["Webhook"]) --> C["Chunk"]
  C --> R["Retrieve<br/>BM25"]
  R --> G["Ground"]
  G --> K["Check<br/>Citations"]
  K --> O(["Respond"])
`,
      alt: "Diagram: a webhook passes text and a question through the four operations of the custom Doc Grounding node: Chunk, section-aware; Retrieve, BM25 ranking; Ground, a numbered prompt; and Check Citations, which drops invalid markers. The workflow then responds with the answer and a grounded flag.",
    },
    image: {
      src: "/projects/n8n-doc-grounding-demo.gif",
      alt: "Slides from the Doc Grounding node demo: the six-node webhook workflow from Chunk to Check Citations, a live grounded answer in 204.9 ms citing the Paid Time Off section, the ranker's 8 of 8 keyword hits and 1 of 2 paraphrase hits, and the 31 unit tests and Windows scripts that ship with the repo",
      width: 800,
      height: 450,
    },
    metrics: [
      { value: "31/31", label: "Unit tests passed" },
      { value: "8/8", label: "Keyword questions ranked first" },
      { value: "0.1 ms", label: "Chunk or retrieve, mean" },
      { value: "205 ms", label: "Live grounded webhook answer" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-nodes-doc-grounding" },
    ],
    bullets: [
      "One node with four operations: Chunk, Retrieve, Ground, and Check Citations, each with its own inputs and outputs on the n8n canvas.",
      "Chunks by heading and copies overlap only within the same section, so a short section never absorbs its neighbour's text.",
      "Check Citations strips markers that point past the retrieved passages and treats the exact refusal sentence as a refusal, not a grounded answer.",
      "Passed 31 unit tests and found the right passage first on 8 of 8 keyword questions, with chunking and retrieval each taking about 0.1 ms.",
      "Documented the honest miss: a question that said \u201cvacation\u201d failed against a policy that says \u201cPTO\u201d, which is why embeddings still matter for meaning.",
      "Installs into the self-hosted n8n from Project 1 with PowerShell scripts, can be used as an AI Agent tool, and passed a 15-check live verification.",
    ],
    tech: ["n8n", "TypeScript", "Node.js", "BM25", "PowerShell"],
  },
  {
    id: "n8n-lead-qualifier",
    eyebrow: "Project 5 of 14",
    title: "AI Lead Qualifier and CRM Router",
    summary:
      "An n8n workflow that takes a new lead from a form, scores it with a published rubric and a local model, and routes it: hot and warm leads go to HubSpot and Slack, cold leads are filed quietly.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  F(["Form or webhook"]) --> Q["lead-app /api/qualify<br/>rubric, then Ollama"]
  Q --> T{"Tier"}
  T -->|"hot 75+"| H["HubSpot opportunity<br/>+ Slack alert"]
  T -->|"warm 45–74"| M["HubSpot lead<br/>+ Slack note"]
  T -->|"cold ≤ 44"| C["HubSpot subscriber<br/>no Slack"]
  T -->|invalid| I["HTTP 422<br/>no CRM write"]
`,
      alt: "Diagram: a form or webhook sends a lead to lead-app, which scores it with a rubric and then Ollama. An n8n Switch routes by tier: hot leads, 75 and up, become HubSpot opportunities with a Slack alert; warm leads, 45 to 74, become HubSpot leads with a Slack note; cold leads, 44 and below, become subscribers with no Slack message; invalid input gets HTTP 422 and nothing is written to the CRM.",
    },
    image: {
      src: "/projects/n8n-lead-qualifier-demo.gif",
      alt: "Demo of the lead qualifier form: submitting leads that come back scored and routed as hot, warm, and cold, and a spam lead capped at 39",
      width: 880,
      height: 495,
    },
    metrics: [
      { value: "25/25", label: "Rubric tests passed" },
      { value: "113 ms", label: "Rubric routing, mean" },
      { value: "639 ms", label: "Hot lead through n8n" },
      { value: "\u00b115", label: "Points the model may move a score" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-lead-qualifier" },
    ],
    bullets: [
      "Scores each lead out of 100 on authority, budget, timeline, need, and company, then splits them into hot (75+), warm (45\u201374), and cold.",
      "Lets the local model (qwen2.5:3b) adjust a score only within 15 points of the rubric, so it can't turn a lead into a hot one on its own.",
      "Caps spam such as backlink and casino offers at 39 and keeps disposable email domains from ever reaching hot.",
      "Upserts contacts in HubSpot so a repeat submission updates the same contact, and posts hot and warm leads to Slack while cold leads stay silent.",
      "Locked the rubric to 18 labelled leads (25 of 25 HTTP tests pass); routing averages 113 ms, and a hot lead clears n8n in 639 ms.",
      "Runs at $0 on the Free HubSpot and Slack tiers, and stores the same payloads locally when no tokens are set, so it can be tested without accounts.",
    ],
    tech: ["n8n", "Python", "Ollama", "HubSpot", "Slack", "Docker"],
  },
  {
    id: "n8n-ops-monitor",
    eyebrow: "Project 6 of 14",
    title: "Error Handling and Monitoring",
    summary:
      "An n8n workflow that runs a job, retries only the failures worth retrying, logs every attempt to PostgreSQL, and pages Slack or Telegram once when a job finally dies. Warnings are stored and stay quiet.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  J(["POST /webhook/ops-job"]) --> A["ops-app runs the job<br/>up to 3 attempts, each logged"]
  E(["POST /webhook/ops-error"]) --> L["ops-app logs the error"]
  A --> S{"Outcome"}
  L --> S
  S -->|"succeeded or info/warning"| N["Sheet row, no alert"]
  S -->|"dead letter or error/critical"| D["Sheet row<br/>+ Slack/Telegram alert"]
  S -->|invalid| X["HTTP 422"]
`,
      alt: "Diagram: jobs posted to the ops-job webhook run in ops-app with up to 3 logged attempts, and errors posted to the ops-error webhook are logged once. An n8n Switch then routes the outcome: successes and info or warning errors add a sheet row with no alert; dead letters and error or critical events add a sheet row and send a Slack or Telegram alert; invalid requests get HTTP 422.",
    },
    image: {
      src: "/projects/n8n-ops-monitor-demo.gif",
      alt: "Demo of the error-handling form: a job that succeeds, a job that recovers after retries, a dead-letter job that sends an alert, and an error reported by an outside system",
      width: 880,
      height: 495,
    },
    metrics: [
      { value: "3 tries", label: "Then a dead letter and one alert" },
      { value: "31 ms", label: "Clean job, start to finish" },
      { value: "7/7", label: "Live n8n webhook runs passed" },
      { value: "0", label: "Duplicate rows or alerts on replay" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-ops-monitor" },
    ],
    bullets: [
      "Retries timeouts and rate limits up to three attempts with 100 ms and 250 ms backoff, and stops at once on validation errors and unknown error classes so nothing retries forever.",
      "Writes every attempt as a PostgreSQL row, so failures and retries are queryable instead of buried in container logs.",
      "Sends one alert per dead letter, not per retry, and appends each event to a Google Sheets outbox.",
      "Makes event IDs idempotent: replaying the same event returns the stored result without a second sheet row or alert.",
      "A second webhook takes errors from other systems, alerting on error and critical while only logging info and warnings.",
      "Passed 10 unit tests, 16 HTTP tests, 7 live n8n webhook runs, and a 10-point security scan; a clean job finishes in about 31 ms.",
    ],
    tech: ["n8n", "Python", "PostgreSQL", "Slack", "Telegram", "Docker"],
  },
  {
    id: "n8n-research-report",
    eyebrow: "Project 7 of 14",
    title: "Multi-agent Research Report",
    summary:
      "An n8n workflow where four AI agents answer a research question together: a planner, a researcher, a critic, and a writer, all on a local model, returning a cited JSON report built from Wikipedia sources.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart TD
  subgraph plan ["Plan and gather"]
    direction LR
    Q(["Question via<br/>webhook or form"]) --> P["Planner<br/>sub-questions + queries"]
    P --> G["Gather<br/>Wikipedia search"]
    G --> E{"2+ pages?"}
    E -->|no| B["One broader<br/>search"]
  end
  subgraph write ["Research, critique, write"]
    direction LR
    R["Researcher"] --> C{"Critic:<br/>revise?"}
    C -->|"yes, once"| R2["Researcher<br/>again"]
    R2 --> W["Writer"]
    C -->|no| W
    W --> J(["JSON report"])
  end
  plan --> write
`,
      alt: "Diagram: a question from a webhook or form goes to a Planner that writes sub-questions and search queries, then Gather searches Wikipedia. If fewer than 2 pages come back, one broader search runs first. A Researcher drafts findings and a Critic either accepts them or sends them back for one revision; the Writer then returns a JSON report.",
    },
    image: {
      src: "/projects/n8n-research-report-demo.gif",
      alt: "Demo of the research form: the question \u201cWhat is PostgreSQL and what is it used for?\u201d is submitted and the multi-agent workflow returns a report with source, critic, and confidence status, a summary, findings, and limits",
      width: 880,
      height: 495,
    },
    metrics: [
      { value: "4 agents", label: "Planner, researcher, critic, writer" },
      { value: "1 revision", label: "Allowed when the critic objects" },
      { value: "2/2", label: "Live reports, valid JSON throughout" },
      { value: "$0", label: "No API key needed" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-research-report" },
    ],
    bullets: [
      "The planner writes sub-questions and search queries, Wikipedia supplies the pages, and the researcher extracts findings with their source URLs.",
      "If fewer than two pages come back, the workflow runs one broader search before research starts.",
      "The critic either accepts the findings or sends them back for one revision, and the writer returns a fixed JSON report with sections, findings, limitations, and a confidence level.",
      "Keeps a claim only when its source page was actually retrieved in that run, and rates confidence high only when the critic accepts and at least two findings are direct.",
      "Answered live questions in about 2 to 2.5 minutes on a CPU-only qwen2.5:3b, every agent returning valid JSON; 12 unit and 12 HTTP tests pass.",
      "Runs the same decisions step by step on the n8n canvas and in a one-call form, at $0 with no API key; Gemini's free tier is optional.",
    ],
    tech: ["n8n", "Python", "Ollama", "Wikipedia API", "Docker"],
  },
  {
    id: "n8n-invoice-extraction",
    eyebrow: "Project 8 of 14",
    title: "Invoice and Receipt Extraction",
    summary:
      "A local accounts-payable staging workflow: drop an invoice or receipt into a folder and n8n reads it with OCR and a local model, checks the numbers, and sorts it into an Excel workbook and an ERP import file for review.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  T(["Every 20 s or manual run"]) --> O["OCR and extract<br/>Tesseract + Ollama JSON, then checks"]
  O --> C{"Needs review?"}
  C -->|yes| E["Queue exception<br/>Exceptions sheet + CSV"]
  C -->|no| A["Export to ERP<br/>Accepted sheet + CSV"]
`,
      alt: "Diagram: every 20 seconds, or on a manual run, n8n asks the worker for the next inbox file. The worker reads it with Tesseract, extracts schema-constrained JSON with Ollama, and runs checks. An IF node sends documents that need review to the Exceptions sheet and CSV, and the rest to the Accepted sheet and ERP import CSV.",
    },
    image: {
      src: "/projects/n8n-invoice-extraction-demo.gif",
      alt: "Replay of a verified run on five test files: an invoice and a receipt accepted at PHP 112.00, then an invoice whose totals disagree, a duplicate, and an unreadable image, each sent to Exceptions",
      width: 896,
      height: 504,
    },
    metrics: [
      { value: "5/5", label: "Test files routed correctly" },
      { value: "2 + 3", label: "Accepted, sent to review" },
      { value: "20 s", label: "Inbox polling interval" },
      { value: "$0", label: "Fully offline, no cloud upload" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-invoice-extraction" },
    ],
    bullets: [
      "n8n polls the inbox every 20 seconds; Poppler turns PDFs into images, Tesseract reads the page, and qwen2.5:3b returns schema-constrained JSON.",
      "Checks that each field is backed by the OCR text, the date is valid, and the subtotal plus tax equals the total.",
      "Flags duplicates by file hash and by vendor and reference number, and sends anything that fails to an Exceptions sheet with the reason.",
      "Writes accepted entries to an Excel workbook and an ERP import CSV, and archives each original file.",
      "In testing, the invoice and receipt both came out at the right total, while the mismatched total, the duplicate, and the unreadable image were all sent to review.",
      "Runs fully offline at $0, with no cloud upload or paid API.",
    ],
    tech: ["n8n", "Python", "Tesseract", "Ollama", "SQLite", "Docker"],
  },
  {
    id: "n8n-log-analyzer",
    eyebrow: "Project 9 of 14",
    title: "Log Analyzer and Incident Summaries",
    summary:
      "Six n8n workflows that read logs from several systems, strip out personal data and secrets, group repeated errors into one incident, and send a short root-cause summary to GitHub Issues, Slack, and Telegram.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  W(["Log webhook"]) --> P["Parse, redact,<br/>fingerprint"]
  F(["Log files<br/>every 60 s"]) --> P
  P --> G[("PostgreSQL<br/>error groups")]
  G --> S["Write incident<br/>summary"]
  S --> O["Outbox<br/>failed sends retried every 15 s"]
  O --> C["GitHub Issues,<br/>Slack, Telegram"]
  G --> D["Grafana dashboard"]
`,
      alt: "Diagram: logs arrive through the log-ingest webhook or from log files scanned every 60 seconds. n8n parses each line, redacts personal data and secrets, and gives it a fingerprint, then PostgreSQL groups matching errors. New and escalated groups are summarized and placed in an outbox that delivers to GitHub Issues, Slack, and Telegram, with failed sends retried every 15 seconds. A Grafana dashboard reads from PostgreSQL.",
    },
    image: {
      src: "/projects/n8n-log-analyzer-demo.gif",
      alt: "Demo of the log analyzer: benchmark results with 240 of 240 lines captured, the six-workflow diagram, a local test inbox of incidents with root causes and suggested fixes, and the Grafana dashboard of log volume, error groups, and deliveries",
      width: 960,
      height: 540,
    },
    metrics: [
      { value: "150 → 6", label: "Raw errors grouped into incidents" },
      { value: "240/240", label: "Mixed-format log lines captured" },
      { value: "470/s", label: "Log lines ingested" },
      { value: "0", label: "Leaks across 45 redacted events" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-log-analyzer" },
    ],
    bullets: [
      "Reads Nginx, Caddy, JSON app, and syslog lines plus multi-line stack traces, and still stores a line it can't recognize.",
      "Removes emails, tokens, API keys, passwords, and card-like numbers before anything is saved or summarized.",
      "Ignores changing details such as IDs, timestamps, and IP addresses when matching errors, so repeats join the same group instead of raising a new alert.",
      "Marks a group as critical once it reaches five occurrences, and opens a new incident if the error returns after a 15-minute quiet window.",
      "Remembers where it stopped in each log file, so a second scan of the same files read 0 duplicate lines.",
      "Recovered from a simulated Slack and Telegram outage with no duplicate messages, because each channel is retried on its own.",
      "Tested with a local stand-in for GitHub, Slack, Telegram, and the summarizer; the Ollama, Gemini, and live-channel paths are built but not yet tested.",
    ],
    tech: ["n8n", "JavaScript", "PostgreSQL", "Grafana", "Docker", "PowerShell"],
  },
  {
    id: "n8n-cicd-notifier",
    eyebrow: "Project 10 of 14",
    title: "CI/CD Pipeline Notifier",
    summary:
      "Six n8n workflows that listen for GitHub Actions and GitLab CI builds, post each result to Slack, and keep one issue per broken pipeline: opened on the first failure, updated on repeats, and closed when the build passes again.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  H(["GitHub Actions<br/>webhook"]) --> V{"Signature or<br/>token valid?"}
  L(["GitLab CI<br/>webhook"]) --> V
  V -->|no| X["HTTP 401"]
  V -->|yes| D[("PostgreSQL<br/>replays ignored")]
  D --> O["Outbox<br/>failed sends retried every 15 s"]
  O --> S["Slack message"]
  O --> I["Issue: open, comment,<br/>or close on recovery"]
`,
      alt: "Diagram: GitHub Actions and GitLab CI webhooks are checked for a valid signature or token. Invalid requests get HTTP 401. Valid ones are saved in PostgreSQL, where replays are ignored, and queued in an outbox that retries failed sends every 15 seconds. The outbox sends a Slack message and opens, comments on, or closes the matching issue.",
    },
    image: {
      src: "/projects/n8n-cicd-notifier-demo.gif",
      alt: "Demo of the CI/CD notifier: 15 of 15 verification checks passing, a local test inbox with Slack build alerts beside failure issues that opened and closed on their own, and the Grafana dashboard of pipeline runs and pass rate",
      width: 960,
      height: 540,
    },
    metrics: [
      { value: "11 → 1", label: "Repeat failures kept in one issue" },
      { value: "120/120", label: "Build events captured under load" },
      { value: "138 ms", label: "Median webhook response" },
      { value: "0", label: "Duplicate sends after an outage" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-cicd-notifier" },
    ],
    bullets: [
      "Checks GitHub's HMAC-SHA256 signature and GitLab's secret token on every webhook, and answers tampered or unsigned requests with HTTP 401.",
      "Recognizes a webhook it has already handled, so five replays added no extra rows and no extra messages.",
      "Tracks failures by repository, branch, and workflow, so 11 failures in a row became one issue with comments that closed itself on the next passing build.",
      "Load testing first exposed duplicate Slack messages when several runs picked up the same queued item; I fixed it with row locking in PostgreSQL, and the rerun sent exactly 120 messages for 120 builds.",
      "Recovered from a simulated Slack and GitHub outage in about 14 seconds with nothing lost or sent twice.",
      "Sends a daily summary at 8:00 AM and shows pass rate, open issues, and delivery status on a 12-panel Grafana dashboard.",
      "Tested with signed sample events and a local stand-in for Slack and the issue trackers; the live-service mode is built but not yet tested.",
    ],
    tech: ["n8n", "JavaScript", "PostgreSQL", "Grafana", "GitHub Actions", "GitLab CI", "Docker"],
  },
  {
    id: "n8n-pr-review-summaries",
    eyebrow: "Project 11 of 14",
    title: "AI Pull Request Review Summaries",
    summary:
      "Six n8n workflows that read new GitHub pull requests and GitLab merge requests, remove secrets before any AI sees the code, flag risky changes, and post one review comment with a summary, risk level, and recommendation.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  H(["GitHub PR<br/>webhook"]) --> V{"Signature or<br/>token valid?"}
  L(["GitLab MR<br/>webhook"]) --> V
  V -->|no| X["HTTP 401"]
  V -->|yes| Q[("PostgreSQL<br/>repeats ignored")]
  Q --> R["Redact secrets,<br/>scan for risks"]
  R --> A["AI review<br/>JSON checked"]
  A --> O["Outbox<br/>retried every 15 s"]
  O --> C["Review comment"]
`,
      alt: "Diagram: GitHub pull request and GitLab merge request webhooks are checked for a valid signature or token. Invalid requests get HTTP 401. Valid ones are queued in PostgreSQL, where repeats are ignored. The diff is redacted and scanned for risks, then sent for an AI review whose JSON is checked. The result goes to an outbox, retried every 15 seconds, which posts the review comment.",
    },
    image: {
      src: "/projects/n8n-pr-review-summaries-demo.gif",
      alt: "Demo of the review workflow on made-up repositories: a local test inbox of review comments with risk levels and flags, the six-workflow diagram, the Grafana dashboard of reviews and risk levels, and a simulated outage being switched on",
      width: 960,
      height: 540,
    },
    metrics: [
      { value: "8/8", label: "Labelled test changes rated correctly" },
      { value: "120/120", label: "Requests reviewed under load" },
      { value: "48", label: "Secrets and personal details redacted" },
      { value: "0", label: "Duplicate comments posted" },
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/KatsuTeishoku/n8n-pr-review-summaries",
      },
    ],
    bullets: [
      "Replaces recognizable keys, tokens, emails, and IP addresses in the code changes before they are sent for review.",
      "Checks for six kinds of risk with fixed rules, including hardcoded secrets, login and permission changes, destructive SQL, and large changes without tests.",
      "Combines those rules with the AI's notes into a score out of 100, and still posts a rule-based summary if the AI reply isn't valid JSON.",
      "Reviews each commit once, so a repeated webhook or a second event for the same commit doesn't add another comment.",
      "Held four comments during a simulated outage and posted each of them once, about 12 seconds after service returned.",
      "Sends a daily risk summary at 8:00 AM and tracks reviews, risk levels, and redactions on a 12-panel Grafana dashboard.",
      "Tested with sample code changes, a local stand-in for GitHub and GitLab, and a scripted reviewer in place of a real AI model; the live-service mode is built but not yet tested.",
    ],
    tech: ["n8n", "JavaScript", "PostgreSQL", "Grafana", "GitHub", "GitLab", "Docker"],
  },
  {
    id: "n8n-ssh-server-monitor",
    eyebrow: "Project 12 of 14",
    title: "Server Health Monitor over SSH",
    summary:
      "Three n8n workflows that check Linux servers over SSH every minute without installing an agent, alert only when a problem lasts, and collect read-only diagnostics to help find the cause.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  T(["Every minute"]) --> S["Check 3 servers<br/>over SSH"]
  S --> E["CPU, RAM, disk,<br/>service, connection"]
  E --> D[("PostgreSQL<br/>history")]
  D --> F{"2 failed checks<br/>in a row?"}
  F -->|yes| A["Signed alert,<br/>then recovery notice"]
  F -->|no| N["No alert"]
  D --> G["Grafana dashboard"]
`,
      alt: "Diagram: every minute n8n checks three servers over SSH for CPU, RAM, disk, service, and connection problems, and saves each result in PostgreSQL. Two failed checks in a row send a signed alert, followed by a recovery notice once the server is healthy; a single failed check sends nothing. A Grafana dashboard reads the saved history.",
    },
    image: {
      src: "/projects/n8n-ssh-server-monitor-demo.gif",
      alt: "Demo of the server monitor on three test containers: a control page with server status, signed alerts, and diagnostics, then the Grafana dashboard of CPU, memory, disk, and SSH response time, then the health-check workflow in n8n",
      width: 860,
      height: 484,
    },
    metrics: [
      { value: "135/135", label: "SSH checks completed" },
      { value: "5/5", label: "Fault types detected" },
      { value: "0", label: "False alarms from a brief spike" },
      { value: "369 ms", label: "Median SSH check" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-ssh-server-monitor" },
    ],
    bullets: [
      "Connects with Ed25519 keys only, as a non-root user, and the servers refuse password logins.",
      "Detects high CPU, high memory, a full disk, a stopped service, and a server that can't be reached.",
      "Waits for two failed checks in a row before alerting, so a brief spike stays quiet and a lasting fault sent one alert and one recovery notice.",
      "Signs every alert with HMAC-SHA256 so the receiver can reject a forged one.",
      "Collects top processes, memory, disk, and uptime from a server on request, and lets an operator acknowledge or resolve the incident.",
      "Watches itself every five minutes for missed checks or an unreachable alert receiver, and clears history older than 30 days.",
      "Tested on three Linux containers with faults triggered on purpose and a local alert receiver, not on production servers.",
    ],
    tech: ["n8n", "JavaScript", "PostgreSQL", "Grafana", "OpenSSH", "FastAPI", "Docker"],
  },
  {
    id: "n8n-docker-k8s-monitor",
    eyebrow: "Project 13 of 14",
    title: "Docker and Kubernetes Status Monitor",
    summary:
      "Three n8n workflows that check Docker containers and Kubernetes pods every minute, restart the ones that fail, and stop and raise an alert when a restart isn't fixing the problem.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  T(["Every minute"]) --> K["Check Docker and<br/>Kubernetes"]
  K --> D[("PostgreSQL<br/>history")]
  D --> F{"Workload<br/>failing?"}
  F -->|no| N["No action"]
  F -->|yes| L{"3 restarts in<br/>10 minutes?"}
  L -->|no| R["Restart it,<br/>signed alert"]
  L -->|yes| Q["Stop restarting,<br/>critical alert"]
  D --> G["Grafana dashboard"]
`,
      alt: "Diagram: every minute n8n checks Docker and Kubernetes and saves the results in PostgreSQL. A healthy workload needs no action. A failing one is restarted with a signed alert, unless it has already been restarted three times in 10 minutes, in which case restarts stop and a critical alert is sent. A Grafana dashboard reads the saved history.",
    },
    image: {
      src: "/projects/n8n-docker-k8s-monitor-demo.gif",
      alt: "Demo of the status monitor: a control page listing three Docker containers and three simulated Kubernetes pods with restart and alert logs, then the Grafana dashboard, then the monitoring workflow in n8n",
      width: 960,
      height: 540,
    },
    metrics: [
      { value: "270/270", label: "Health checks completed" },
      { value: "6/6", label: "Fault types detected" },
      { value: "5.6 s", label: "Crashed container back to healthy" },
      { value: "3 max", label: "Restarts in 10 minutes, then it stops" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-docker-k8s-monitor" },
    ],
    bullets: [
      "Detects stopped and unhealthy containers, plus pods that keep crashing, run out of memory, can't pull their image, or stay pending.",
      "Restarted a real crashed Docker container and had it healthy again in about 5.6 seconds.",
      "Stops after three restarts in 10 minutes and sets the workload aside until an operator clears it, so a broken service isn't restarted forever.",
      "Reaches Docker through a restricted proxy that blocked requests for images, volumes, system details, and running commands in testing.",
      "Signs every alert with HMAC-SHA256 and requires a token for manual restarts.",
      "Watches its own connections every five minutes and shows workload status, restarts, and alerts in Grafana.",
      "Tested on real Docker containers, but with a simulated Kubernetes API and a local alert receiver; it hasn't been run on a live cluster yet.",
    ],
    tech: ["n8n", "JavaScript", "Docker", "Kubernetes API", "PostgreSQL", "Grafana", "FastAPI"],
  },
  {
    id: "n8n-db-backup-restore",
    eyebrow: "Project 14 of 14",
    title: "Database Backups and Restore Test",
    summary:
      "Three n8n workflows that back up a PostgreSQL database every night, then restore the backup into a separate database and compare every table to prove it can be recovered.",
    roles: [{ title: "Independent project", dates: "Dec 2026" }],
    diagram: {
      code: `
flowchart LR
  T(["Daily, 2:00 AM"]) --> B["Back up,<br/>save checksum"]
  B --> P["Remove old<br/>backups"]
  P --> V[("Backup<br/>storage")]
  R(["Daily, 3:00 AM"]) --> C{"Checksum<br/>matches?"}
  V --> C
  C -->|no| X["Critical alert,<br/>no restore"]
  C -->|yes| S["Restore to a<br/>separate database"]
  S --> M["Compare every table,<br/>send result"]
`,
      alt: "Diagram: at 2:00 AM each day n8n backs up the database, saves a checksum, removes old backups, and keeps the rest in storage. At 3:00 AM it checks a stored backup against its checksum. A mismatch sends a critical alert and nothing is restored. A match is restored to a separate database, where every table is compared and the result is sent.",
    },
    image: {
      src: "/projects/n8n-db-backup-restore-demo.gif",
      alt: "Demo of the backup system on sample data: a control page running a backup and a restore test, with one damaged backup marked as failed, then the Grafana dashboard of backup and restore times, then the backup workflow in n8n",
      width: 960,
      height: 540,
    },
    metrics: [
      { value: "20/20", label: "Backups completed" },
      { value: "10/10", label: "Restores matched the original" },
      { value: "166 ms", label: "Median restore and check" },
      { value: "30.5×", label: "Smaller than the original database" },
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/KatsuTeishoku/n8n-db-backup-restore" },
    ],
    bullets: [
      "Restores each tested backup into a separate database, compares all four tables and 13,000 rows with the original, and then deletes the copy.",
      "Caught a deliberately damaged backup by its SHA-256 checksum before any restore started, and sent a critical alert.",
      "Keeps seven daily, four weekly, and three monthly backups, and never deletes the last one left.",
      "Matched the expected result exactly in a 30-backup retention test, keeping 14 and removing 16.",
      "Checks every 15 minutes for overdue backups, overdue restore tests, storage use, and database or alert failures.",
      "Requires a token on every webhook and signs each alert with HMAC-SHA256.",
      "Tested on a 12 MB sample database with local storage and a local alert receiver; a production setup would also need encrypted off-site copies.",
    ],
    tech: ["n8n", "JavaScript", "PostgreSQL", "Python", "FastAPI", "Grafana", "Docker"],
  },
  {
    id: "pos-system-template",
    eyebrow: "Product · Point-of-sale template",
    title: "POS System Template",
    summary:
      "A reusable point-of-sale system I set up for each client business, from small shops to larger stores: a fast cashier screen, shifts and end-of-day readings, manager-approved voids and refunds, sales dashboards, and subscription controls for my hosting and maintenance service.",
    roles: [{ title: "Freelance Software Developer", dates: "Dec 2026" }],
    image: {
      src: "/projects/pos-system-demo.gif?v=3",
      alt: "Walkthrough of the POS demo in dark mode: scanning a product, adding items to the cart, a 20% discount approved with a manager PIN, cash payment with change and a receipt, the sales dashboard chart, transaction history, the read-only and suspended subscription screens, and light mode",
      width: 800,
      height: 475,
    },
    metrics: [
      { value: "2 roles", label: "Cashier and Manager, checked on the server" },
      { value: "4 states", label: "Subscription: active to suspended" },
      { value: "0 deleted", label: "Voids and refunds keep every record" },
      { value: "12% VAT", label: "Configurable, VAT-inclusive pricing" },
    ],
    demos: [{ label: "Try the live demo", href: "/demo/pos/index.html" }],
    bullets: [
      "Cashier screen with barcode or search entry, discounts that need a manager PIN above a set limit, cash, GCash, Maya, and card payments, and 58 mm or 80 mm thermal receipts.",
      "Shifts with an opening cash float, over/short on close, X-readings, and sequential end-of-day Z-readings.",
      "Voids and partial refunds require a manager PIN and a reason, return items to stock, and are written to an audit log; nothing is ever deleted.",
      "Manager dashboard, transaction history with filters, products and inventory with low-stock alerts, reports, and CSV exports.",
      "Money is handled in whole centavos with VAT-inclusive pricing, so totals, discounts, and refunds always reconcile exactly.",
      "A separate provider panel tracks each client's subscription: overdue, then read-only, then suspended, with data export always available and client data never deleted.",
      "One instance per client, packaged with Docker; light and dark themes; checked end to end with an automated browser test.",
      "The live demo is a stand-alone front-end simulation with sample data that runs entirely in the browser.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Docker"],
  },
  {
    id: "retinoscopy-training-eye",
    eyebrow: "Client commission · PrintWorks 3D",
    title: "Retinoscopy Training Eye",
    summary:
      "A 3D-printed model eye for practising retinoscopy. An instructor dials in a refractive error and pupil size; a student neutralises the reflex with trial lenses and checks their answer against the scale. I designed the optics, mechanics, and the full build guide.",
    roles: [{ title: "Designer, PrintWorks 3D", dates: "Nov – Dec 2026" }],
    image: {
      src: "/projects/retinoscopy-eye-assembly.gif",
      alt: "Animated 3D model of the retinoscopy training eye assembling step by step, then the slider moving between +4 and −5 dioptres and the pupil lever clicking through 2, 4, and 6 mm",
      width: 640,
      height: 465,
    },
    metrics: [
      { value: "+4 to −5 D", label: "Refractive error, 0.5 D steps" },
      { value: "2 · 4 · 6 mm", label: "Click-stop pupil sizes" },
      { value: "46 × 60 mm", label: "Tube, down from 60\u00a0×\u00a0110" },
      { value: "10", label: "Design revisions to v5.5" },
    ],
    bullets: [
      "Modelled the eye on thin-lens optics: a +20 D lens focuses 50 mm behind it, and a sliding retina moves forward for hyperopia and back for myopia, so the dioptre marks are deliberately unevenly spaced.",
      "Computed a vertex-corrected lens table so students know which trial lens in slot 1 should neutralise each setting at 0.67 m and 0.50 m working distances.",
      "Built the whole design as one parametric OpenSCAD file, with fit variables (slide, snap-finger grip, peg, and clevis clearances) tuned through small test prints before the large parts.",
      "Added a calibration ring and a zero_trim formula so each owner can match the scale to their own lens using a distant target, by reprinting only the slider.",
      "Shrank the first design (+10 D lens, 60 × 110 mm tube) to a compact +20 D eye with a three-position pupil wheel, a pegged trial cell for up to three lenses, a 0–180° axis scale, and a tilting stand.",
      "Fixed field issues across revisions: a sloped entry so the slider no longer pushes the head off, snap fingers that hold the face cap, and a raised scale that prints in a second colour on a single-nozzle Bambu Lab A1.",
      "Wrote the illustrated assembly and user guide: exploded view, nine animated steps, test prints, calibration, retinoscopy tables, and troubleshooting.",
    ],
    tech: ["OpenSCAD", "Bambu Studio", "3D printing", "Optics", "Technical writing"],
  },
  {
    id: "machine-status-perceptron",
    title: "Machine-status Perceptron",
    summary:
      "Perceptron models in Python that decide whether an industrial controller can switch over to its backup and whether it has a performance issue.",
    roles: [
      {
        title: "Research Assistant (Machine Learning for Industrial Automation), Emerson Electric Co.",
        dates: "Oct 2024 – Jun 2025",
      },
    ],
    bullets: [
      "Wrote the perceptron from scratch in NumPy so its learned weights are easy to read and check.",
      "Trained a performance model on all 625 combinations of four controller health indices, and a redundancy model on every combination of its status signals.",
      "Ran both models over several controllers at once from OPC data exports, giving a status and switchover answer for each.",
    ],
    tech: ["Python", "NumPy", "pandas", "Perceptron ANN", "OPC"],
  },
  {
    id: "printworks-3d",
    title: "PrintWorks 3D",
    summary:
      "My 3D printing and design business for custom commissions, prototypes, electronics enclosures, and retail products.",
    roles: [{ title: "Founder & Owner", dates: "Nov 2024 – present" }],
    bullets: [
      "Run the business end to end, from quoting and talking with clients to printing, finishing, and delivery.",
      "Price each job from its print time, machine cost, and the grams of filament it uses.",
      "Design parametric models in SolidWorks and OpenSCAD and export print-ready files for functional parts and enclosures.",
      "Engineered commissions such as a working retinoscopy training eye, a snap-fit game-controller ring, and enclosures for student research prototypes, checking fit with small tolerance test prints.",
      "Printed architectural scale models, sim-racing wheel parts, monitor and headset mounts, and collectible figures for clients.",
      "Tune slicer profiles in Bambu Studio and Orca Slicer for PLA, PLA+, PETG, and TPU from several filament brands.",
      "Print on Bambu Lab A1, X1C, P2S, and H2D machines and publish original designs on MakerWorld while keeping commercial rights.",
    ],
    tech: ["SolidWorks", "OpenSCAD", "Bambu Studio", "Orca Slicer", "3D printing"],
  },
  {
    id: "invoice-sales-automation",
    title: "Invoice and Sales Automation",
    summary:
      "Make automations for invoicing and sales-data processing, built during my internship at Techflow.ai.",
    roles: [
      {
        title: "Software Automation Engineer Intern, Techflow.ai",
        dates: "Jan 2024 – May 2024",
      },
    ],
    bullets: [
      "Built an invoice-generation system in Make as an internal project, turning order details into finished invoices without manual entry.",
      "Built Make scenarios that process a client's sales data as it comes in and keep its records up to date.",
      "Used regular expressions to clean and check data moving through the automations.",
      "Repaired scenarios that were failing on badly formatted text so they ran reliably again.",
    ],
    tech: ["Make", "RegEx", "REST APIs", "Webhooks"],
  },
  {
    id: "automated-laundry",
    title: "Automated Laundry Service",
    summary:
      "A self-service and drop-off laundry kiosk that weighs each load, prices it, and tells customers when their laundry is ready for pickup.",
    roles: [{ title: "Freelance Software Developer", dates: "2022" }],
    bullets: [
      "Built a touchscreen kiosk where customers choose self-service or drop-off and add folding, detergent, or fabric softener.",
      "Connected a digital scale through C++ so each load is weighed and priced automatically, at 8 kg per load.",
      "Gave every drop-off order a QR code that staff scan at pickup, with an SMS or email to the customer once the laundry is ready.",
      "Accepted cash, cards, and e-wallets, with every payment synced to the staff computer for checking.",
      "Built the Node.js backend, JavaScript frontend, and MySQL database, plus weekly, monthly, and yearly reports for the owner.",
    ],
    tech: ["C++", "Node.js", "JavaScript", "MySQL"],
  },
  {
    id: "water-refilling-pos",
    title: "Water-refilling POS",
    summary:
      "A point-of-sale app built for a water refilling station, covering walk-in refills, deliveries, containers, and daily sales.",
    roles: [{ title: "Freelance Software Developer", dates: "2022" }],
    bullets: [
      "Built the app in Java with a MongoDB database for products, customers, and sales.",
      "Rang up refills by container size, new containers, and deliveries, with customer addresses saved for repeat orders.",
      "Tracked the containers customers borrow and return, along with stock of caps, seals, and bottles.",
      "Took cash with change and e-wallet payments with reference numbers, and printed a receipt for each sale.",
      "Gave each cashier a shift with a starting cash float and an end-of-day count, and required a manager PIN for discounts and voids.",
      "Showed the owner daily and weekly sales, best-selling items, and low-stock alerts.",
    ],
    tech: ["Java", "MongoDB"],
  },
];

export type ExperienceItem = {
  dates: string;
  title: string;
  org?: string;
  /** A string renders as a paragraph; an array renders as bullets. */
  detail?: string | string[];
};

export const experience: ExperienceItem[] = [
  {
    dates: "Aug 2024 – present",
    title: "Master's Thesis Researcher",
    org: "University of San Carlos",
    detail: [
      "Rebuilt LABSoft, the software behind the Lab in A Box trainer, as a DMA capture server on the Raspberry Pi and a browser-based oscilloscope and function generator drawn with WebGL.",
      "Cut the Pi's CPU load from nearly all of one core to about a quarter of it.",
      "Raised the oscilloscope display from under 4 to about 97 frames per second at 200 kHz, roughly 26× more.",
      "Had the thesis proposal approved and presented the findings at NEECECON 2025, USC URC 2026, and RACCETCON 2026.",
    ],
  },
  {
    dates: "Nov 2024 – present",
    title: "Founder & Owner",
    org: "PrintWorks 3D",
    detail: [
      "Started and run a 3D printing and design business that takes on custom commissions, prototypes, electronics enclosures, and ready-made products.",
      "Design functional client parts in SolidWorks and OpenSCAD, from a working retinoscopy training eye to enclosures for student research prototypes.",
      "Price each job from its print time, machine cost, and the grams of filament it uses.",
      "Promote ready-made products such as collapsible props and print-in-place collectibles with product mockups on the business's Facebook page.",
    ],
  },
  {
    dates: "2022 – present",
    title: "Freelance Software Developer",
    org: "Independent",
    detail: [
      "Built a smart laundry kiosk that weighs and prices loads, tags drop-off orders with QR codes, and notifies customers by SMS or email when their laundry is ready.",
      "Built a point-of-sale app for a water refilling station that handles refills, deliveries, borrowed containers, cash and e-wallet payments, and daily reports.",
    ],
  },
  {
    dates: "Jan 2025 – Dec 2025",
    title: "Assistant Research Adviser",
    org: "University of San Carlos",
    detail: [
      "Co-advised a three-student undergraduate thesis on Lab in a Box v3, which builds on the version from my own undergraduate thesis.",
      "Guided the team's analog circuit checker, which compares a student's circuit with the instructor's using cross-correlation and mean squared error.",
      "The checker scored correct circuits at 96–100% and dropped as low as 5.81% for faulty ones.",
      "Supported the Raspberry Pi Pico and Pi Zero W firmware linked over SPI, a macro-key and rotary-encoder navigation module that responds in about 70 ms, and a logic analyzer checked against an Analog Discovery 2.",
    ],
  },
  {
    dates: "2025 – 2026",
    title: "Member",
    org: "Japan Society of Mechanical Engineers (JSME)",
    detail: [
      "Attended RoboMech 2025, JSME's annual robotics and mechatronics conference in Yamagata, Japan.",
      "Discussed projects and shared feedback with researchers from around the world at the poster sessions.",
    ],
  },
  {
    dates: "Oct 2024 – Jun 2025",
    title: "Research Assistant, Machine Learning for Industrial Automation",
    org: "Emerson Electric Co.",
    detail: [
      "Built two perceptron models in Python and NumPy that read industrial controller diagnostics and decide whether a controller can switch over to its backup and whether it has a performance issue.",
      "Trained the performance model on all 625 combinations of four health indices and the redundancy model on every on/off combination of its three status signals.",
      "Extended the scripts to check several controllers in one run from OPC data exports, printing a status and a switchover answer for each.",
    ],
  },
  {
    dates: "Jan 2024 – May 2024",
    title: "Software Automation Engineer Intern",
    org: "Techflow.ai",
    detail: [
      "Built and repaired Make automations for overseas clients, linking ticketing, time-tracking, and project tools with Google Sheets and Airtable through webhooks, API calls, and RegEx parsing.",
      "Wrote a Google Apps Script trigger so spreadsheet edits start automations right away instead of waiting on a polling schedule.",
      "Mapped client processes on Miro boards and turned them into Make scenarios, and built an invoice-generation system in Make as an internal project.",
      "Rebuilt a client web app in Bubble.io on an Airtable database, and wrote the handover notes and workaround plan for the next developer.",
    ],
  },
  {
    dates: "2022 – 2026",
    title: "Computer Engineering Laboratory Staff",
    org: "University of San Carlos - Printed Circuit Boards (PCB) and Center for Robotics and Automation (CRA) Laboratory",
    detail: [
      "Designed PCBs in KiCad, from schematic to layout, then fabricated and assembled them in the lab; modelled robot chassis, motor, and sensor mounts in SolidWorks and printed them through Bambu Studio.",
      "Built an autonomous ball-collector robot on a Raspberry Pi in C/C++: DDSM400 hub-motor drive, IR line following through an MCP3008 ADC, TCS34725 colour sorting, VL53L0X distance sensing, and a servo-driven vacuum arm, with a custom KiCad board and 3D-printed mounts.",
    ],
  },
];

export const about = {
  bio: [
    "I'm a computer engineer who likes working where hardware meets software. I graduated Cum Laude in Computer Engineering from the University of San Carlos (GWA 1.46) and I'm now finishing my Master of Science in Computer Engineering, majoring in Digital Hardware Systems, as a DOST-ERDT scholar.",
    "My thesis turned a struggling Raspberry Pi lab instrument into a fast browser-based oscilloscope and function generator, measured against commercial test equipment. Alongside research I've automated business workflows, built full-stack apps for clients, and run my own 3D printing business, PrintWorks 3D.",
  ],
  facts: [
    { label: "Based in", value: "Liloan, Cebu, Philippines" },
    { label: "Focus", value: "Embedded systems, automation, full-stack" },
    { label: "Studying", value: "MS Computer Engineering, USC" },
  ],
  education: [
    {
      degree: "Master of Science in Computer Engineering",
      major: "Major in Digital Hardware Systems",
      school: "University of San Carlos, Talamban Campus",
      dates: "2024 – present",
      detail: "DOST-ERDT Scholar",
    },
    {
      degree: "Bachelor of Science in Computer Engineering",
      school: "University of San Carlos, Talamban Campus",
      dates: "2020 – 2024",
      detail: "GWA 1.46 Cum Laude (1.0 highest)",
    },
  ],
  awards: [
    {
      name: "1st Runner-Up, 7th Lear Innovation Olympics",
      detail: "Lear Corporation, MEPZ II, Lapu-Lapu City",
      dates: "2023",
    },
    {
      name: "Cum Laude",
      detail: "BS Computer Engineering, University of San Carlos",
      dates: "2024",
    },
  ],
  scholarships: [
    {
      name: "DOST - Engineering Research and Development for Technology (ERDT) Scholarship Program",
      dates: "2024 – 2026",
    },
    {
      name: "Yap Yok, Jr. and Betty Yap School of Engineering Charity Foundation Scholarship",
      dates: "2022 – 2024",
    },
    {
      name: "Liloan Scholarship Program",
      dates: "2018 – 2024",
    },
  ],
  presentations: [
    {
      dates: "Apr 23–24, 2026",
      role: "Poster Presenter",
      event: "10th USC University Research Conference (URC 2026)",
      title: "Performance Assessment and Proposed Reimplementation of Lab in A Box Software",
    },
    {
      dates: "Mar 12–13, 2026",
      role: "Oral Presenter",
      event:
        "Robotics and Automation Conference / Computer Engineering and Technology Conference (RACCETCON) 2026",
      title: "Lab in A Box: Performance Assessment and Reimplementation of LABSoft",
    },
    {
      dates: "Aug 21–22, 2025",
      role: "Poster Presenter",
      event: "National Electrical, Electronics, and Computer Engineering Conference (NEECECON) 2025",
      title:
        "Lab in A Box v3: Development of Analog Circuit Checker, Software Navigation Module and Reimplementation of LABSoft",
    },
    {
      dates: "Jun 4–7, 2025",
      role: "Attendee",
      event: "Robotics and Mechatronics (RoboMech) 2025 Conference, Yamagata, Japan",
    },
    {
      dates: "Aug 15–31, 2023",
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
      group: "Web and Backend",
      items: ["Node.js", "WebSockets", "WebAssembly", "MySQL", "MongoDB"],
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
      ],
    },
    {
      group: "Design and Fabrication",
      items: ["KiCad", "SolidWorks", "OpenSCAD", "Bambu Studio", "3D printing"],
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
