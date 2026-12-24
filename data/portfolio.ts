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
  visualTheme: "farmflow" | "monitoring" | "jury" | "diabetes" | "portfolio";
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
  phone: "+91 9887103068",
  github: "https://github.com/mrincredibletx",
  linkedin: "https://www.linkedin.com/in/rakesh-bangra-706b41286",
  linkedinStats: {
    impressions: 165121,
    followers: "4K+",
  },
  resume:
    "https://drive.google.com/file/d/1k0PclNwKItt6miyHDZ3nuqAsOvVDWmGH/view?usp=sharing",
  rotatingRoles: [
    "AI/ML & Computer Vision Builder",
    "Community Builder",
    "7× Hackathon Organizer",
    "Full-Stack Engineer",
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
    { label: "CGPA", value: "9.48", note: "B.Tech CSE (AI/ML) · UEM Jaipur" },
    { label: "Registrations", value: "5K+", note: "AceHack 5.0 edition" },
    { label: "Hackathons", value: "7+", note: "Organized end-to-end" },
    { label: "Students Reached", value: "500+", note: "Communities & events" },
  ],
  education: [
    {
      degree: "B.Tech — Computer Science & Engineering (AI/ML)",
      institution: "University of Engineering & Management, Jaipur",
      duration: "Jul 2023 – May 2027",
      score: "9.48 / 10 CGPA",
    },
    {
      degree: "Senior Secondary (12th Science)",
      institution: "Rajasthan Board of Secondary Education",
      duration: "Mar 2023",
      score: "96%",
    },
    {
      degree: "Secondary (10th)",
      institution: "Rajasthan Board of Secondary Education",
      duration: "Mar 2021",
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
    role: "Former Head of Graphics",
    org: "TSS UEMJ",
    desc: "Contributed to event branding, visual identity, and digital communications across technical society initiatives.",
  },
  {
    role: "Former Head of Graphics",
    org: "GDG UEMJ",
    desc: "Designed campaign creatives, visual assets, and branding for campus developer events and workshops.",
  },
];

