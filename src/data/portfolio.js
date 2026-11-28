// Single source of truth for every piece of content on the site.
// Edit here — components only render what they receive.

export const profile = {
  name: "Abdul Hadi",
  role: "MERN Stack Developer & AI Engineer",
  location: "DHA Multan, Pakistan",
  email: "abdulhadi86411@gmail.com",
  phone: "+92 312 652 6771",
  phoneHref: "tel:+923126526771",
  github: "https://github.com/Abdulhaadi123",
  linkedin: "https://www.linkedin.com/in/abdul-hadi-6b2162247/",
  cv: "/Abdul-Hadi-CV.pdf",
  education: {
    degree: "BS Computer Science",
    school: "PMAS Arid University, Rawalpindi",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Apps", href: "#apps" },
];

export const heroStats = [
  { value: "3+", label: "Years shipping" },
  { value: "20+", label: "Projects delivered" },
  { value: "10", label: "Apps in the stores" },
];

// The six layers of the stack. While the visitor scrolls the hero, the voxel sculpture
// morphs into `model` for each layer; `color` is the accent used for that layer in the UI.
export const layers = [
  {
    id: "frontend",
    model: "Interface",
    color: "#3ba3e0",
    title: "Frontend",
    heading: "Interfaces that feel instant",
    description:
      "Responsive, accessible UIs in React and Next.js — typed, component-driven and tuned for speed on every screen.",
    chips: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "React Query"],
    shipped: ["WoodWard", "Precision Grading"],
  },
  {
    id: "backend",
    model: "Server stack",
    color: "#73c94a",
    title: "Backend & APIs",
    heading: "APIs built to carry load",
    description:
      "Secure RESTful services in Node.js and Express — authentication, real-time events, push notifications and scheduled jobs.",
    chips: ["Node.js", "Express.js", "REST APIs", "Socket.io", "JWT · OAuth", "Cron jobs"],
    shipped: ["Companion", "World Link"],
  },
  {
    id: "data",
    model: "Data store",
    color: "#8a97d6",
    title: "Databases",
    heading: "Data that stays consistent",
    description:
      "Schema design and optimised queries across document, relational and vector stores.",
    chips: ["MongoDB", "PostgreSQL", "MySQL", "Supabase", "Qdrant"],
    shipped: ["Precision Grading", "Companion"],
  },
  {
    id: "ai",
    model: "Neural core",
    color: "#ff6b45",
    title: "Generative AI",
    heading: "AI that works in production",
    description:
      "RAG pipelines, AI agents and real-time speech AI, wired into deterministic business logic instead of bolted on.",
    chips: ["OpenAI", "LangChain", "RAG pipelines", "Vector databases", "AI agents", "Deepgram"],
    shipped: ["Cordial-AI", "AI Voice Outreach"],
  },
  {
    id: "mobile",
    model: "Mobile device",
    color: "#2cc7bd",
    title: "Mobile",
    heading: "Apps people download",
    description:
      "Ten production apps live on the App Store and Google Play, backed by APIs, push notifications and real-time sync.",
    chips: ["App Store", "Google Play", "Firebase FCM", "OTP · Social auth", "Real-time sync"],
    shipped: ["Ask Mama AI", "Eval Pro AI"],
  },
  {
    id: "cloud",
    model: "Integration hub",
    color: "#f0b43c",
    title: "Integrations",
    heading: "Integrations, end to end",
    description:
      "Payments, voice, messaging and notifications connected cleanly — Stripe billing, Twilio media streams and WebSockets.",
    chips: ["Stripe", "Twilio", "OpenAI Realtime", "WebSockets", "Firebase"],
    shipped: ["WoodWard", "AI Voice Outreach"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    color: "#1f86c3",
    skills: [
      { name: "JavaScript", level: 93 },
      { name: "React.js", level: 92 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Redux", level: 82 },
    ],
  },
  {
    title: "Backend & Database",
    color: "#5fb33a",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "MongoDB", level: 88 },
      { name: "Socket.io", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 78 },
    ],
  },
  {
    title: "Generative AI",
    color: "#d9482b",
    skills: [
      { name: "LLM Integration", level: 88 },
      { name: "Prompt Engineering", level: 87 },
      { name: "RAG Pipelines", level: 85 },
      { name: "Firebase FCM", level: 85 },
      { name: "Vector Databases", level: 82 },
      { name: "AI Agents", level: 80 },
    ],
  },
];

