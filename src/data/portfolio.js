// All site content lives here. Components only render it.
// Anything marked "EDIT" is a business detail worth double-checking before you share the site.
import { assertFinished, published } from "@/lib/drafts";

export const profile = {
  name: "Abdul Hadi",
  title: "Full-stack, AI & computer vision development team",
  // Short form for tight spaces such as the header on a phone.
  titleShort: "AI, vision & full-stack team",
  location: "Multan, Pakistan",
  timeZone: "Asia/Karachi",
  // The public business address. info@ is an alias on the abdulhaditech.com domain (hosted with Hostinger).
  email: "info@abdulhaditech.com",
  domain: "abdulhaditech.com",
  linkedin: "https://www.linkedin.com/in/abdul-hadi-6b2162247/",
  // EDIT: paste a Calendly / Cal.com link here to let visitors pick a time for the free consultation themselves.
  booking: "",
  replyTime: "within 24 hours",
};

// Main navigation. Contact is the call-to-action button, so it is not listed here.
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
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
    // EDIT: confirm the tools named here match what you use on vision projects.
    key: "vision",
    label: "Computer vision",
    heading: "Your camera doesn't just capture footage.",
    text: "It understands it. Computer vision turns video, photos and scanned documents into counts, checks and alerts, so your team acts on what the camera sees instead of reviewing it later.",
    tools: ["Python", "OpenCV", "PyTorch", "OCR"],
    focus: 0,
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


// key doubles as the page slug: /services/<key>. The long-form page content lives in src/data/services.js.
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
    key: "vision",
    tag: "Vision",
    title: "Computer vision",
    pitch: "Cameras and images that detect, count, inspect and alert, not just record.",
    gets: ["Object detection, tracking and counting", "Inspection and safety monitoring", "Reading text and documents (OCR)"],
  },
  {
    key: "backend",
    tag: "Backend",
    title: "APIs & backends",
    pitch: "Secure, documented backends that scale with your web and mobile apps.",
    gets: ["REST APIs and real-time events", "Email OTP, Google and Apple sign-in", "Scheduled jobs and integrations"],
  },
  {
    key: "existing",
    tag: "Existing apps",
    title: "Improve an existing product",
    pitch: "Performance tuning, refactoring and new features on a codebase you already have.",
    gets: ["A short code review before any commitment", "Performance and reliability fixes", "New features without a costly rewrite"],
  },
];

