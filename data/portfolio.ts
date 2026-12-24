export interface IdentityPillar {
  index: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface TimelineRole {
  id: string;
  role: string;
  org: string;
  orgShort: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  metrics?: string[];
  image?: string;
  imageAlt?: string;
  accentColor?: string;
}

export interface VirtualProgram {
  role: string;
  org: string;
  period: string;
  desc: string;
  tags: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  status: "Flagship" | "Live" | "Archived";
  year: string;
  featured?: boolean;
  visualTheme: "farmflow" | "jury" | "diabetes" | "portfolio";
  overview: string;
  problem: string;
  solution: string;
  architecture: {
    summary: string;
    layers: { label: string; tech: string[]; detail: string }[];
  };
  contribution: string[];
  keyTakeaway: string;
  screenshots: {
    title: string;
    caption: string;
    aspect: "wide" | "tall";
  }[];
  tech: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag: string;
}

export interface AchievementItem {
  id: string;
  category: "Research" | "Academic" | "Certification" | "Community";
  title: string;
  issuer: string;
  year: string;
  description: string;
  proofLabel: string;
  highlight?: string;
  image?: string;
  href?: string;
}

export interface SkillGroup {
  area: string;
  description: string;
  items: { name: string; tip?: string }[];
}

export const SITE = {
  brand: "RAKESH.",
  name: "Rakesh Bangra",
  title: "Rakesh Bangra | Technology, AI/ML & Community Leadership",
  description:
    "Explore Rakesh Bangra's portfolio featuring AI/ML projects, software development, hackathon leadership, developer communities, research and technical initiatives.",
  location: "Jaipur, Rajasthan, India",
  shortLocation: "Jaipur, India",
  status: "Open to Opportunities",
  positioning: "Technology × Leadership × Execution",
  edition: "Dark Mode · Personal Brand · 2026",
  email: "contact.bangra@gmail.com",
  github: "https://github.com/mrincredibletx",
  linkedin: "https://www.linkedin.com/in/rakesh-bangra-706b41286",
  resume:
    "https://drive.google.com/file/d/1k0PclNwKItt6miyHDZ3nuqAsOvVDWmGH/view?usp=sharing",
  rotatingRoles: [
    "Technology Enthusiast",
    "Community Builder",
    "Hackathon Organizer",
    "AI/ML Explorer",
  ],
};

export const HERO_PILLARS: IdentityPillar[] = [
  {
    index: "01",
    title: "Technology",
    summary: "AI/ML, software development, intelligent systems.",
    tags: ["Python", "Next.js", "AI/ML", "FastAPI"],
  },
  {
    index: "02",
    title: "Leadership",
    summary: "Community building, team management, event organization.",
    tags: ["GDG Lead", "ACM Chair", "Mentorship"],
  },
  {
    index: "03",
    title: "Execution",
    summary: "Hackathons, partnerships, technical initiatives.",
    tags: ["AceHack 5.0", "HackUEM", "Operations"],
  },
];

export const ABOUT = {
  heading: "A little about me.",
  paragraphs: [
    "I'm Rakesh Bangra, a final-year Computer Science and Engineering student at the University of Engineering and Management, Jaipur.",
    "My journey in technology has been shaped by curiosity, experimentation and the opportunities I've found in building things with people.",
    "While my academic background is in Computer Science, I've always explored technology beyond the classroom. I've worked on software projects, experimented with AI and machine learning, explored emerging technologies and contributed to developer communities.",
    "Over time, I found myself equally interested in the people and ideas behind technology. This led me to take up leadership responsibilities in communities like GDG UEM Jaipur and ACM UEMJ, and to become deeply involved in organizing hackathons and technical events.",
    "One of the most meaningful parts of this journey has been helping build AceHack and HackUEM, where I've experienced what it takes to turn an idea into a large-scale event involving students, partners, mentors and organizers.",
    "I believe technology is not just about what we build, but also about the people we bring together and the problems we choose to solve.",
    "Currently, I'm focused on growing in AI/ML and software development while becoming a better communicator, problem solver and technology professional.",
  ],
  interests: [
    "AI & Machine Learning",
    "Developer Ecosystems",
    "Photography",
    "Public Speaking",
    "Community Building",
    "Emerging Technologies",
  ],
  quickStats: [
    { label: "CGPA", value: "9.48", note: "B.Tech CSE · UEM Jaipur" },
    { label: "Registrations", value: "5K+", note: "AceHack 5.0 edition" },
    { label: "Hackathons", value: "7+", note: "Organized end-to-end" },
    { label: "Students Reached", value: "500+", note: "Communities & events" },
  ],
  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      institution: "University of Engineering & Management, Jaipur",
      duration: "2023 – 2027",
      score: "9.48 CGPA",
    },
    {
      degree: "Senior Secondary (12th Science)",
      institution: "Rajasthan Board of Secondary Education",
      duration: "2023",
      score: "96%",
    },
    {
      degree: "Secondary (10th)",
      institution: "Rajasthan Board of Secondary Education",
      duration: "2021",
      score: "95%",
    },
  ],
};

