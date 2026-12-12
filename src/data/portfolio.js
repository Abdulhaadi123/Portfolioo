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
  { label: "Case studies", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

// Products I've built, shown as plain wordmarks under the hero.
export const proof = ["Cordial Health", "Woodward Strategies", "Precision Grading", "Black Pearls MEP", "Grace AI"];

// "What I build" steps shown beside the 3D device scene in the hero.
// focus: which device the camera turns to (0 laptop, 1 tablet, 2 phone, -1 all three).
export const expertise = [
  {
    key: "web",
    label: "Web & SaaS",
    heading: "Products your customers sign up for",
    text: "SaaS platforms, dashboards and client portals in React and Next.js, with logins, roles, payments and admin tools built in.",
    tools: ["React", "Next.js", "TypeScript", "Stripe"],
    focus: 0,
  },
  {
    key: "mobile",
    label: "Mobile apps",
    heading: "AI-powered iOS and Android apps",
    text: "Apps with chat, voice and smart recommendations at their core, published to the App Store and Google Play and backed by real-time APIs.",
    tools: ["iOS", "Android", "Firebase FCM", "Socket.io"],
    focus: 2,
  },
  {
    key: "ai",
    label: "AI features",
    heading: "AI that does real work",
    text: "Search over your own data, AI agents and voice assistants built into the workflows your team already uses, engineered to be reliable in production.",
    tools: ["OpenAI", "LangChain", "Qdrant", "Deepgram", "Twilio"],
    focus: 1,
  },
  {
    key: "backend",
    label: "Backend & cloud",
    heading: "Built to carry the load",
    text: "Secure, documented APIs, well-designed databases and deployments with separate staging and production, so every release is routine.",
    tools: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Supabase"],
    focus: -1,
  },
];


export const services = [
  {
    key: "web",
    tag: "Web",
    title: "SaaS & web apps",
    pitch: "Production-ready products your customers can sign up for and pay for.",
    gets: ["Next.js and React front end", "Logins, roles and admin dashboards", "Stripe subscriptions and billing"],
  },
  {
    key: "mobile",
    tag: "Mobile",
    title: "AI-powered mobile apps",
    pitch: "iOS and Android apps with AI at their core, published to both stores.",
    gets: ["AI chat, voice and recommendations", "Push notifications and real-time sync", "Store listing, review and release"],
  },
  {
    key: "ai",
    tag: "AI",
    title: "AI integration",
    pitch: "Practical AI built into your product, engineered for production.",
    gets: ["Search and chat over your own data", "AI agents and voice assistants", "Speech-to-text and summaries"],
  },
  {
    key: "backend",
    tag: "Backend",
    title: "APIs & backends",
    pitch: "Secure, documented backends that scale with your web and mobile apps.",
    gets: ["REST APIs and real-time events", "Email OTP, Google and Apple sign-in", "Scheduled jobs and integrations"],
  },
];

// Shown as a slim strip under the service cards.
export const serviceExtra = {
  title: "Already have a product?",
  text: "I also tune performance, refactor without costly rewrites and ship new features on existing MERN and Next.js apps.",
};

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
    w: 1390,
    h: 868,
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
    w: 1390,
    h: 868,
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
    w: 1390,
    h: 868,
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
    w: 1390,
    h: 868,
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
    w: 1390,
    h: 868,
    link: "https://blackpearlweb.vercel.app/en",
  },
  {
    id: "toytale",
    title: "ToyTale",
    client: "ToyTale",
    sector: "E-commerce, Pakistan",
    headline: "An online toy store for Pakistani parents: educational, STEM, Montessori and wooden toys, delivered nationwide with cash on delivery.",
    did: [
      "A catalogue of 20 categories, browsable by child's age from 0–12 months to 12+, plus curated collections and gift guides.",
      "A playful storefront where a toy is dragged onto the cart chest, followed by a cash-on-delivery checkout.",
      "Welcome and category promo codes, free delivery over Rs 5,000 and Tally, a built-in toy guide that helps parents choose.",
    ],
    stack: ["Next.js", "Tailwind CSS", "GSAP", "Cloudinary"],
    image: "/work/toytale.webp",
    w: 1390,
    h: 868,
    link: "https://toy-tale-ebon.vercel.app/",
  },
];

export const moreWork = [
  { title: "Companion", note: "Open-source backend for an AI companion app", stack: "Node · TypeScript · FCM", link: "https://github.com/Abdulhaadi123/companion-backend" },
];