const allCaseStudies = [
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
    industry: "Healthcare / Psychiatric care",
    services: ["Web development", "AI integration", "Backend & APIs"],
    stats: [
      { value: "3", label: "Automated steps: notes, billing codes and compliance audit" },
      { value: "2", label: "Coding systems covered: CPT and ICD-10" },
    ],
    overview:
      "Cordial Health is a psychiatric care provider that works with nursing homes, assisted living communities and hospitals nationwide, providing psychiatric care, clinical support and operational coordination. The project covered two things: the public website that explains the service to facility partners, and an AI clinical platform that takes documentation and coding off the clinician's plate.",
    challenges: [
      { title: "Documentation after every visit", text: "Each psychiatric session has to end with a complete, structured clinical note. Writing these up by hand takes time that would otherwise go to patients." },
      { title: "Coding by hand", text: "Every note must be matched to the right CPT and ICD-10 codes. Searching long guideline documents for them is slow and easy to get wrong." },
      { title: "Compliance found too late", text: "Notes that miss CMS documentation requirements put billing and audits at risk, and the gaps are usually discovered after the visit, when they are harder to fix." },
      { title: "Explaining the service to facilities", text: "Nursing homes, assisted living communities and hospitals need a clear, credible website that shows how Cordial fits into a facility's daily routine." },
    ],
    solutions: [
      { title: "Speech to structured notes", text: "Recorded sessions are transcribed with Deepgram and turned into structured clinical notes, so the clinician reviews a draft instead of writing from scratch." },
      { title: "Code suggestions from the guidelines", text: "A LangChain and Qdrant retrieval pipeline searches the CPT and ICD-10 coding guidelines and suggests codes for each note, grounded in the source text." },
      { title: "An audit before sign-off", text: "Every note is checked automatically against CMS documentation rules, so missing elements are flagged while the clinician can still fix them." },
      { title: "A website built for facility partners", text: "A React site that presents the services to nursing homes, assisted living and hospitals, with a direct 'Discuss a Partnership' call to action." },
    ],
    outcomes: [
      { title: "One flow from session to sign-off", text: "Transcription, notes, code suggestions and the compliance check run as one connected workflow." },
      { title: "Codes traceable to the guidelines", text: "Suggestions come from retrieval over the actual coding guidelines, so each one can be checked against its source." },
      { title: "Gaps caught at the point of care", text: "Documentation issues surface during sign-off rather than at audit time." },
      { title: "Live in production", text: "The website is live at cordialhealthpc.com." },
    ],
    closing:
      "The platform is built so clinicians review and sign notes rather than type them, and so coding and compliance checks happen as part of the note instead of after it.",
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
    industry: "Sales training / SaaS",
    services: ["SaaS development", "AI integration", "Payments & billing"],
    stats: [
      { value: "3", label: "Role-based dashboards: admin, coach and rep" },
      { value: "7 days", label: "Free trial before a Stripe subscription starts" },
    ],
    overview:
      "Woodward Strategies teaches a specific sales methodology. Its platform lets sales reps rehearse live voice conversations with an AI, get instant feedback and work from custom scripts built on the Woodward method. The product was built in Next.js and TypeScript, with separate dashboards for admins, coaches and reps.",
    challenges: [
      { title: "Practice that costs real deals", text: "Reps usually rehearse on live prospects or in awkward role-plays with colleagues. Mistakes cost opportunities, and the feedback is inconsistent." },
      { title: "Coaching doesn't scale", text: "A coach can only listen to so many calls. Giving every rep timely, consistent feedback across a whole team is hard." },
      { title: "A method stuck in documents", text: "A sales method is learned by doing. A playbook in a document doesn't let reps practise the actual conversation." },
      { title: "Turning training into a product", text: "The method had to be sold as a subscription, with different views and permissions for admins, coaches and reps." },
    ],
    solutions: [
      { title: "AI role-play calls", text: "Reps hold live voice conversations with an AI prospect and receive instant feedback on how they did." },
      { title: "Playbooks and custom scripts", text: "Playbooks based on the Woodward method give each rehearsal a structure, and custom scripts let a team practise its own conversations." },
      { title: "Three dashboards, one product", text: "Separate admin, coach and rep dashboards, built in Next.js and TypeScript with React Query keeping the data in step." },
      { title: "Subscriptions and analytics", text: "Stripe subscriptions with a free trial, plus performance analytics for coaches." },
    ],
    outcomes: [
      { title: "Practice on demand", text: "Reps can rehearse a conversation any time, without booking a coach." },
      { title: "Feedback after every rehearsal", text: "Instant feedback replaces waiting for a coach to review a call." },
      { title: "Visibility for coaches", text: "Analytics give coaches a view of performance across their reps." },
      { title: "Self-serve sign-up", text: "A free trial and Stripe subscriptions let new teams get started on their own." },
    ],
    closing:
      "The Woodward method now lives inside the practice itself: reps rehearse it, coaches track it and teams can subscribe to it.",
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
    industry: "Sales automation / Voice AI",
    services: ["AI voice agents", "Real-time backend", "Multi-tenant SaaS"],
    stats: [
      { value: "Live", label: "Two-way audio between Twilio and the OpenAI Realtime API" },
      { value: "Multi-tenant", label: "Each customer's contacts and results kept separate" },
    ],
    overview:
      "AI Call System is an outbound calling platform. A user uploads a contact list, defines the script and launches a campaign, and an AI voice agent makes the calls and reports back with real-time call status and lead outcomes.",
    challenges: [
      { title: "Calling lists by hand", text: "Outbound campaigns mean placing, tracking and following up on hundreds of calls. Doing it by hand caps how many people a team can reach." },
      { title: "Bots that sound like bots", text: "Natural conversation needs low-latency, two-way audio between the phone network and an AI model. Slow or scripted replies lose the person on the line." },
      { title: "No view of the campaign", text: "Teams need to know which calls connected and which leads are worth a follow-up while the campaign is still running." },
      { title: "Many customers, one platform", text: "Every customer's contacts, scripts and results have to stay separate from everyone else's." },
    ],
    solutions: [
      { title: "A live audio bridge", text: "Audio streams between Twilio Media Streams and the OpenAI Realtime API over WebSockets, so the agent can listen and answer in real time." },
      { title: "Campaigns from one upload", text: "Upload the contacts, define the script and schedule the campaign. The agent works through the list." },
      { title: "Real-time status and lead outcomes", text: "Call status updates as calls happen, and every call ends with a recorded lead outcome." },
      { title: "Multi-tenant by design", text: "A multi-tenant architecture keeps each customer's data separate, and an AI-generated summary is produced for every call." },
    ],
    outcomes: [
      { title: "One file to a running campaign", text: "A contact list and a script are all a user needs to launch." },
      { title: "Calls that hold a conversation", text: "Streaming audio lets the agent respond in real time rather than in scripted turns." },
      { title: "Results as calls happen", text: "Status and lead outcomes update live, with a summary of every call afterwards." },
      { title: "Ready for many customers", text: "The multi-tenant design supports separate accounts on a single deployment." },
    ],
    closing:
      "Outbound calling stops being a manual task: a team configures a campaign once and monitors it as it runs.",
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
    industry: "Collectibles / Grading services",
    services: ["Web development", "Backend & APIs", "AI-assisted workflow"],
    stats: [
      { value: "3", label: "Customer flows: card submission, pricing and population report" },
    ],
    overview:
      "Precision Grading is a UK card-grading service for collectors, offering AI-assisted grading from submission to certified result. The work covered the React front end collectors use to submit cards, check pricing and browse the population report, and the Express API and MongoDB data model that run the grading workflow behind it.",
    challenges: [
      { title: "A submission process with many details", text: "Sending cards for grading means describing each card, choosing a service and paying. Without a guided flow, details get missed." },
      { title: "Pricing collectors can trust", text: "Collectors want to know what grading will cost before they send anything." },
      { title: "Transparency about results", text: "A grade is only worth something if collectors trust it. They want certified results and a way to see how graded cards are distributed." },
      { title: "A workflow behind the scenes", text: "Every submission has to move through grading to a certified result, and the data behind it must be secure and consistent." },
    ],
    solutions: [
      { title: "A guided submission flow", text: "A React front end walks collectors through submitting their cards." },
      { title: "Clear pricing", text: "Pricing is presented up front, so collectors know the cost before they commit." },
      { title: "A population report", text: "A population report gives collectors visibility into graded cards." },
      { title: "A secure API and data model", text: "An Express API and MongoDB data model sit behind the grading workflow, from submission to certified result." },
    ],
    outcomes: [
      { title: "Submission to certificate, online", text: "Collectors can go from submitting cards to a certified result through one site." },
      { title: "The information to decide", text: "Pricing and a population report give collectors what they need before and after grading." },
      { title: "A consistent record", text: "A structured API and data model give the grading team one record of every submission." },
      { title: "Live in production", text: "The site is live at precisiongrading.co.uk." },
    ],
    closing:
      "Collectors get one place to submit, price and follow their cards, and the grading team gets a consistent system behind it.",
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
    industry: "Construction / MEP contracting",
    services: ["Website development", "Bilingual (EN / AR)", "3D & WebGL"],
    stats: [
      { value: "2", label: "Languages: English and Arabic, with full right-to-left layout" },
      { value: "7", label: "Trades explained by a scroll-driven 3D building" },
    ],
    overview:
      "Black Pearls MEP is a contracting business based in Jeddah, Saudi Arabia, providing mechanical, electrical, plumbing, fire protection, civil and finishing, industrial and maintenance services for commercial, hospitality, retail, industrial, infrastructure and residential projects across the Kingdom. The brief was a website that presents seven separate trades as one integrated offer, in English and Arabic.",
    challenges: [
      { title: "Seven trades read as a flat list", text: "Mechanical and HVAC, electrical and ELV, plumbing, fire protection, civil and fit-out, swimming pools, and industrial and maintenance. As a plain list of services, the integrated offer gets lost." },
      { title: "Two languages, two reading directions", text: "Clients in the Kingdom read Arabic and English. Arabic needs a proper right-to-left layout, not a mirrored copy of the English site." },
      { title: "Buyers want proof before a call", text: "Contract decisions in construction rest on references. Visitors want to see real projects, sectors and capabilities before they get in touch." },
      { title: "Visits have to become enquiries", text: "For a contractor, the website's job is to start conversations about projects." },
    ],
    solutions: [
      { title: "A scroll-driven 3D building", text: "A 3D model of a building where each floor reveals a trade: HVAC, plumbing, electrical and more, so visitors see how the work fits together." },
      { title: "English and Arabic, built together", text: "Full English and Arabic versions, with right-to-left layout throughout." },
      { title: "Pages that answer buyer questions", text: "A page for each of the seven service divisions, plus project, industry and maintenance pages and named project references." },
      { title: "A clear route to enquiry", text: "'Discuss a Project' and 'Contact Us' actions are placed where visitors are making decisions." },
    ],
    outcomes: [
      { value: "7", title: "Service divisions", text: "Presented as single trades or as one coordinated package." },
      { value: "6", title: "Sectors served", text: "Commercial, hospitality, retail, industrial, infrastructure and residential." },
      { value: "19", title: "Project references", text: "Named references listed in the portfolio section of the site." },
      { value: "2", title: "Languages", text: "English and Arabic, each with its own layout direction." },
    ],
    closing:
      "The site gives Black Pearls an integrated story to tell: seven trades, planned together and installed together, in the languages their clients read.",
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
    industry: "Retail / E-commerce",
    services: ["E-commerce development", "Interactive front end", "Brand experience"],
    stats: [
      { value: "20", label: "Categories, from baby toys to board games" },
      { value: "6", label: "Age groups to shop by, from 0–12 months to 12+" },
    ],
    overview:
      "ToyTale is an online toy store in Pakistan for educational, STEM, Montessori and wooden toys, from a baby's first rattle to a teenager's first robot. The goal was a store that feels different from a typical marketplace, makes it easy to find the right toy for a child's age, and is clear about payment, delivery and returns.",
    challenges: [
      { title: "Too many toys, no guidance", text: "Parents rarely shop by product name. They know the child's age and what they want to spend, and a long product list helps with neither." },
      { title: "Looking like every other store", text: "Marketplace-style listings are interchangeable. ToyTale needed a personality that matches its idea that a toy is the first line of a story." },
      { title: "Terms parents want up front", text: "Parents want to know how they will pay, what delivery costs and whether they can return a toy before they order." },
      { title: "Choosing without a shop assistant", text: "In a physical shop, someone helps a parent choose. Online, that help has to be built in." },
    ],
    solutions: [
      { title: "An age-first catalogue", text: "Twenty categories and six age groups, from 0–12 months to 12+, plus curated collections and gift guides." },
      { title: "A playful cart", text: "Toys are dragged onto the cart chest, and checkout is by cash on delivery." },
      { title: "Tally, the toy guide", text: "A chat guide that asks who the toy is for and what the budget is, then suggests a few that fit." },
      { title: "Offers and delivery rules built in", text: "Welcome and STEM promo codes, and free delivery over Rs 5,000 applied automatically in the cart." },
      { title: "A store with a story", text: "An About page with an interactive story mode, and an optional 3D version of the home page." },
    ],
    outcomes: [
      { value: "20", title: "Categories", text: "From baby and toddler toys to board games and STEM." },
      { value: "6", title: "Age groups", text: "Shop by age, from 0–12 months to 12+." },
      { title: "Terms visible on the page", text: "Cash on delivery, free delivery over Rs 5,000 and 7-day returns on unused toys are shown on the store itself." },
      { title: "Live storefront", text: "The store is live at toy-tale-ebon.vercel.app." },
    ],
    closing:
      "ToyTale lets parents shop by the child rather than by the catalogue, in a store with a clear point of view.",
  },
  {
    // DRAFT: hidden from the public site (no page, no card, no sitemap entry) until you publish it.
    // To publish:
    //  1. Build the project. "What I built" is the build plan, so change it to match what you actually build.
    //  2. Run it on parts it has not seen and replace every "EDIT:" value below with a real, measured number.
    //  3. Optional but better: replace /work/defect-inspection.webp with real screenshots or result images.
    //  4. Delete the line `draft: true`. The build fails if "EDIT:" text is left in a published case study.
    // To preview the draft before publishing, build with NEXT_PUBLIC_SHOW_DRAFTS=1.
    id: "defect-inspection",
    draft: true,
    title: "Defect Inspection",
    client: "Self-initiated project",
    sector: "Manufacturing",
    headline: "A computer vision system that checks every part on the line for scratches, dents, cracks and chips, and flags the ones that fail.",
    did: [
      "Image pipeline in Python and OpenCV that finds each part, aligns it and compares it with a reference of a good part.",
      "Classification of scratches, dents, cracks and chips, with a pass or fail decision for every part.",
      "FastAPI service and React dashboard that show each result with its annotated image.",
    ],
    stack: ["Python", "OpenCV", "PyTorch", "FastAPI", "React"], // EDIT: keep only the tools you really use
    image: "/work/defect-inspection.webp",
    w: 1600,
    h: 1000,
    imageAlt: "Diagram of the inspection pipeline: capture, locate and align, compare, find and classify, then decide and record.",
    link: "",
    industry: "Manufacturing / Quality control",
    services: ["Computer vision", "Backend & APIs", "Dashboard"],
    stats: [
      { value: "EDIT: 00%", label: "of defective parts caught, measured on parts the system had not seen" },
      { value: "EDIT: 0%", label: "of good parts wrongly rejected" },
      { value: "EDIT: 000 ms", label: "to inspect one part" },
    ],
    overview:
      "Defect Inspection is a self-initiated project, not built for a client. It shows how a computer vision system can take over a repetitive quality check: looking at every machined part as it passes a camera, finding scratches, dents, cracks and chips, and deciding whether the part passes. It covers the whole chain: the image pipeline, the models, the service that runs them and the dashboard a line team would use.",
    challenges: [
      { title: "Checking by eye does not scale", text: "People inspecting parts get tired, and two inspectors rarely agree on a borderline scratch. Defects slip through late in a shift." },
      { title: "Defects look very different", text: "A hairline crack, a shallow dent and a chipped edge have little in common, so a single rule does not catch them all." },
      { title: "Conditions keep changing", text: "Parts sit slightly differently each time and lighting drifts through the day. A system that only works under perfect conditions is no use on a real line." },
      { title: "Both mistakes cost money", text: "Missing a bad part ships a defect. Rejecting good parts wastes material and time. The system has to be tuned for both, and proven on parts it has not seen." },
    ],
    solutions: [
      { title: "Find and align every part", text: "Each image is searched for the part, which is centred and aligned to a reference, so small shifts in position and lighting do not matter." },
      { title: "Compare with a good part", text: "A reference built from defect-free parts shows what normal looks like at every pixel. Anything that differs by more than the normal variation is marked." },
      { title: "Tell defects from harmless marks", text: "Marked areas are measured and classified as scratch, dent, crack or chip. Dust and light reflections are filtered out so they do not cause false rejects." },
      { title: "Tune on one set, test on another", text: "Thresholds are chosen on a validation set. The results reported here come from a separate test set the system had never seen." },
      { title: "Decide, record and show", text: "Each part gets a pass or fail and an annotated image. A FastAPI service stores every result and a React dashboard shows them to the line team." },
    ],
    outcomes: [
      { value: "EDIT: 00%", title: "Defective parts caught", text: "EDIT: detection rate on N test parts, and the split by defect type (scratch, dent, crack, chip)." },
      { value: "EDIT: 0%", title: "Good parts kept moving", text: "EDIT: false-reject rate on the same test set." },
      { value: "EDIT: 000 ms", title: "Fast enough for the line", text: "EDIT: time to inspect one part, and the hardware it was measured on." },
      { title: "A record of every inspection", text: "Every result is stored with its annotated image, so any decision can be reviewed later." },
    ],
    closing:
      "EDIT: one sentence with your real result, for example what share of defects it caught and how many good parts it kept moving.",
  },

];