export const EXPERIENCE_ROLES: TimelineRole[] = [
  {
    id: "acehack",
    role: "Lead Organizer — AceHack",
    org: "UEM Jaipur",
    orgShort: "ACE",
    period: "2025 – 2026",
    location: "Jaipur, India",
    description:
      "Helped lead the planning and execution of AceHack, including its fifth edition — Rajasthan's first MLH-partner hackathon and a flagship student-led technology initiative.",
    highlights: [
      "Coordinated cross-functional teams across operations, partnerships, judging, and on-ground execution.",
      "Turned a campus hackathon into a multi-city developer gathering backed by global ecosystem partners.",
    ],
    metrics: ["5K+ registrations", "500+ hackers", "150+ teams", "105+ cities"],
    image: "/about-cinematic-bg.jpeg",
    imageAlt: "Rakesh addressing a packed auditorium at UEM Jaipur",
  },
  {
    id: "gdg",
    role: "GDG Lead",
    org: "GDG UEM Jaipur · Google Developer Groups",
    orgShort: "GDG",
    period: "2024 – Present",
    location: "Jaipur, India",
    description:
      "Led student developer community activities, technical initiatives and learning experiences around modern development technologies.",
    highlights: [
      "Organized developer meetups, workshops, and peer-learning sessions focused on practical engineering.",
      "Connected students with Google Developer ecosystem tools, speakers, and hands-on study jams.",
    ],
    image: "/speaking-podium.jpeg",
    imageAlt: "Rakesh speaking at a developer session podium",
  },
  {
    id: "acm",
    role: "Chairperson",
    org: "ACM UEMJ Student Chapter",
    orgShort: "ACM",
    period: "2024 – Present",
    location: "Jaipur, India",
    description:
      "Led student chapter initiatives, coordinated technical events and worked to create opportunities for students to learn, collaborate and grow.",
    highlights: [
      "Managed chapter teams, event budgets, schedules, and student outreach across 200+ participants.",
      "Expanded hands-on technical culture with hackathons, workshops, and collaborative builds.",
    ],
    metrics: ["200+ students impacted", "15+ technical events"],
    image: "/about-speaking.jpeg",
    imageAlt: "Rakesh leading a session with a microphone",
  },
  {
    id: "arcade",
    role: "Google Cloud Arcade Facilitator",
    org: "Google Cloud Learning Ecosystem",
    orgShort: "GCP",
    period: "3 Cohorts",
    location: "Remote · Campus",
    description:
      "Supported student learning through hands-on cloud learning cohorts, technical guidance and community engagement over multiple cohorts.",
    highlights: [
      "Guided students with zero prior cloud exposure through labs, milestones, and real cloud tooling.",
      "Sustained momentum across three consecutive cohorts through peer support and live walkthroughs.",
    ],
    metrics: ["3x Facilitator"],
  },
  {
    id: "hackuem",
    role: "Organizing Team — HackUEM",
    org: "UEM Jaipur",
    orgShort: "HU",
    period: "2024 – 2026",
    location: "Jaipur, India",
    description:
      "Contributed to organizing internal university hackathon initiatives, bringing students together to build solutions and experience collaborative problem-solving.",
    highlights: [
      "Helped deliver the 12-hour edition engaging 350+ students and crowning 12 winning teams.",
      "Streamlined participant onboarding, mentoring checkpoints, and judging workflows.",
    ],
    metrics: ["12-hour edition", "350+ students", "12 winners"],
    image: "/working-desk.jpeg",
    imageAlt: "Behind-the-scenes event planning and coordination at a laptop",
  },
];

