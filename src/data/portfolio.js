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
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

// Products I've built, shown as plain wordmarks under the hero.
export const proof = ["Cordial Health", "Woodward Strategies", "Precision Grading", "Black Pearls MEP", "Grace AI"];

export const services = [
  {
    title: "SaaS & web apps",
    pitch: "From a Figma file, or a rough idea, to a product people can sign up for and pay for.",
    gets: ["Next.js / React front end", "Node.js API and database", "Logins, roles and admin dashboards", "Stripe subscriptions and billing"],
  },
  {
    title: "AI features that hold up",
    pitch: "AI that does a real job inside your product, not a demo that falls over in week two.",
    gets: ["Chat and search over your own documents (RAG)", "AI agents that call your APIs", "Voice agents over the phone", "Speech-to-text and summaries"],
  },
  {
    title: "APIs & mobile backends",
    pitch: "The server side a mobile app needs to launch and keep working at 2 a.m.",
    gets: ["REST APIs with clean docs", "Email OTP, Google and Apple sign-in", "Push notifications (FCM)", "Real-time updates and scheduled jobs"],
  },
  {
    title: "Rescue & scale",
    pitch: "Inherited a codebase that is slow, fragile or stuck? I'll get it moving again.",
    gets: ["Performance and query tuning", "Refactors without a rewrite", "New features on an existing MERN or Next.js app", "Bugs fixed, tests where they matter"],
  },
];

export const caseStudies = [
  {
    id: "cordial",
    title: "Cordial-AI",
    client: "Cordial Health",
    sector: "Psychiatric care",
    headline: "Clinical notes that write themselves, with billing codes and compliance checks attached.",
    did: [
      "Turned recorded sessions into structured clinical notes with Deepgram speech-to-text.",
      "Suggested CPT and ICD-10 codes from a LangChain + Qdrant retrieval pipeline over the coding guidelines.",
      "Audited every note against CMS documentation rules before sign-off.",
    ],
    stack: ["React", "Flask", "Deepgram", "OpenAI", "LangChain", "Qdrant"],
    image: "/work/cordial-ai.webp",
    w: 1568,
    h: 773,
    link: "https://www.app.cordialhealthpc.com/",
  },
  {
    id: "woodward",
    title: "WoodWard",
    client: "Woodward Strategies",
    sector: "Sales training SaaS",
    headline: "An AI sales coach: reps practise real conversations by voice and get feedback straight away.",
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
    headline: "Upload a list, set a script, and an AI voice makes the calls and reports back.",
    did: [
      "Streamed live audio between Twilio Media Streams and the OpenAI Realtime API over WebSockets.",
      "Campaign scheduling with real-time call status and lead outcomes.",
      "Multi-tenant setup, with an AI write-up of every call afterwards.",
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
      "Fast React front end for the submission flow, pricing and population report.",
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
      "Service, project and industry pages built to turn visitors into enquiries.",
    ],
    stack: ["Next.js", "Tailwind CSS", "WebGL", "i18n (EN / AR)"],
    image: "/work/black-pearls.webp",
    w: 1264,
    h: 631,
    link: "https://blackpearlweb.vercel.app/en",
  },
];

export const moreWork = [
  { title: "Grace AI", note: "Conversational AI and automation, Australia", stack: "MERN · LLMs", link: "https://www.graceai.com.au/" },
  { title: "Companion", note: "Open-source API for an AI companion app", stack: "Node · TypeScript · FCM", link: "https://github.com/Abdulhaadi123/companion-backend" },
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
  { title: "Intro call", time: "30 min, free", text: "We talk through the idea, who it's for and the deadline. You get honest advice even if we don't end up working together." },
  { title: "Scope & quote", time: "A few days", text: "A written plan with milestones, what's in and what's out, and a clear price. No surprises later." },
  { title: "Build in the open", time: "Weekly", text: "A demo every week on a staging link. The code lives in your repository from the first commit." },
  { title: "Launch & support", time: "After go-live", text: "Deployment, a short handover doc, and I stay around to fix anything that shows up after launch." },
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
    a: "Yes. A lot of my work has been for teams in the UK, Saudi Arabia, the UAE and Australia. I'm on PKT (UTC+5), which overlaps with Gulf and UK working hours, and I make time for calls with US clients.",
  },
  {
    q: "Fixed price or hourly?",
    a: "Whatever suits the project. A clear scope usually gets a fixed quote per milestone. Open-ended or ongoing work is simpler to bill weekly.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. I'll spend the first days reading the code and listing what's risky, then we agree on what to fix first. No rewrite unless it's genuinely the cheaper option.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Everything lives in your repository and your accounts from day one.",
  },
  {
    q: "I don't have designs yet. Is that a problem?",
    a: "No. I build from Figma files when you have them. If you don't, I'll put together a clean interface on a proven component system so you can launch and refine later.",
  },
  {
    q: "How quickly will I hear back?",
    a: "Within 24 hours on working days, usually much sooner. WhatsApp is the fastest way to reach me.",
  },
];

export const projectTypes = ["Web app / SaaS", "AI feature", "API / mobile backend", "Fix or scale an existing app", "Something else"];
export const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1 – 3 months", "Just exploring"];