// Drafts stay off the public site: no page, no card, no sitemap entry. Build with NEXT_PUBLIC_SHOW_DRAFTS=1 to preview them.
export const caseStudies = published(allCaseStudies);
// A published case study must not carry unfinished "EDIT:" placeholders.
assertFinished("Case study", caseStudies);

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

// ---- Client testimonials -------------------------------------------------------------------------------------
// Real quotes from real clients only. Nothing shows on the site until at least one entry is finished.
// To add one: copy the template below, replace every "EDIT:" with the client's own words and details (with their
// permission), and delete the `draft: true` line. `project` is optional: a case study id such as "cordial".
// Preview the layout with NEXT_PUBLIC_SHOW_DRAFTS=1. The build fails if "EDIT:" text is left in a published entry.
const allTestimonials = [
  {
    id: "template-1",
    draft: true,
    quote: "EDIT: one or two sentences from a real client, in their own words. Say what changed for their business.",
    name: "EDIT: Client name",
    role: "EDIT: Their job title",
    company: "EDIT: Company",
    project: "",
  },
];
export const testimonials = published(allTestimonials);
assertFinished("Testimonial", testimonials);

// ---- Starting prices -------------------------------------------------------------------------------------------
// One entry per service (`key` matches `services` above). Nothing shows until at least one entry is finished.
// To publish a price: replace every "EDIT:" with your real number, scope and timeline, and delete `draft: true`.
// Delete the entries for services you would rather not price. Preview with NEXT_PUBLIC_SHOW_DRAFTS=1.
// The build fails if "EDIT:" text is left in a published entry.
const allPricing = [
  { id: "web", key: "web", draft: true, from: "EDIT: $0,000", timeline: "EDIT: 0 to 0 weeks",
    covers: ["EDIT: what the starting price includes", "EDIT: second included item", "EDIT: third included item"] },
  { id: "mobile", key: "mobile", draft: true, from: "EDIT: $0,000", timeline: "EDIT: 0 to 0 weeks",
    covers: ["EDIT: what the starting price includes", "EDIT: second included item", "EDIT: third included item"] },
  { id: "ai", key: "ai", draft: true, from: "EDIT: $0,000", timeline: "EDIT: 0 to 0 weeks",
    covers: ["EDIT: what the starting price includes", "EDIT: second included item", "EDIT: third included item"] },
  { id: "vision", key: "vision", draft: true, from: "EDIT: $0,000", timeline: "EDIT: 0 to 0 weeks",
    covers: ["EDIT: what the starting price includes", "EDIT: second included item", "EDIT: third included item"] },
  { id: "backend", key: "backend", draft: true, from: "EDIT: $0,000", timeline: "EDIT: 0 to 0 weeks",
    covers: ["EDIT: what the starting price includes", "EDIT: second included item", "EDIT: third included item"] },
  { id: "existing", key: "existing", draft: true, from: "EDIT: $000", timeline: "EDIT: 0 to 0 days",
    covers: ["EDIT: what the starting price includes", "EDIT: second included item", "EDIT: third included item"] },
];
export const pricing = published(allPricing);
assertFinished("Pricing entry", pricing);

