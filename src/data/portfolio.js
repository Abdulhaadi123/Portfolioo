// All site content lives here. Components only render it.
// Anything marked "EDIT" is a business detail worth double-checking before you share the site.

export const profile = {
  name: "Abdul Hadi",
  title: "Full-stack & AI developer",
  location: "Multan, Pakistan",
  timeZone: "Asia/Karachi",
  email: "abdulhadi86411@gmail.com",
  phone: "+92 312 652 6771",
  phoneHref: "tel:+923126526771",
  whatsapp: "https://wa.me/923126526771?text=Hi%20Abdul%2C%20I%20have%20a%20project%20in%20mind.",
  github: "https://github.com/Abdulhaadi123",
  linkedin: "https://www.linkedin.com/in/abdul-hadi-6b2162247/",
  cv: "/Abdul-Hadi-CV.pdf",
  replyTime: "within 24 hours",
};

export const navLinks = [
  { label: "Expertise", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

// Products I've built, shown as plain wordmarks under the hero.
export const proof = ["Cordial Health", "Woodward Strategies", "Precision Grading", "Black Pearls MEP", "Grace AI"];

// The six layers of the 3D "product stack" model (top to bottom).
export const stackLayers = [
  { kind: "interface", color: "#1f86c3", title: "Interface", text: "Dashboards, client portals and marketing sites in React and Next.js. Fast, accessible and responsive.", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { kind: "api", color: "#5fb33a", title: "API", text: "Secure REST APIs with authentication, roles, payments and clear documentation.", tools: ["Node.js", "Express", "JWT · OAuth", "Stripe"] },
  { kind: "ai", color: "#d9482b", title: "AI", text: "Retrieval over your own data, AI agents, voice and speech features built into real workflows.", tools: ["OpenAI", "LangChain", "Qdrant", "Deepgram"] },
  { kind: "realtime", color: "#19a39c", title: "Real-time", text: "Live updates, push notifications and scheduled jobs that keep every user in sync.", tools: ["Socket.io", "Firebase FCM", "Twilio", "Cron"] },
  { kind: "data", color: "#4d5a8f", title: "Data", text: "Schemas, queries and indexes designed around how your product is actually used.", tools: ["MongoDB", "PostgreSQL", "MySQL", "Supabase"] },
  { kind: "cloud", color: "#22425f", title: "Cloud", text: "Deployment with separate staging and production environments, so every release is routine.", tools: ["Vercel", "Netlify", "Supabase"] },
];

export const services = [
  {
    title: "SaaS & web apps",
    pitch: "From a Figma file or a written brief to a production-ready product your customers can sign up for and pay for.",
    gets: ["Next.js / React front end", "Node.js API and database", "Logins, roles and admin dashboards", "Stripe subscriptions and billing"],
  },
  {
    title: "AI integration",
    pitch: "Practical AI built into your product and workflows, engineered to be reliable in production.",
    gets: ["Search and chat over your own data (RAG)", "AI agents connected to your APIs", "Voice agents for inbound and outbound calls", "Speech-to-text, summaries and extraction"],
  },
  {
    title: "APIs & mobile backends",
    pitch: "Secure, well-documented backends that let your mobile app launch and scale with confidence.",
    gets: ["Documented REST APIs", "Email OTP, Google and Apple sign-in", "Push notifications (FCM)", "Real-time updates and scheduled jobs"],
  },
  {
    title: "Optimisation & scaling",
    pitch: "An existing codebase that is slow or hard to change, made fast, stable and maintainable.",
    gets: ["Performance and database query tuning", "Incremental refactoring instead of costly rewrites", "New features on existing MERN and Next.js apps", "Bug fixing and targeted test coverage"],
  },
];

export const caseStudies = [
  {
    id: "cordial",
    title: "Cordial Health",
    client: "Cordial Health",
    sector: "Psychiatric care",
    headline: "Website and AI clinical platform for a psychiatric care provider serving nursing homes, assisted living and hospitals.",
    did: [
      "AI clinical documentation: recorded sessions become structured notes through Deepgram speech-to-text.",
      "CPT and ICD-10 code suggestions from a LangChain + Qdrant retrieval pipeline over the coding guidelines.",
      "Automatic audit of every note against CMS documentation rules before sign-off.",
    ],
    stack: ["React", "Flask", "Deepgram", "OpenAI", "LangChain", "Qdrant"],
    image: "/work/cordial-health.webp",
    w: 1264,
    h: 631,
    link: "https://cordialhealthpc.com/",
  },
  {
    id: "woodward",
    title: "Woodward",
    client: "Woodward Strategies",
    sector: "Sales training SaaS",
    headline: "An AI sales coaching platform where reps rehearse live voice conversations and receive instant feedback.",
    did: [
      "Built the product in Next.js and TypeScript with separate dashboards for admins, coaches and reps.",
      "AI role-play calls, playbooks and custom scripts based on the Woodward method.",
      "Stripe subscriptions with a free trial, plus performance analytics for coaches.",
    ],
    stack: ["Next.js", "TypeScript", "React Query", "Stripe", "Tailwind"],
    image: "/work/woodward.webp",
    w: 1548,
    h: 773,
    link: "https://www.outboundprospecting.ai/",
  },
  {
    id: "voice",
    title: "AI Voice Outreach",
    client: "AI Call System",
    sector: "Outbound calling",
    headline: "Automated outbound calling: upload contacts, define the script, and an AI voice agent runs the campaign.",
    did: [
      "Streamed live audio between Twilio Media Streams and the OpenAI Realtime API over WebSockets.",
      "Campaign scheduling with real-time call status and lead outcomes.",
      "Multi-tenant architecture, with an AI-generated summary of every call.",
    ],
    stack: ["React", "TypeScript", "Node.js", "FastAPI", "Twilio", "OpenAI Realtime", "Supabase"],
    image: "/work/ai-voice.webp",
    w: 1264,
    h: 631,
    link: "https://ai-call-system.netlify.app/",
  },
  {
    id: "precision",
    title: "Precision Grading",
    client: "Precision Grading",
    sector: "Collectibles, UK",
    headline: "AI-assisted grading for collectible cards, from submission to certified result.",
    did: [
      "React front end for the card submission flow, pricing and population report.",
      "Secure Express API and MongoDB data model behind the grading workflow.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "REST"],
    image: "/work/precision-grading.webp",
    w: 1548,
    h: 773,
    link: "https://www.precisiongrading.co.uk/",
  },
  {
    id: "blackpearls",
    title: "Black Pearls MEP",
    client: "Black Pearls",
    sector: "Construction, Saudi Arabia",
    headline: "A bilingual site for a Jeddah MEP contractor, with a 3D building that explains their seven trades.",
    did: [
      "English and Arabic versions with full right-to-left layout.",
      "A scroll-driven 3D model where each floor reveals a trade: HVAC, plumbing, electrical and more.",
      "Service, project and industry pages structured to convert visitors into enquiries.",
    ],
    stack: ["Next.js", "Tailwind CSS", "WebGL", "i18n (EN / AR)"],
    image: "/work/black-pearls.webp",
    w: 1264,
    h: 631,
    link: "https://blackpearlweb.vercel.app/en",
  },
];

export const moreWork = [
  { title: "Grace AI", note: "Conversational AI and automation platform, Australia", stack: "MERN · LLMs", link: "https://www.graceai.com.au/" },
  { title: "Companion", note: "Open-source backend for an AI companion app", stack: "Node · TypeScript · FCM", link: "https://github.com/Abdulhaadi123/companion-backend" },
];

export const apps = [
  { title: "Ask Mama AI", note: "Baby care", image: "/projects/askmama.webp", w: 333, h: 720, platforms: "iOS · Android",
    href: "https://apps.apple.com/us/app/askmama-ai/id6450673344" },
  { title: "Eval Pro AI", note: "HR assistant", image: "/projects/evalpro.webp", w: 324, h: 720, platforms: "iOS",
    href: "https://apps.apple.com/pk/app/evalpro-ai/id6469349191" },
  { title: "Story Mii", note: "AI stories", image: "/projects/storymii.webp", w: 324, h: 720, platforms: "Android",
    href: "https://play.google.com/store/apps/details?id=com.storymii&pcampaignid=web_share" },
  { title: "My Nikah Now", note: "Matrimonial", image: "/projects/mynikahnow.webp", w: 324, h: 720, platforms: "iOS · Android",
    href: "https://apps.apple.com/us/app/mynikahnow/id6451043940" },
  { title: "Beast Mode Soccer+", note: "Training", image: "/projects/beastmode.webp", w: 720, h: 1280, platforms: "iOS · Android",
    href: "https://apps.apple.com/us/app/beast-mode-soccer/id1398275434" },
  { title: "Confidentials", note: "Vouchers", image: "/projects/predrinks.webp", w: 414, h: 736, platforms: "iOS · Android",
    href: "https://apps.apple.com/pk/app/confidentials/id1230985375" },
  { title: "Confidentials Scanner", note: "Redemption", image: "/projects/predrinks-scanner.webp", w: 414, h: 736, platforms: "iOS · Android",
    href: "https://apps.apple.com/gb/app/confidentials-scanner/id1234556922" },
  { title: "BZNS", note: "Business, UAE", image: "/projects/bzns.webp", w: 540, h: 720, platforms: "Android",
    href: "https://play.google.com/store/apps/details?id=com.bzns.app" },
  { title: "Azmi", note: "Business, UAE", image: "/projects/azmi.webp", w: 344, h: 720, platforms: "Android",
    href: "https://play.google.com/store/apps/details?id=com.azmi.app&hl=en&gl=US" },
  { title: "ERP Pack", note: "Attendance", image: "/projects/erp-pack.webp", w: 375, h: 812, platforms: "Android",
    href: "https://play.google.com/store/apps/details?id=com.codility.erp_pack" },
];

// EDIT: these describe how you like to work. Adjust to match your real process.
export const process = [
  { title: "Discovery call", time: "30 minutes, free", text: "We discuss your goals, users and timeline. You leave with clear, practical recommendations." },
  { title: "Proposal", time: "Within a few days", text: "A written proposal covering scope, milestones, deliverables and pricing." },
  { title: "Build & review", time: "Weekly", text: "Weekly progress demos on a staging environment, with the code in your repository from day one." },
  { title: "Launch & support", time: "After go-live", text: "Production deployment, handover documentation and post-launch support." },
];

export const experience = [
  { period: "2025", company: "ClickTake Technologies", role: "Full Stack Developer" },
  { period: "2024", company: "Softwise Solution", role: "Software Developer" },
];

export const facts = [
  { term: "Based in", value: "Multan, Pakistan · PKT (UTC+5)" },
  { term: "Education", value: "BS Computer Science, PMAS Arid University" },
  { term: "Experience", value: "3+ years, 20+ projects shipped" },
  { term: "Works with", value: "Founders, agencies and product teams" },
];

export const toolbox = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "MySQL", "Supabase",
  "Socket.io", "OpenAI", "LangChain", "Qdrant", "Deepgram", "Twilio", "Stripe", "Firebase", "Tailwind CSS",
];

// EDIT: answers describe your terms. Change anything that doesn't match how you work.
export const faqs = [
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. Much of my work has been for clients in the UK, Saudi Arabia, the UAE and Australia. I work on Pakistan Standard Time (UTC+5), which overlaps with Gulf and UK business hours, and I schedule calls to suit clients in the US.",
  },
  {
    q: "Fixed price or hourly?",
    a: "Both are available. Well-defined projects are quoted at a fixed price per milestone; ongoing or open-ended work is billed weekly.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. I begin with a short code review to identify risks and priorities, then we agree on a plan. A rewrite is recommended only when it is genuinely the more cost-effective option.",
  },
  {
    q: "Who owns the code?",
    a: "You do. All code, accounts and infrastructure belong to you from day one.",
  },
  {
    q: "Can you start without finished designs?",
    a: "Yes. I work from Figma designs when they are available; otherwise I build a clean, accessible interface on an established component system that can be refined later.",
  },
  {
    q: "How quickly do you respond?",
    a: "Within 24 hours on working days. WhatsApp is the fastest way to reach me.",
  },
];

export const projectTypes = ["Web app / SaaS", "AI integration", "API / mobile backend", "Improve an existing app", "Other"];
export const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1 – 3 months", "Exploring options"];