export const competencies = [
  "RAG Pipelines", "Vector Databases", "AI Agents", "Speech AI Integration",
  "Prompt Engineering", "JWT Authentication", "Stripe Integration", "Firebase FCM",
  "Socket.io Real-time", "RESTful API Design", "SaaS Platforms", "Twilio Media Streams",
  "OpenAI API", "LangChain", "Cron Job Automation", "OAuth 2.0",
];

export const experiences = [
  {
    title: "MERN Stack Developer",
    company: "Sparkix Technologies",
    location: "Pakistan",
    period: "Sep 2025 – Present",
    current: true,
    points: [
      "Develop and maintain scalable full-stack applications with MongoDB, Express.js, React.js and Node.js.",
      "Build responsive UIs with React and Tailwind CSS and design secure RESTful APIs for seamless integration.",
      "Ship real-time features with Socket.io and Firebase Cloud Messaging; automate tasks with cron jobs.",
      "Optimise performance and keep the codebase clean while shipping with cross-functional teams.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "ClickTake Technologies",
    location: "Pakistan",
    period: "Jul 2025 – Aug 2025",
    points: [
      "Designed and maintained scalable web apps across a React.js front end and a Node.js / Express.js back end.",
      "Ensured seamless integration between user interfaces and server-side logic.",
      "Managed relational databases and wrote optimised SQL for retrieval, storage and performance tuning.",
      "Delivered secure, high-quality solutions aligned with business goals.",
    ],
  },
  {
    title: "Software Developer",
    company: "Softwise Solution",
    location: "Pakistan",
    period: "Jan 2024 – Dec 2024",
    points: [
      "Designed and optimised interactive UI components with React, HTML and CSS for responsive experiences.",
      "Built backends with MongoDB, Express.js and Node.js, integrating APIs and managing data efficiently.",
    ],
  },
];

export const projects = [
  {
    title: "Cordial-AI",
    category: "AI Platform",
    layer: "ai",
    description:
      "Clinical AI documentation & compliance platform automating transcription, CPT/ICD-10 code recommendation and CMS compliance auditing with Deepgram, OpenAI GPT and a LangChain-Qdrant RAG pipeline.",
    technologies: ["React", "Python Flask", "Deepgram", "OpenAI GPT", "LangChain", "Qdrant"],
    link: "https://www.app.cordialhealthpc.com/",
  },
  {
    title: "WoodWard",
    category: "AI SaaS",
    layer: "frontend",
    description:
      "AI sales-coaching SaaS with multi-role dashboards for admins, coaches and reps — AI call simulation, playbooks, Stripe billing and performance analytics.",
    technologies: ["Next.js", "React", "TypeScript", "Stripe", "React Query", "Tailwind CSS"],
    link: "https://www.outboundprospecting.ai/",
  },
  {
    title: "AI Voice Outreach & Screening",
    category: "AI System",
    layer: "cloud",
    description:
      "Multi-tenant platform streaming low-latency AI phone calls between Twilio Media Streams and the OpenAI Realtime API over WebSockets, with scheduling and post-call AI analysis.",
    technologies: ["React", "TypeScript", "Node.js", "FastAPI", "Twilio", "OpenAI", "Supabase"],
    link: "https://ai-call-system.netlify.app/",
  },
  {
    title: "Precision Grading",
    category: "Web Application",
    layer: "data",
    description:
      "Professional grading and assessment platform with a high-performance UI and secure backend APIs for grading workflows and data management.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Tailwind CSS"],
    link: "https://precisiongrading.co.uk/",
  },
  {
    title: "Grace AI",
    category: "AI Platform",
    layer: "ai",
    description:
      "AI platform delivering intelligent automation and conversational AI on a modern full-stack architecture built for scale.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "AI Integration", "Tailwind CSS"],
    link: "https://www.graceai.com.au/",
  },
  {
    title: "World Link",
    category: "Web Application",
    layer: "backend",
    description:
      "Full-stack platform built at Sparkix Technologies with real-time connectivity, a scalable backend and a modern responsive UI on the MERN stack and Socket.io.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS"],
    link: "https://world-link.sparkixtech.com/",
  },
  {
    title: "Companion",
    category: "Backend API",
    layer: "backend",
    description:
      "REST API for an AI-powered mobile app — JWT auth, OTP email verification, Google/Apple OAuth, task management, AI chat sessions and FCM push notifications.",
    technologies: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Firebase FCM", "JWT"],
    link: "https://github.com/Abdulhaadi123/companion-backend",
  },
];