// EDIT: these describe how you like to work. Adjust to match your real process.
export const process = [
  {
    title: "Free consultation",
    time: "1 hour, free",
    text: "We look at how your business runs today and where technology could make it faster and easier. You leave with clear, practical recommendations and no obligation.",
    points: ["Where time and effort are being lost today", "Who the users are and what success looks like", "Constraints: timeline, budget and any existing systems"],
  },
  {
    title: "Proposal",
    time: "Within a few days",
    text: "A written proposal covering scope, milestones, deliverables and pricing.",
    points: ["What is in scope, and what is not", "Milestones, each with a clear deliverable", "A fixed price per milestone, or a weekly rate for open-ended work"],
  },
  {
    title: "Build & review",
    time: "Weekly",
    text: "Weekly progress demos on a staging environment, with the code in your repository from day one.",
    points: ["A weekly demo of working software", "A staging site you can click through at any time", "Written updates, with email for quick questions"],
  },
  {
    title: "Launch & support",
    time: "After go-live",
    text: "Production deployment, handover documentation and post-launch support.",
    points: ["Deployment with separate staging and production", "Handover documentation for you and your team", "Post-launch support, then a plan for what comes next"],
  },
];

// EDIT: the ways you are happy to be hired. These follow the answers in the FAQ below.
export const engagement = [
  { title: "Fixed-price milestones", text: "For well-defined projects. The scope is agreed up front and each milestone has a fixed price, so you know the cost before the work starts." },
  { title: "Weekly billing", text: "For ongoing or open-ended work, such as a product that keeps evolving. Billed weekly, with progress visible in a weekly demo." },
  { title: "Review first", text: "For an existing codebase. A short code review comes first to identify risks and priorities, then we agree a plan." },
];