export const EARLIER_CONTRIBUTIONS = [
  {
    role: "Head of Graphics",
    org: "GDG UEMJ",
    desc: "Built the visual identity, event assets, and campaign creatives for campus developer events and workshops.",
  },
  {
    role: "Head of Graphics",
    org: "TSS UEMJ",
    desc: "Led design direction and visual storytelling across technical society initiatives, posters, and digital communications.",
  },
];

export const VIRTUAL_PROGRAMS: VirtualProgram[] = [
  {
    role: "AWS Cloud Virtual Internship",
    org: "EduSkills Foundation",
    period: "Oct – Dec 2025",
    desc: "EC2 provisioning, S3 storage, IAM policies, and core cloud architecture design.",
    tags: ["AWS", "Cloud Architecture"],
  },
  {
    role: "AI-Powered Cloud Engineering Program",
    org: "EduSkills Foundation",
    period: "Jul – Sep 2025",
    desc: "Hands-on with AI services on AWS — model deployment, inference endpoints, and cloud-native ML workflows.",
    tags: ["AWS", "AI/ML"],
  },
  {
    role: "Google AI-ML Virtual Internship",
    org: "EduSkills Foundation",
    period: "Jul – Sep 2025",
    desc: "Supervised learning models, preprocessing pipelines, and evaluation using TensorFlow fundamentals.",
    tags: ["TensorFlow", "ML"],
  },
  {
    role: "Cybersecurity Program",
    org: "EduSkills Foundation (PaloAlto)",
    period: "Apr – Jun 2025",
    desc: "Threat modeling, penetration testing concepts, and network security fundamentals.",
    tags: ["Cybersecurity", "Networks"],
  },
  {
    role: "Data Engineering Track",
    org: "EduSkills Foundation",
    period: "Jan – Mar 2025",
    desc: "ETL pipeline concepts and data transformation workflows on AWS.",
    tags: ["ETL", "Data Pipelines"],
  },
  {
    role: "AWS Cloud Foundations",
    org: "EduSkills Foundation",
    period: "Oct – Dec 2024",
    desc: "Core AWS services, cloud economics, and foundational architecture principles.",
    tags: ["AWS", "EC2", "S3"],
  },
  {
    role: "Embedded Systems Program",
    org: "EduSkills Foundation",
    period: "Jul – Sep 2024",
    desc: "Introduction to embedded system design and connected IoT fundamentals.",
    tags: ["Embedded", "IoT"],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "farmflow",
    index: "01",
    title: "FarmFlow",
    tagline: "Intelligent agricultural decision-support & workflow platform built beyond simple CRUD.",
    category: "Flagship · AI/ML & Full-Stack",
    status: "Flagship",
    year: "2026",
    featured: true,
    visualTheme: "farmflow",
    overview:
      "FarmFlow is my flagship engineering project — an intelligent, modular platform designed to go beyond basic record-keeping and bring structured workflows, data-driven insights, and AI-assisted guidance to agricultural operations.",
    problem:
      "Most student agri-tech apps stop at simple CRUD dashboards that store crop names without helping anyone make better decisions. Real agricultural workflows are fragmented across weather shifts, field logs, inventory tracking, and delayed advisory support.",
    solution:
      "FarmFlow combines structured operational workflows with a service-oriented backend and an AI/ML advisory layer — turning raw field inputs into actionable recommendations, streamlined status tracking, and clean decision interfaces.",
    architecture: {
      summary:
        "Designed as a decoupled full-stack architecture separating the interactive web client, API orchestration layer, intelligent recommendation services, and persistent data storage so each module can evolve independently.",
      layers: [
        {
          label: "Presentation Layer",
          tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
          detail:
            "Responsive dashboard views, structured forms, status timelines, and clear visual hierarchy for low-friction field operations.",
        },
        {
          label: "API & Workflow Engine",
          tech: ["FastAPI", "Python", "REST APIs"],
          detail:
            "Typed request validation, modular domain endpoints, authentication hooks, and structured workflow state transitions.",
        },
        {
          label: "Intelligence Layer",
          tech: ["Machine Learning", "Gemini API", "Data Science"],
          detail:
            "Data-backed analysis and AI-assisted advisory endpoints that translate structured inputs into clear, contextual recommendations.",
        },
        {
          label: "Data & Deployment",
          tech: ["SQL", "Git/GitHub", "Cloud-Ready"],
          detail:
            "Normalized relational schema for farms, activities, and telemetry records with reproducible API testing via Postman.",
        },
      ],
    },
    contribution: [
      "Architected the end-to-end system blueprint covering user workflows, API boundaries, and modular data flow.",
      "Designed and implemented the frontend interface with emphasis on clarity, responsiveness, and editorial visual polish.",
      "Integrated the intelligent advisory layer and structured backend endpoints to move beyond static CRUD forms.",
      "Documented system design decisions and prepared the repository for iterative deployment and live demos.",
    ],
    keyTakeaway:
      "Building a product with real technical depth means designing clear domain boundaries and intelligent workflows first — not just adding screens to a database.",
    screenshots: [
      {
        title: "Operations Command Overview",
        caption: "Replace with live FarmFlow dashboard screenshot before publishing.",
        aspect: "wide",
      },
      {
        title: "AI Advisory & Field Insights",
        caption: "Replace with live recommendation engine screen capture.",
        aspect: "tall",
      },
      {
        title: "Workflow Timeline & Logs",
        caption: "Replace with real task/field tracking interface capture.",
        aspect: "tall",
      },
    ],
    tech: ["Next.js", "TypeScript", "Python", "FastAPI", "AI/ML", "Gemini API"],
    metrics: [
      { label: "Role", value: "System Design & Build" },
      { label: "Tier", value: "Flagship Case Study" },
      { label: "Focus", value: "Workflows + AI/ML" },
    ],
    githubUrl: "https://github.com/mrincredibletx",
  },
  {
    slug: "blockchain-jury-system",
    index: "02",
    title: "Blockchain Jury System",
    tagline: "Verifiable, tamper-resistant on-chain judging platform for hackathons and competitions.",
    category: "Web3 · Smart Contracts",
    status: "Archived",
    year: "2025",
    visualTheme: "jury",
    overview:
      "A decentralized jury and voting platform built on Ethereum where judging scores and ballots are committed directly on-chain — making competition outcomes transparently auditable.",
    problem:
      "Hackathon judging often happens inside opaque spreadsheets. Participants have no verifiable proof that votes were tallied fairly, leaving room for accidental errors or perceived bias.",
    solution:
      "Each jury vote is submitted through a React interface connected via Ethers.js to a Solidity smart contract. Once recorded, ballots become immutable and publicly verifiable without exposing central admin tampering.",
    architecture: {
      summary:
        "A clean Web3 client-to-contract architecture separating wallet/UI interactions from deterministic smart-contract tally logic.",
      layers: [
        {
          label: "Frontend Interface",
          tech: ["React", "JavaScript", "Tailwind CSS"],
          detail: "Ballot submission interface, project evaluation states, and wallet connection flows.",
        },
        {
          label: "Web3 Bridge",
          tech: ["Ethers.js"],
          detail: "Transaction signing, contract reads, event listeners, and clear state feedback for pending confirmations.",
        },
        {
          label: "Smart Contract Layer",
          tech: ["Solidity", "Hardhat"],
          detail: "On-chain vote recording, access controls for authorized jurors, and deterministic result aggregation.",
        },
      ],
    },
    contribution: [
      "Authored Solidity smart contract logic for ballot submission, juror authorization, and on-chain vote storage.",
      "Built the React frontend and connected wallet transactions using Ethers.js.",
      "Optimized contract gas patterns and tested local deployments with Hardhat.",
    ],
    keyTakeaway:
      "Every byte stored on-chain has a cost — smart contract gas optimization reshaped how I think about data modeling.",
    screenshots: [
      {
        title: "Juror Voting Interface",
        caption: "Replace with real Blockchain Jury System screenshot.",
        aspect: "wide",
      },
      {
        title: "On-Chain Audit & Results",
        caption: "Replace with real contract verification / results view.",
        aspect: "tall",
      },
    ],
    tech: ["Solidity", "React", "Ethers.js", "Hardhat"],
    metrics: [
      { label: "Stack", value: "Ethereum · Hardhat" },
      { label: "Focus", value: "Auditable Voting" },
      { label: "Status", value: "Archived Prototype" },
    ],
    githubUrl: "https://github.com/mrincredibletx",
  },
  {
    slug: "diabetes-prediction-system",
    index: "03",
    title: "Diabetes Prediction System",
    tagline: "Fast ML risk-screening web application powered by cleaned clinical feature pipelines.",
    category: "AI / ML · Data Science",
    status: "Live",
    year: "2024",
    visualTheme: "diabetes",
    overview:
      "An interactive machine learning web application that estimates diabetes risk in seconds from standard health indicators, built to make preliminary screening accessible and intuitive.",
    problem:
      "Early diabetes screening often gets delayed because clinical visits feel time-consuming or inaccessible. People need a simple, educational tool to visualize how core health metrics relate to risk.",
    solution:
      "A Python ML pipeline preprocesses and evaluates structured clinical inputs using Scikit-learn, wrapped in a responsive Streamlit interface for immediate, transparent predictions.",
    architecture: {
      summary:
        "A lightweight, reproducible ML pipeline paired with a fast interactive web frontend for real-time inference.",
      layers: [
        {
          label: "Data & Feature Pipeline",
          tech: ["Python", "Pandas", "NumPy"],
          detail: "Missing-value handling, outlier inspection, scaling, and train/test validation splits.",
        },
        {
          label: "Modeling Layer",
          tech: ["Scikit-learn"],
          detail: "Classifier benchmarking, hyperparameter tuning, and metric evaluation prioritizing clean generalization.",
        },
        {
          label: "Interactive App",
          tech: ["Streamlit"],
          detail: "Accessible input controls delivering instant risk estimation and clear contextual output.",
        },
      ],
    },
    contribution: [
      "Cleaned, explored, and engineered features from the tabular health dataset using Pandas and NumPy.",
      "Trained and benchmarked classification models in Scikit-learn, selecting stability over unnecessary complexity.",
      "Deployed an interactive Streamlit web interface enabling instant user-driven inference.",
    ],
    keyTakeaway:
      "Feature engineering and clean data beat raw model complexity — a well-prepared dataset consistently outperformed deeper architectures.",
    screenshots: [
      {
        title: "Risk Assessment Input Panel",
        caption: "Replace with live Streamlit app screenshot.",
        aspect: "wide",
      },
      {
        title: "Prediction Output & Insights",
        caption: "Replace with live prediction result screen.",
        aspect: "tall",
      },
    ],
    tech: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
    metrics: [
      { label: "Domain", value: "Health ML" },
      { label: "Interface", value: "Streamlit App" },
      { label: "Status", value: "Live" },
    ],
    githubUrl: "https://github.com/mrincredibletx",
  },
  {
    slug: "rakesh-portfolio-2026",
    index: "04",
    title: "Personal Brand Platform",
    tagline: "Obsidian editorial portfolio engineered for Technology × Leadership × Execution.",
    category: "Design Engineering · Web",
    status: "Live",
    year: "2026",
    visualTheme: "portfolio",
    overview:
      "A bespoke personal website designed to present engineering depth, research, community leadership, and large-scale hackathon execution like a modern technology professional — not a static resume PDF.",
    problem:
      "Generic templates force developers to pick between looking technical or showcasing leadership. They flatten large-scale event impact and bury project architecture behind bare GitHub links.",
    solution:
      "Built on an obsidian editorial design system with oversized typography, dual dark/light themes, static-exported case-study routes, scroll-triggered timelines, and a full-screen event lightbox.",
    architecture: {
      summary:
        "Statically exported Next.js App Router application with typed content schemas, custom CSS theme variables, and zero-jank Framer Motion choreography.",
      layers: [
        {
          label: "Framework & Routing",
          tech: ["Next.js", "TypeScript", "Static Export"],
          detail: "App Router pages with pre-rendered dynamic case-study routes via generateStaticParams.",
        },
        {
          label: "Design System",
          tech: ["Tailwind CSS v4", "CSS Tokens", "Space Grotesk"],
          detail: "Dual-theme semantic variables (Obsidian Dark & Warm Ivory Light) with subtle film grain and thin hairline grids.",
        },
        {
          label: "Motion & Media",
          tech: ["Framer Motion", "Lightbox Gallery"],
          detail: "Restrained editorial reveals, scroll-linked timeline progress, animated counters, and full-screen photo inspection.",
        },
      ],
    },
    contribution: [
      "Defined the Technology × Leadership × Execution information architecture across eight distinct sections.",
      "Engineered responsive dark/light theming, custom case-study routes, and reusable visual components.",
      "Integrated dynamic basePath handling for seamless deployment on both Vercel and GitHub Pages.",
    ],
    keyTakeaway:
      "Restraint creates luxury — strong typography, real photographs, and intentional motion outperform cluttered effects every time.",
    screenshots: [
      {
        title: "Editorial Hero & Pillars",
        caption: "The current home view combining positioning, portrait, and identity cards.",
        aspect: "wide",
      },
      {
        title: "Case Study Architecture View",
        caption: "Structured 7-part engineering breakdown for every project.",
        aspect: "tall",
      },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    metrics: [
      { label: "Themes", value: "Dark + Light" },
      { label: "Routing", value: "Static Case Studies" },
      { label: "Edition", value: "2026" },
    ],
    githubUrl: "https://github.com/mrincredibletx/portfolio",
    liveUrl: "/",
  },
];

export const ACEHACK_STATS = [
  { value: 5000, suffix: "+", label: "Registrations", display: "5,000+" },
  { value: 500, suffix: "+", label: "Hackers", display: "500+" },
  { value: 150, suffix: "+", label: "Teams", display: "150+" },
  { value: 105, suffix: "+", label: "Cities", display: "105+" },
  { value: 3, suffix: "+", label: "Countries", display: "3+" },
];

export const IMPACT_GALLERY: GalleryPhoto[] = [
  {
    src: "/about-cinematic-bg.jpeg",
    alt: "Addressing a packed auditorium at UEM Jaipur",
    title: "Packed Auditorium Session",
    caption: "Addressing 200+ students and builders during a flagship campus event at UEM Jaipur.",
    tag: "Keynote · UEM Jaipur",
  },
  {
    src: "/speaking-podium.jpeg",
    alt: "Speaking at the podium during a technical event",
    title: "On the Podium",
    caption: "Leading discussions, announcements, and developer community sessions.",
    tag: "Public Speaking",
  },
  {
    src: "/about-speaking.jpeg",
    alt: "Rakesh smiling with a microphone while engaging the crowd",
    title: "AceHack 5.0 Moments",
    caption: "Engaging hackers, mentors, and student teams on the floor.",
    tag: "AceHack 5.0",
  },
  {
    src: "/working-desk.jpeg",
    alt: "Behind the scenes coordinating operations on a laptop",
    title: "Behind the Scenes",
    caption: "Late-night event planning, partner coordination, and live operations.",
    tag: "Operations",
  },
];

export const OTHER_INITIATIVES = [
  {
    title: "HackUEM",
    badge: "350+ Students · 12 Winners",
    meta: "Internal University Hackathon",
    desc: "Contributed to organizing internal university hackathon editions, including the high-energy 12-hour sprint bringing 350+ students together to build and ship real solutions.",
  },
  {
    title: "Rajasthan Police Cyber Security Hackathon 2026",
    badge: "38 Teams · CTF Environment",
    meta: "National-Level Event · Guidance & Support",
    desc: "Contributed guidance and operational support for the national-level cybersecurity hackathon featuring 38 competing teams and a live CTF environment.",
  },
  {
    title: "Google Cloud Arcade",
    badge: "3x Facilitator",
    meta: "Cloud Learning Cohorts",
    desc: "Facilitated multiple hands-on learning cohorts guiding students through Google Cloud fundamentals, lab tracks, and peer problem-solving.",
  },
  {
    title: "ACM & GDG Communities",
    badge: "200+ Students Impacted",
    meta: "Developer Ecosystem",
    desc: "Ran developer meetups, technical workshops, and hands-on sessions across ACM UEMJ and GDG UEM Jaipur to grow practical builder culture.",
  },
];

export const ECOSYSTEM = {
  eventPartners: [
    "MLH",
    "Algorand Bharat",
    "GitHub",
    "Vercel",
    "Vultr",
  ],
  platformsWorkedWith: [
    "Google",
    "Gemini",
    "Microsoft",
    "Google Cloud",
    "AWS",
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ieee-fpga",
    category: "Research",
    title: "Intelligent FPGA-Based Vehicle Accident Reporting System",
    issuer: "IEEE Xplore · Presented at NIT Jalandhar",
    year: "Published",
    description:
      "Co-authored research publication exploring FPGA-based intelligent vehicle accident detection and automated reporting. Exact DOI and author citation ready to attach.",
    proofLabel: "Publication Record",
    highlight: "IEEE Xplore Co-Author",
  },
  {
    id: "academic-uem",
    category: "Academic",
    title: "University Academic Distinction",
    issuer: "UEM Jaipur & RBSE",
    year: "2021 – 2026",
    description:
      "Consistent academic excellence: 9.48 CGPA in B.Tech CSE, first-year second-rank recognition at UEM Jaipur, 96% in RBSE Class 12 (Science), and 95% in RBSE Class 10.",
    proofLabel: "Academic Transcript",
    highlight: "9.48 CGPA · Rank 2 (Yr 1)",
  },
  {
    id: "nptel-python-ds",
    category: "Certification",
    title: "NPTEL Certifications",
    issuer: "IIT / SWAYAM — NPTEL",
    year: "Certified",
    description:
      "Completed three NPTEL courses: Joy of Computing using Python, Python for Data Science, and Developing Soft Skills. Ready for score/grade badge attachment.",
    proofLabel: "3 NPTEL Certificates",
    highlight: "Python · Data Science",
  },
  {
    id: "acehack-leadership",
    category: "Community",
    title: "AceHack 5.0 — First MLH-Partner Hackathon in Rajasthan",
    issuer: "UEM Jaipur × MLH Ecosystem",
    year: "2025 – 2026",
    description:
      "Helped lead Rajasthan's first MLH-partner student hackathon, uniting 5,000+ registrations, 500+ hackers, 150+ teams, and builders from 105+ cities across 3+ countries.",
    proofLabel: "Event Impact Proof",
    highlight: "5,000+ Registrations",
    image: "/about-cinematic-bg.jpeg",
  },
  {
    id: "ux-cambridge",
    category: "Certification",
    title: "Foundations of UX Design & Linguaskill Business",
    issuer: "Coursera (Google) · Cambridge",
    year: "Certified",
    description:
      "Cross-disciplinary credentials covering human-centered UX foundations and professional business communication.",
    proofLabel: "Verified Credentials",
    highlight: "UX · Business Comm",
  },
  {
    id: "rp-cyber-2026",
    category: "Community",
    title: "Rajasthan Police Cyber Security Hackathon 2026",
    issuer: "National-Level Event · CTF",
    year: "2026",
    description:
      "Provided guidance and support during the national-level cybersecurity hackathon hosting 38 competing teams in a dedicated CTF environment.",
    proofLabel: "Event Contribution",
    highlight: "38 Teams · CTF",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    area: "Languages",
    description: "Core programming languages for systems, web, and ML.",
    items: [
      { name: "Python", tip: "Primary language for AI/ML, FastAPI & scripting" },
      { name: "Java", tip: "DSA & object-oriented coursework" },
      { name: "JavaScript", tip: "ES6+, async patterns & interactive UI" },
      { name: "TypeScript", tip: "Typed React & Next.js applications" },
      { name: "SQL", tip: "Relational queries & schema design" },
      { name: "C", tip: "Systems programming fundamentals" },
    ],
  },
  {
    area: "Frontend",
    description: "Interactive interfaces with crisp editorial hierarchy.",
    items: [
      { name: "React", tip: "Component architecture & Web3 UI" },
      { name: "Next.js", tip: "App Router & static export portfolios" },
      { name: "Tailwind CSS", tip: "Design tokens & responsive layouts" },
    ],
  },
  {
    area: "Backend",
    description: "Modular APIs and typed Python web services.",
    items: [
      { name: "FastAPI", tip: "Modular REST APIs & workflow backends" },
      { name: "Flask", tip: "Lightweight Python API services" },
    ],
  },
  {
    area: "AI & ML",
    description: "Data pipelines, predictive modeling, and LLM apps.",
    items: [
      { name: "Machine Learning", tip: "Supervised learning & model evaluation" },
      { name: "Data Science", tip: "Cleaning, exploration & visualization" },
      { name: "Gemini API", tip: "AI-assisted advisory & LLM integration" },
      { name: "LLMs", tip: "Prompt design & applied workflows" },
      { name: "Scikit-learn", tip: "Used in Diabetes Prediction System" },
      { name: "Pandas / NumPy", tip: "Feature pipelines & numerical computing" },
    ],
  },
  {
    area: "Cloud & Tools",
    description: "Developer workflow, cloud platforms, and API testing.",
    items: [
      { name: "Google Cloud", tip: "3x Google Cloud Arcade Facilitator" },
      { name: "AWS", tip: "Cloud Foundations certified — EC2, S3, IAM" },
      { name: "Git", tip: "Branching, PRs & collaborative repos" },
      { name: "GitHub", tip: "Actions, Pages & open-source workflows" },
      { name: "Postman", tip: "API testing & endpoint validation" },
      { name: "Figma", tip: "UI/UX wireframing & design systems" },
    ],
  },
  {
    area: "Emerging Tech",
    description: "Modern AI architectures and protocol-driven workflows.",
    items: [
      { name: "Agentic AI", tip: "Tool-using multi-step AI workflows" },
      { name: "MCP", tip: "Model Context Protocol integrations" },
      { name: "Generative AI", tip: "Applied GenAI prototyping & UX" },
    ],
  },
  {
    area: "CS Fundamentals",
    description: "Strong core engineering foundations beyond frameworks.",
    items: [
      { name: "DSA", tip: "Active problem-solving on LeetCode & HackerRank" },
      { name: "OOP", tip: "Design patterns & SOLID principles" },
      { name: "DBMS", tip: "Normalization, ER models & SQL tuning" },
      { name: "OS", tip: "Scheduling, concurrency & memory" },
      { name: "CN", tip: "OSI/TCP-IP & networking basics" },
    ],
  },
  {
    area: "Leadership",
    description: "Scaling student chapters and multi-city tech events.",
    items: [
      { name: "Team Management", tip: "Leading ACM, GDG & hackathon teams" },
      { name: "Event Operations", tip: "5,000+ registration flagship execution" },
      { name: "Partnerships", tip: "Sponsor & ecosystem coordination" },
      { name: "Public Speaking", tip: "Keynotes, workshops & 200+ audiences" },
      { name: "Community Building", tip: "Growing student developer ecosystems" },
    ],
  },
];

export const BEYOND_TECH = [
  "Leading and coordinating teams.",
  "Public speaking and presenting ideas.",
  "Negotiation and partner communication.",
  "Event strategy and execution.",
  "Problem-solving under deadlines.",
];