export const apps = [
  { title: "Ask Mama AI", tagline: "Your baby care app", image: "/projects/askmama.webp", w: 333, h: 720,
    appStore: "https://apps.apple.com/us/app/askmama-ai/id6450673344",
    playStore: "https://play.google.com/store/apps/details?id=com.renesis.mommy.ai" },
  { title: "Eval Pro AI", tagline: "AI-powered HR chatbot", image: "/projects/evalpro.webp", w: 324, h: 720,
    appStore: "https://apps.apple.com/pk/app/evalpro-ai/id6469349191" },
  { title: "Story Mii", tagline: "AI-generated stories", image: "/projects/storymii.webp", w: 324, h: 720,
    playStore: "https://play.google.com/store/apps/details?id=com.storymii&pcampaignid=web_share" },
  { title: "Beast Mode Soccer+", tagline: "Sports and soccer", image: "/projects/beastmode.webp", w: 720, h: 1280,
    appStore: "https://apps.apple.com/us/app/beast-mode-soccer/id1398275434",
    playStore: "https://play.google.com/store/apps/details?id=com.akkastech.bmsu.bmsu&hl=en&gl=US" },
  { title: "BZNS", tagline: "UAE business app", image: "/projects/bzns.webp", w: 540, h: 720,
    playStore: "https://play.google.com/store/apps/details?id=com.bzns.app" },
  { title: "Azmi", tagline: "UAE business app", image: "/projects/azmi.webp", w: 344, h: 720,
    playStore: "https://play.google.com/store/apps/details?id=com.azmi.app&hl=en&gl=US" },
  { title: "Confidentials Predrinks", tagline: "Buy and redeem vouchers", image: "/projects/predrinks.webp", w: 414, h: 736,
    appStore: "https://apps.apple.com/pk/app/confidentials/id1230985375",
    playStore: "https://play.google.com/store/apps/details?id=com.predrinks.app&hl=en&gl=US" },
  { title: "PreDrinks Scanner", tagline: "Voucher redemption scanner", image: "/projects/predrinks-scanner.webp", w: 414, h: 736,
    appStore: "https://apps.apple.com/gb/app/confidentials-scanner/id1234556922",
    playStore: "https://play.google.com/store/apps/details?id=com.predrinks.scannerapp&hl=en_US&gl=US" },
  { title: "My Nikah Now", tagline: "Nikah and marriage", image: "/projects/mynikahnow.webp", w: 324, h: 720,
    appStore: "https://apps.apple.com/us/app/mynikahnow/id6451043940",
    playStore: "https://play.google.com/store/apps/details?id=com.renesistech.my_nikah" },
  { title: "ERP Pack", tagline: "Attendance system", image: "/projects/erp-pack.webp", w: 375, h: 812,
    playStore: "https://play.google.com/store/apps/details?id=com.codility.erp_pack" },
  { title: "Employee Evaluation", tagline: "Employee evaluation", image: "/projects/employee-evaluation.png", w: 548, h: 1094 },
];

export const techStrip = [
  "React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "TypeScript", "Tailwind CSS",
  "OpenAI", "LangChain", "Qdrant", "Deepgram", "Twilio", "Stripe", "Socket.io", "Firebase", "Supabase",
];