// What a client can count on, whichever way we work. Used on the home and process pages.
export const whyMe = [
  { title: "One accountable team", text: "The interface, the API, the data model and the AI integration are handled by one team that works together on your product: fewer hand-offs, faster decisions and a product that stays consistent as it grows." },
  { title: "Fixed-price milestones", text: "Scope and price are agreed per milestone before the work starts, so there are no surprises on the invoice." },
  { title: "You own the code", text: "All code, accounts and infrastructure belong to you from day one, and your repository holds the work from the first commit." },
  { title: "Hours that overlap with yours", text: "We work on Pakistan Standard Time (UTC+5), which overlaps with Gulf and UK business hours, and we schedule calls around US clients." },
];

// What I ask of a client in return.
export const clientNeeds = [
  { title: "A clear goal", text: "It can be rough. Working out the details together is what the discovery call is for." },
  { title: "One decision-maker", text: "Someone who can review the weekly demo and give feedback, so work keeps moving." },
  { title: "Access to what exists", text: "Designs, brand assets, and any existing code, accounts or documentation the project builds on." },
];

// Sectors the work has covered, taken from the case studies and the project library.
export const industries = [
  "Healthcare", "Sales & voice AI", "E-commerce & retail", "Construction", "Collectibles", "Education",
  "FinTech", "Travel & hospitality", "Legal tech", "Recruitment", "Logistics", "Wellbeing",
];