export const VIRTUAL_PROGRAMS: VirtualProgram[] = [
  {
    role: "AI-Powered Cloud Engineer Virtual Internship",
    org: "EduSkills Foundation",
    period: "Jan 2026 – Mar 2026 (Remote)",
    desc: "Hands-on with AI services on AWS — model deployment, inference endpoints, and cloud-native ML workflows.",
    tags: ["AWS", "AI/ML"],
  },
  {
    role: "AWS Cloud Virtual Internship",
    org: "EduSkills Foundation",
    period: "Oct 2025 – Dec 2025 (Remote)",
    desc: "EC2 provisioning, S3 storage, IAM policies, and core cloud architecture design.",
    tags: ["AWS", "Cloud Architecture"],
  },
  {
    role: "Google AI-ML Virtual Internship",
    org: "EduSkills Foundation",
    period: "Jul 2025 – Sep 2025 (Remote)",
    desc: "Supervised learning models, preprocessing pipelines, and evaluation using TensorFlow fundamentals.",
    tags: ["TensorFlow", "ML"],
  },
  {
    role: "PaloAlto Cybersecurity Virtual Internship",
    org: "EduSkills Foundation",
    period: "Apr 2025 – Jun 2025 (Remote)",
    desc: "Threat modeling, penetration testing concepts, and network security fundamentals.",
    tags: ["Cybersecurity", "Networks"],
  },
  {
    role: "AWS Data Engineering Virtual Internship",
    org: "EduSkills Foundation",
    period: "Jan 2025 – Mar 2025 (Remote)",
    desc: "ETL pipeline concepts and data transformation workflows on AWS.",
    tags: ["ETL", "Data Pipelines"],
  },
  {
    role: "AWS Cloud Virtual Internship",
    org: "EduSkills Foundation",
    period: "Oct 2024 – Dec 2024 (Remote)",
    desc: "Core AWS services, cloud economics, and foundational architecture principles.",
    tags: ["AWS", "EC2", "S3"],
  },
  {
    role: "Embedded System Developer Virtual Internship",
    org: "EduSkills Foundation",
    period: "Jul 2024 – Sep 2024 (Remote)",
    desc: "Introduction to embedded system design and connected IoT fundamentals.",
    tags: ["Embedded", "IoT"],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "farmflow",
    index: "01",
    title: "FarmFlow",
    tagline:
      "Full-stack geospatial platform for agricultural drainage, terrain elevation analysis, and precision land grading.",
    category: "Flagship · Geospatial & Full-Stack",
    status: "Flagship",
    year: "2026",
    featured: true,
    visualTheme: "farmflow",
    overview:
      "FarmFlow is my flagship engineering project — a full-stack geospatial application built for farm mapping, terrain and elevation analysis, and precision land grading support.",
    problem:
      "Poor field drainage and uneven terrain cause water accumulation, crop stress, and inefficient irrigation. Most student agri-tech apps stop at simple CRUD logs without giving farmers or planners actual spatial terrain insight.",
    solution:
      "FarmFlow processes spatial elevation datasets with NumPy and FastAPI on the backend and renders interactive map visualizations in Next.js, TypeScript, and Leaflet — surfacing water-accumulation zones and actionable drainage recommendations.",
    architecture: {
      summary:
        "Decoupled geospatial stack pairing numerical terrain computation in Python with an interactive browser-based mapping client.",
      layers: [
        {
          label: "Interactive Map Client",
          tech: ["Next.js", "TypeScript", "Leaflet"],
          detail:
            "Interactive farm mapping canvas rendering terrain layers, elevation overlays, and water-accumulation highlights.",
        },
        {
          label: "Geospatial API Layer",
          tech: ["FastAPI", "Python", "REST APIs"],
          detail:
            "Typed endpoints serving processed spatial tiles, elevation queries, and land-grading analysis payloads.",
        },
        {
          label: "Terrain & Elevation Processing",
          tech: ["NumPy", "Geospatial Analysis"],
          detail:
            "Numerical array pipelines analyzing elevation gradients, depression/accumulation zones, and drainage flow guidance.",
        },
      ],
    },
    contribution: [
      "Developed the full-stack geospatial application spanning farm mapping, terrain/elevation analysis, and precision land grading support.",
      "Built spatial dataset processing pipelines with NumPy and exposed clean analytical endpoints through FastAPI.",
      "Rendered interactive map visualizations using Next.js, TypeScript, and Leaflet to highlight water-accumulation areas and drainage recommendations.",
    ],
    keyTakeaway:
      "Combining numerical geospatial processing with intuitive interactive mapping turns complex terrain datasets into decisions anyone in the field can actually act on.",
    screenshots: [
      {
        title: "Interactive Farm Map & Elevation View",
        caption: "Replace with live FarmFlow Leaflet map screenshot before publishing.",
        aspect: "wide",
      },
      {
        title: "Water-Accumulation Analysis",
        caption: "Replace with real elevation/accumulation heatmap screen.",
        aspect: "tall",
      },
      {
        title: "Drainage & Grading Recommendations",
        caption: "Replace with real grading recommendation view.",
        aspect: "tall",
      },
    ],
    tech: ["Python", "FastAPI", "Next.js", "TypeScript", "Leaflet", "NumPy"],
    metrics: [
      { label: "Domain", value: "Geospatial AgriTech" },
      { label: "Stack", value: "FastAPI · Next.js · Leaflet" },
      { label: "Tier", value: "Flagship Case Study" },
    ],
    githubUrl: "https://github.com/mrincredibletx",
  },
  {
    slug: "ai-university-monitoring",
    index: "02",
    title: "AI-Powered University Monitoring & Attendance System",
    tagline:
      "End-to-end computer vision pipeline for automated student identification, attendance tracking, and classroom analytics.",
    category: "Computer Vision · ML",
    status: "Live",
    year: "2025",
    visualTheme: "monitoring",
    overview:
      "An end-to-end computer vision monitoring system automating student identification, attendance logging, and classroom oversight through a SQL-backed Flask analytics dashboard.",
    problem:
      "Manual roll-call attendance consumes valuable classroom time and lacks structured analytics or real-time monitoring visibility across university sessions.",
    solution:
      "Combines OpenCV frame capture, image preprocessing, face encoding, and recognition workflows with a SQL database and a Flask web dashboard for live attendance management and reporting.",
    architecture: {
      summary:
        "Modular computer vision pipeline feeding structured recognition events into a relational backend and analytics UI.",
      layers: [
        {
          label: "Computer Vision Pipeline",
          tech: ["Python", "OpenCV", "Face Recognition"],
          detail:
            "Real-time frame capture, preprocessing, facial encoding, and automated identity matching.",
        },
        {
          label: "Recognition & ML Layer",
          tech: ["Machine Learning", "Image Preprocessing"],
          detail:
            "Reliable identification workflows balancing frame speed and recognition accuracy across classroom lighting.",
        },
        {
          label: "Database & Analytics Dashboard",
          tech: ["SQL", "Flask"],
          detail:
            "Persistent attendance logs, student records, and an interactive Flask dashboard for management and analytics.",
        },
      ],
    },
    contribution: [
      "Engineered the end-to-end computer vision pipeline for automated student identification, attendance tracking, and classroom monitoring using Python, OpenCV, and face recognition.",
      "Integrated frame capture, image preprocessing, encoding, and recognition workflows with a SQL-backed database.",
      "Built the Flask dashboard for structured attendance management and analytics reporting.",
    ],
    keyTakeaway:
      "Real-world computer vision reliability depends as much on clean preprocessing and data integration as on the recognition model itself.",
    screenshots: [
      {
        title: "Live Recognition Feed",
        caption: "Replace with real OpenCV classroom recognition capture.",
        aspect: "wide",
      },
      {
        title: "Flask Attendance Dashboard",
        caption: "Replace with real SQL-backed analytics dashboard screen.",
        aspect: "tall",
      },
    ],
    tech: ["Python", "OpenCV", "Face Recognition", "Machine Learning", "SQL", "Flask"],
    metrics: [
      { label: "Domain", value: "Computer Vision" },
      { label: "Backend", value: "Flask · SQL" },
      { label: "Focus", value: "Automated Attendance" },
    ],
    githubUrl: "https://github.com/mrincredibletx",
  },
  {
    slug: "blockchain-jury-system",
    index: "03",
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
    index: "04",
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
    index: "05",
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
    id: "ieee-fpga-eaic",
    category: "Research",
    title: "An Intelligent FPGA-Based Vehicle Accident Reporting System for Real-Time Emergency Response",
    issuer: "EAIC 2025 · NIT Jalandhar",
    year: "2025",
    description:
      "Published in The 2025 International Conference on Electronics, AI and Computing (EAIC), NIT Jalandhar. Real-time emergency response architecture accelerated on FPGA hardware.",
    proofLabel: "Published Paper",
    highlight: "EAIC 2025 · NIT Jalandhar",
  },
  {
    id: "ieee-tp53-emergin",
    category: "Research",
    title: "A CAM-Based Hamming-Distance FPGA Accelerator for TP53 Mutation Detection",
    issuer: "3rd IEEE EmergIN' 2027 · NIET Greater Noida",
    year: "2027",
    description:
      "Accepted / publishing in the 3rd IEEE International Conference (EmergIN' 2027), NIET Greater Noida — exploring hardware-accelerated CAM Hamming-distance computation for TP53 mutation detection.",
    proofLabel: "IEEE Publication",
    highlight: "IEEE EmergIN' 2027",
  },
  {
    id: "academic-uem",
    category: "Academic",
    title: "University Academic Distinction",
    issuer: "UEM Jaipur & RBSE",
    year: "2021 – 2027",
    description:
      "Consistent academic excellence: 9.48 / 10 CGPA in B.Tech CSE (AI/ML), first-year second-rank recognition at UEM Jaipur, 96% in RBSE Class 12 (Science), and 95% in RBSE Class 10.",
    proofLabel: "Academic Transcript",
    highlight: "9.48 CGPA · Rank 2 (Yr 1)",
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
    id: "nptel-certs",
    category: "Certification",
    title: "NPTEL Certifications",
    issuer: "IIT / SWAYAM — NPTEL",
    year: "Certified",
    description:
      "The Joy of Computing Using Python, Python For Data Science, and Developing Soft Skills and Personality.",
    proofLabel: "3 NPTEL Certificates",
    highlight: "Python · Data Science",
  },
  {
    id: "ux-cambridge",
    category: "Certification",
    title: "Foundations of UX Design & Linguaskill Business",
    issuer: "Coursera · Cambridge University",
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
      { name: "Python", tip: "Primary language for AI/ML, Computer Vision, FastAPI & scripting" },
      { name: "Java", tip: "DSA & object-oriented coursework" },
      { name: "SQL", tip: "Relational queries & attendance/project databases" },
      { name: "C", tip: "Systems programming fundamentals" },
      { name: "TypeScript", tip: "Typed Next.js & geospatial frontend apps" },
      { name: "JavaScript", tip: "ES6+, async patterns & interactive UI" },
    ],
  },
  {
    area: "Computer Vision",
    description: "Real-time frame processing and automated monitoring.",
    items: [
      { name: "OpenCV", tip: "Used in AI-Powered University Monitoring System" },
      { name: "Face Recognition", tip: "Automated student identification & tracking" },
      { name: "Image Preprocessing", tip: "Frame capture & pipeline conditioning" },
      { name: "Image-Based Monitoring", tip: "End-to-end classroom analytics workflow" },
    ],
  },
  {
    area: "ML & AI",
    description: "Predictive modeling, data workflows, and LLM apps.",
    items: [
      { name: "Machine Learning", tip: "Supervised learning & model pipelines" },
      { name: "Deep Learning", tip: "Neural network & TensorFlow/PyTorch fundamentals" },
      { name: "Data Preprocessing", tip: "Cleaning, encoding & transformation" },
      { name: "Feature Engineering", tip: "Signal extraction for tabular & vision data" },
      { name: "Model Evaluation", tip: "Metrics, validation & tuning" },
      { name: "EDA", tip: "Exploratory Data Analysis & insights" },
    ],
  },
  {
    area: "Libraries & Frameworks",
    description: "Full-stack web, geospatial, and ML engineering stack.",
    items: [
      { name: "Next.js", tip: "FarmFlow frontend & this portfolio" },
      { name: "FastAPI", tip: "FarmFlow geospatial processing backend" },
      { name: "Flask", tip: "Attendance system analytics dashboard" },
      { name: "Leaflet", tip: "Interactive terrain & farm map visualizations" },
      { name: "NumPy / Pandas", tip: "Spatial elevation & dataset computation" },
      { name: "Scikit-learn", tip: "Diabetes Prediction System modeling" },
      { name: "TensorFlow / PyTorch", tip: "Deep learning experimentation" },
      { name: "Matplotlib", tip: "Data & evaluation visualizations" },
    ],
  },
  {
    area: "Tools & Cloud",
    description: "Developer environments, geospatial tools, and cloud.",
    items: [
      { name: "Git / GitHub", tip: "Version control, Actions & open source" },
      { name: "Google Cloud", tip: "3x Google Cloud Arcade Facilitator" },
      { name: "AWS", tip: "Virtual internships across EC2, S3, IAM & AI" },
      { name: "Geospatial Analysis", tip: "Elevation, drainage & land grading in FarmFlow" },
      { name: "Google Colab / Jupyter", tip: "Interactive ML notebooks" },
      { name: "VS Code", tip: "Primary development environment" },
      { name: "MATLAB", tip: "Academic engineering coursework" },
    ],
  },
  {
    area: "Emerging Tech",
    description: "Next-generation AI workflows and developer tooling.",
    items: [
      { name: "Generative AI", tip: "LLM-powered apps & rapid prototyping" },
      { name: "Gemini API", tip: "Applied AI integration & prompting" },
      { name: "Agentic AI", tip: "Multi-step tool-using AI systems" },
      { name: "MCP", tip: "Model Context Protocol workflows" },
    ],
  },
  {
    area: "Core CS",
    description: "Strong theoretical foundations beyond frameworks.",
    items: [
      { name: "DSA", tip: "Algorithms & data structures problem-solving" },
      { name: "OOP", tip: "Modular design principles" },
      { name: "DBMS", tip: "ER modeling, normalization & SQL" },
      { name: "Operating Systems", tip: "Scheduling, concurrency & memory" },
      { name: "Computer Networks", tip: "OSI/TCP-IP & protocol fundamentals" },
      { name: "Statistics & Probability", tip: "Mathematical core for ML & EDA" },
    ],
  },
  {
    area: "Design Tools",
    description: "Visual communication and community event branding.",
    items: [
      { name: "Figma", tip: "UI/UX wireframes & layout systems" },
      { name: "Illustrator", tip: "Vector graphics for tech societies" },
      { name: "Inkscape", tip: "Open-source vector editing" },
      { name: "Canva", tip: "Rapid event posters & branding assets" },
    ],
  },
  {
    area: "Soft Skills & Leadership",
    description: "Executing teams, partnerships, and flagship events.",
    items: [
      { name: "Leadership", tip: "ACM Chair · GDG Lead · AceHack 5.0" },
      { name: "Problem-Solving", tip: "Engineering & live event operations" },
      { name: "Critical Thinking", tip: "Structured decision-making under constraints" },
      { name: "Communication", tip: "Keynotes, mentoring & partner outreach" },
      { name: "Teamwork", tip: "Cross-functional hackathon execution" },
      { name: "Time Management", tip: "Balancing 9.48 CGPA with 27+ events" },
      { name: "Attention to Detail", tip: "Quality across code, design & logistics" },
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