// Product library: work shown without public links (client products, internal tools and apps).
// type: "web" | "mobile". Images live in public/library/.
export const library = [
  {
    id: "grace-ai", title: "Grace AI", type: "web", industry: "Voice AI · Business automation",
    summary: "A SaaS platform where businesses create, train and manage their own AI voice agents that answer and place real phone calls.",
    highlights: [
      "Agents hold natural conversations, book appointments, capture leads and send SMS follow-ups.",
      "Multiple voices and languages, each agent trained on business-specific knowledge.",
      "Call flows, agents and CRM integrations managed from one central dashboard.",
    ],
    image: "/library/grace-ai.webp", w: 1260, h: 787,
  },
  {
    id: "gioconda-ai", title: "Gioconda AI", type: "web", industry: "Voice AI · Customer service",
    summary: "Inbound and outbound AI calling for restaurants, e-commerce, real estate and sales teams.",
    highlights: [
      "Businesses upload their own knowledge base to train each calling agent.",
      "Handles appointment booking, lead qualification and round-the-clock support.",
      "Conversation quality improves continuously from real call outcomes.",
    ],
    image: "/library/gioconda-ai.webp", w: 1260, h: 710,
  },
  {
    id: "dr-scribe", title: "Dr Scribe", type: "web", industry: "Healthcare · Clinical documentation",
    summary: "An AI medical scribe that records consultations and drafts structured SOAP notes for clinics.",
    highlights: [
      "Turns recorded doctor–patient conversations into SOAP notes in minutes.",
      "Designed around accuracy and documentation compliance.",
      "Fits into existing clinic workflows rather than replacing them.",
    ],
    image: "/library/dr-scribe.webp", w: 1260, h: 788,
  },
  {
    id: "aztech-ai", title: "Aztech AI", type: "web", industry: "Recruitment · Executive search",
    summary: "An executive-search platform that uses AI-driven workflows to find, qualify and place leadership talent.",
    highlights: [
      "Intelligent candidate sourcing for senior and strategic roles.",
      "Automated screening and structured evaluation of every candidate.",
      "Faster, more consistent hiring decisions with less manual effort.",
    ],
    image: "/library/aztech-ai.webp", w: 1158, h: 788,
  },
  {
    id: "kalibur", title: "Kalibur Resources", type: "web", industry: "Fuel & logistics · Enterprise AI",
    summary: "An operations portal for a fuel and logistics company, with an AI assistant that answers performance questions in plain language.",
    highlights: [
      "Weekly, monthly and quarterly reports with key operational insights.",
      "Driver, store and fleet metrics such as stops and gallons per day.",
      "AI assistant compares results against company policy and explains them.",
    ],
    image: "/library/kalibur.webp", w: 1260, h: 788,
  },
  {
    id: "vendibly", title: "Vendibly", type: "web", industry: "Procurement · B2B SaaS",
    summary: "A central hub for managing vendors, contracts, renewals and payments.",
    highlights: [
      "Vendor onboarding, contract uploads and a renewal calendar.",
      "Payment and activity timeline with due-date tracking.",
      "Insights on vendors without contracts, on-time payments and expiring agreements.",
    ],
    image: "/library/vendibly.webp", w: 1260, h: 788,
  },
  {
    id: "wizilink", title: "Wizilink", type: "web", industry: "Knowledge management · UK",
    summary: "An AI question-and-answer platform that gives teams instant answers from company knowledge, with a strong focus on data privacy.",
    highlights: [
      "Employees ask questions in natural language instead of searching documents.",
      "Complements teams rather than replacing them; built for compliance.",
      "Public demo chatbot that answers questions about the product itself.",
    ],
    image: "/library/wizilink.webp", w: 1260, h: 788,
  },
  {
    id: "ai-language-tutor", title: "AI Language Tutor", type: "web", industry: "EdTech · Voice AI",
    summary: "A language-learning platform where students practise speaking with an AI voice tutor and avatar.",
    highlights: [
      "Voice-to-voice conversation practice in multiple languages.",
      "Personalised lessons that adapt to each learner's level.",
      "Avatar-based tutor with a scripted, guided lesson flow.",
    ],
    image: "/library/ai-language-tutor.webp", w: 944, h: 443,
  },
  {
    id: "noair-lab", title: "NoAir Lab", type: "web", industry: "AI community platform",
    summary: "A community platform that brings together discussions, knowledge sharing and a directory of AI tools.",
    highlights: [
      "News feed, posts, comments and follower connections.",
      "AI tool hubs with ratings, reviews and membership.",
      "Messaging and notifications to keep members engaged.",
    ],
    image: "/library/noair-lab.webp", w: 1260, h: 735,
  },
  {
    id: "echo-ai", title: "Echo AI", type: "web", industry: "Healthcare · Decision support",
    summary: "A healthcare platform that provides AI-assisted dose recommendations, delivered across desktop, tablet and mobile.",
    highlights: [
      "Smart dose recommendations to support clinicians.",
      "Fully responsive experience on every device.",
      "Clear, accessible interface for patients and providers.",
    ],
    image: "/library/echo-ai.webp", w: 1260, h: 533,
  },
  {
    id: "study-student", title: "Study Student", type: "web", industry: "EdTech",
    summary: "A personal AI study assistant that answers questions by topic, with support for uploaded images and files.",
    highlights: [
      "Subject and topic selection for focused answers.",
      "Upload worksheets, images or documents with a question.",
      "Multilingual interface, including German.",
    ],
    image: "/library/study-student.webp", w: 1260, h: 788,
  },
  {
    id: "juice-guru", title: "Juice Guru", type: "web", industry: "Health & wellness",
    summary: "An AI wellness assistant for the Juice Guru Institute that gives personalised juice and nutrition guidance.",
    highlights: [
      "Answers health questions with juice and lifestyle recommendations.",
      "Suggested prompts that help users get started quickly.",
      "Linked to the institute's website, member login and buyer's club.",
    ],
    image: "/library/juice-guru.webp", w: 1260, h: 710,
  },
  {
    id: "ota-gpt", title: "OTA-GPT", type: "mobile", industry: "Travel · Hospitality",
    summary: "A mobile app that automates guest messaging for online travel agencies and hosts on Airbnb, Booking.com and more.",
    highlights: [
      "AI drafts or sends personalised replies to guest enquiries.",
      "Co-pilot and auto-pilot modes, configured per listing.",
      "Unified inbox across all connected listings.",
    ],
    image: "/library/ota-gpt.webp", w: 1260, h: 710,
  },
  {
    id: "civil-security-ai", title: "Civil Security AI", type: "mobile", industry: "LegalTech · United States",
    summary: "A legal assistant app that answers legal, business and family questions using public legal data from all 50 US states.",
    highlights: [
      "Conversational answers to state-specific legal questions.",
      "Searchable history of past conversations.",
      "Community feed for sharing civil-security content.",
    ],
    image: "/library/civil-security-ai.webp", w: 950, h: 663,
  },
  {
    id: "monetiza-ai", title: "Monetiza AI", type: "mobile", industry: "FinTech · Latin America",
    summary: "A fintech app that recommends financial products and includes an AI financial co-pilot.",
    highlights: [
      "Marketplace of credit cards, loans and other financial products.",
      "Dashboard with financial health score and tracking.",
      "AI co-pilot chat for goals, debt and budgeting, plus premium subscriptions.",
    ],
    image: "/library/monetiza-ai.webp", w: 1260, h: 677,
  },
  {
    id: "storyia", title: "Storyia", type: "mobile", industry: "Kids · Generative AI",
    summary: "An app that writes personalised children's stories from the age, characters, scenarios and values a parent selects.",
    highlights: [
      "Story builder for age group, characters, scenario, emotions and values.",
      "AI-generated story with PDF download.",
      "Narration with selectable male or female voice.",
    ],
    image: "/library/storyia.webp", w: 1260, h: 710,
  },
  {
    id: "dreamybot", title: "DreamyBot", type: "mobile", industry: "Wellbeing · Generative AI",
    summary: "A dream journal that uses AI to interpret dreams and track recurring themes over time.",
    highlights: [
      "Dream logging with AI interpretation and follow-up chat.",
      "Memory bank and dream dictionary of recurring symbols.",
      "Mood and theme tracking with privacy built in.",
    ],
    image: "/library/dreamybot.webp", w: 1260, h: 602,
  },
  {
    id: "riskli", title: "Riskli", type: "mobile", industry: "Business risk management",
    summary: "A risk-assessment app that helps businesses identify, score and reduce operational, financial and strategic risk.",
    highlights: [
      "Industry-specific questionnaires and assessments.",
      "Overall risk level with the top risks identified.",
      "Trend charts across previous assessments, with free and premium plans.",
    ],
    image: "/library/riskli.webp", w: 1260, h: 615,
  },
  {
    id: "beanstalk", title: "Beanstalk", type: "mobile", industry: "Social discovery",
    summary: "A social app for finding things to do, with AI search that understands natural-language questions.",
    highlights: [
      "Ask for places, products, experiences or people in plain language.",
      "Profiles, lists and a map of saved places.",
      "Personalised suggestions based on each user's interests.",
    ],
    image: "/library/beanstalk.webp", w: 1260, h: 615,
  },
  {
    id: "care-compass", title: "Care Compass", type: "mobile", industry: "Digital health",
    summary: "A health-management app for tracking symptoms, medical history and appointments.",
    highlights: [
      "Symptom tracker with a calendar view.",
      "Personal and medical-insurance information in one place.",
      "Reminders and push notifications for care routines.",
    ],
    image: "/library/care-compass.webp", w: 1050, h: 788,
  },
  {
    id: "compano", title: "Compano", type: "mobile", industry: "Elderly care · Voice AI",
    summary: "A voice-first AI companion that keeps seniors company through friendly conversation.",
    highlights: [
      "Hands-free voice chat designed for older users.",
      "Simple, high-contrast interface with large controls.",
      "Helps reduce loneliness and supports wellbeing.",
    ],
    image: "/library/compano.webp", w: 1260, h: 615,
  },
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
  { term: "Experience", value: "3+ years, 35+ web and mobile products" },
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

export const projectTypes = ["Web app / SaaS", "Mobile app", "AI integration", "API / backend", "Improve an existing app", "Other"];
export const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1 – 3 months", "Exploring options"];