// How the day-to-day work feels. Shown on the About page.
export const principles = [
  { title: "Ownership, end to end", text: "We take a feature from the database to the screen, including authentication, background jobs and infrastructure, not only the parts users see." },
  { title: "Plain-English communication", text: "Clear written updates and candid technical advice, so you can make decisions without needing to read code." },
  { title: "Built to be handed over", text: "Documented, in your repository and on your accounts, so your team or another developer can carry on without us." },
  { title: "Honest recommendations", text: "A rewrite is recommended only when it is genuinely the more cost-effective option, and a smaller scope when that serves you better." },
];

// The toolbox, grouped for the About page.
export const toolboxGroups = [
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Back end", items: ["Node.js", "Express", "Python (Flask, FastAPI)", "Socket.io"] },
  { group: "Data", items: ["MongoDB", "PostgreSQL", "MySQL", "Supabase"] },
  // EDIT: OpenCV and PyTorch are the standard computer-vision tools. Keep what you really use.
  { group: "AI & vision", items: ["OpenAI", "LangChain", "Qdrant", "Deepgram", "OpenCV", "PyTorch"] },
  { group: "Services", items: ["Stripe", "Twilio", "Firebase"] },
];

export const facts = [
  { term: "Based in", value: "Multan, Pakistan · PKT (UTC+5)" },
  { term: "Founder", value: "Abdul Hadi, BS Computer Science, PMAS Arid University" },
  { term: "Experience", value: "5+ years, 35+ web and mobile products" },
  { term: "Works with", value: "Founders, agencies and product teams" },
];

export const toolbox = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "MySQL", "Supabase",
  "Socket.io", "OpenAI", "LangChain", "Qdrant", "Deepgram", "Twilio", "Stripe", "Firebase", "Tailwind CSS",
];

// EDIT: answers describe your terms. Change anything that doesn't match how you work.
export const faqs = [
  {
    q: "Can I talk to you before committing to anything?",
    a: "Yes. Every engagement starts with a free 1-hour consultation. We look at how your business runs today and where technology could make it faster and easier. It costs nothing and there is no obligation.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. Much of our work has been for clients in the UK, Saudi Arabia, the UAE and Australia. We work on Pakistan Standard Time (UTC+5), which overlaps with Gulf and UK business hours, and we schedule calls to suit clients in the US.",
  },
  {
    q: "Fixed price or hourly?",
    a: "Both are available. Well-defined projects are quoted at a fixed price per milestone; ongoing or open-ended work is billed weekly.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. We begin with a short code review to identify risks and priorities, then we agree on a plan. A rewrite is recommended only when it is genuinely the more cost-effective option.",
  },
  {
    q: "Who owns the code?",
    a: "You do. All code, accounts and infrastructure belong to you from day one.",
  },
  {
    q: "Can you start without finished designs?",
    a: "Yes. We work from Figma designs when they are available; otherwise we build a clean, accessible interface on an established component system that can be refined later.",
  },
  {
    q: "Can you work with the cameras we already have?",
    a: "Usually. Most IP and CCTV cameras can stream video that software can analyse. We check your setup in the consultation and decide whether the processing should run on your premises, so footage stays with you, or in the cloud.",
  },
  {
    q: "How quickly do you respond?",
    a: "Within 24 hours on working days. Email is the best way to reach us, or request a free consultation and we will confirm a time.",
  },
];

export const projectTypes = ["Web app / SaaS", "Mobile app", "AI integration", "Computer vision", "API / backend", "Improve an existing app", "Other"];
export const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1 – 3 months", "Exploring options"];

// The free 1-hour consultation: the main call to action across the site. Written for business owners, not engineers.
// EDIT: adjust the wording if the way you run the meeting differs.
export const consultation = {
  title: "Free 1-hour consultation",
  short: "Free consultation",
  duration: "1 hour",
  topics: [
    { title: "How your business runs today", text: "We walk through a normal week: the people, tools and handovers involved. We ask the questions that show where work really piles up." },
    { title: "Where time and money are lost", text: "Repeated manual tasks, spreadsheets doing the job of software, slow approvals, and leads or customers that slip through the gaps." },
    { title: "What to automate, and what to leave alone", text: "Workflows, AI assistants, voice agents and document processing: where each one pays off, and where it is not worth the effort." },
    { title: "What your cameras and images could do", text: "If you record video or collect photos and scans, computer vision can turn them into counts, checks and alerts, instead of footage nobody has time to watch." },
    { title: "Your product or idea", text: "Planning something new? We test the scope, decide what the first release should include and identify the risks early." },
    { title: "What to do first", text: "A sensible order of work, a realistic sense of the effort involved and the likely options, so you can decide with confidence." },
  ],
  audience: [
    { title: "Business owners and operators", text: "Clinics, retailers, contractors, logistics and service businesses whose teams spend too much time on repetitive work." },
    { title: "Founders and product leads", text: "People with an idea or an early product who want a second opinion before committing a budget." },
    { title: "Teams with an existing system", text: "Software that has become slow, fragile or hard to change, and a decision to make about what to do with it." },
  ],
  prepare: [
    "A few sentences about your business and the problem you would like solved",
    "The tools and systems you use today, even if they are only spreadsheets",
    "What a good result would look like in the next six to twelve months",
  ],
  steps: [
    { title: "Request a time", text: "Send the short form with a day and time that suit you, and your time zone." },
    { title: "We confirm by email", text: `Within 24 hours, with a confirmed time and a link to the video call.` },
    { title: "We meet for one hour", text: "A focused conversation about your business, with practical ideas as we go." },
    { title: "You decide what is next", text: "You leave with clear recommendations. If you would like to go further, we send a written proposal." },
  ],
  takeaway: "Whether or not we work together, you leave with a clearer view of where technology can help your business, what it would take and what to do first.",
  faqs: [
    { q: "Is the consultation really free?", a: "Yes. It costs nothing and there is no obligation to hire us. If it makes sense to work together we will send a written proposal; if not, you still leave with clear recommendations." },
    { q: "Do I need a technical background?", a: "No. Bring the business problem and we will explain the options in plain English." },
    { q: "How does the meeting take place?", a: "On an online video call. After you send the form we confirm a time and email you the link. We work on Pakistan Standard Time (UTC+5), which overlaps with Gulf and UK hours, and we schedule calls around clients in Australia and the US." },
    { q: "What if I only have an idea?", a: "That is a good time to talk. We can shape the idea, decide what the first version should include and what to leave for later." },
  ],
};

// "What would you like to discuss?" options on the consultation form.
export const discussOptions = [
  "Speeding up a manual process",
  "Automating with AI",
  "Computer vision",
  "A new web or mobile app",
  "Improving an existing product",
  "Not sure yet",
];
