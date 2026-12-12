// Long-form content for /services/<slug>. The short card copy shown on the home page lives in portfolio.js
// (`services`); the slug here matches its `key`.
//
// Everything below is written from what the case studies, the product library and the FAQ already state.
// EDIT: where a sentence names a tool or a process, make sure it matches how you really work.

export const servicePages = {
  web: {
    metaTitle: "SaaS and web app development",
    metaDescription:
      "Custom SaaS platforms, dashboards and client portals in React and Next.js, with logins, roles, payments and admin tools built in. Fixed-price milestones, and you own the code.",
    h1: "SaaS and web app development",
    lead:
      "Customer-facing products that people can sign up for, pay for and rely on. Built in Next.js and React, with the logins, roles, payments and admin tools a real business needs from day one.",
    bestFor: [
      "Founders turning an idea into a product customers can pay for",
      "Agencies that need a dependable full-stack partner for client builds",
      "Businesses replacing spreadsheets and manual work with a custom portal or dashboard",
    ],
    problems: [
      { title: "An idea that has to become a product", text: "Choosing the stack, scoping a first release and getting something real in front of users before the budget runs out." },
      { title: "Different users, different views", text: "Customers, staff and admins each need to see and do different things. Getting roles and permissions right early avoids painful rework." },
      { title: "Taking payments reliably", text: "Subscriptions, free trials and billing have to work before the first paying customer arrives." },
      { title: "A website that does not convert", text: "Slow, dated or confusing sites lose visitors who were ready to get in touch." },
    ],
    included: [
      { title: "Next.js and React front end", text: "Fast, responsive, accessible interfaces on a component system you can extend." },
      { title: "Logins and roles", text: "Email OTP, Google and Apple sign-in, and role-based access for admins, staff and customers." },
      { title: "Admin dashboards", text: "Tools for your team to manage users, content and data without calling a developer." },
      { title: "Stripe subscriptions and billing", text: "Plans, free trials and recurring billing, as built for the Woodward platform." },
      { title: "API and database", text: "A secure API and a well-designed database in PostgreSQL, MongoDB or Supabase." },
      { title: "Staging and production", text: "Separate environments, so every release is reviewed before it goes live." },
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "MongoDB", "Supabase", "Stripe", "React Query"],
    work: ["woodward", "precision", "toytale", "blackpearls"],
    topic: "SaaS & web app",
    faqs: [
      { q: "How long does a SaaS product take to build?", a: "It depends on scope. After the discovery call you receive a written proposal with milestones, so you can see what ships and when, and what each stage costs." },
      { q: "Do I need designs before we start?", a: "No. I work from Figma designs when they are available; otherwise I build a clean, accessible interface on an established component system that can be refined later." },
      { q: "Where will it be hosted?", a: "Wherever suits the project. Vercel and Netlify are common for the front end, with separate staging and production environments. The accounts are yours." },
      { q: "Can you add features to a product that already exists?", a: "Yes. That is a separate service with its own starting point, a short code review. See Improve an existing product." },
    ],
  },

  mobile: {
    metaTitle: "AI-powered iOS and Android app development",
    metaDescription:
      "iOS and Android apps with AI at their core, from prototype to App Store and Google Play release, backed by real-time APIs and push notifications.",
    h1: "AI-powered iOS and Android apps",
    lead:
      "Mobile apps with AI at their core, from first prototype to App Store and Google Play release, backed by real-time APIs and push notifications.",
    bestFor: [
      "Startups building a consumer or business app around AI chat, voice or recommendations",
      "Companies extending an existing web product to mobile",
      "Teams that want one person to handle the build and the store submission",
    ],
    problems: [
      { title: "One idea, two platforms", text: "Users expect the app on both iPhone and Android, with the same quality on each." },
      { title: "AI that feels natural on a phone", text: "Chat, voice and recommendations have to feel quick and natural, even on a patchy connection." },
      { title: "Store review and release", text: "Apple and Google each have their own rules. A rejected submission can cost weeks." },
      { title: "Keeping users coming back", text: "Push notifications, reminders and real-time sync bring people back, when they are built well." },
    ],
    included: [
      { title: "AI chat, voice and recommendations", text: "Assistants, story generators and recommenders, as in the apps listed under Work." },
      { title: "Push notifications", text: "Firebase Cloud Messaging for reminders, updates and re-engagement." },
      { title: "Real-time sync", text: "Socket.io for chat and live updates between devices and your backend." },
      { title: "Secure sign-in", text: "Email OTP, Google and Apple sign-in." },
      { title: "Premium plans", text: "Free and premium tiers where the product calls for them." },
      { title: "Store listing and release", text: "Preparing the listing, submitting for review and shipping to the App Store and Google Play." },
    ],
    stack: ["iOS", "Android", "Firebase FCM", "Socket.io", "OpenAI", "Node.js", "Express", "MongoDB"],
    // EDIT: add the mobile framework here (for example native, React Native or Flutter) once you want it named on the site.
    work: [],
    showApps: true,
    topic: "mobile app",
    faqs: [
      { q: "Do you publish the app to the App Store and Google Play?", a: "Yes. I prepare the listing, handle submission and review, and ship the release. Several of the apps shown on this site are live on the App Store and Google Play." },
      { q: "Can the app use my existing backend?", a: "Yes. If you already have an API, I connect to it. If not, I build one as part of the project." },
      { q: "Can you add AI features to an app that already exists?", a: "Yes. See AI integration, which covers chat, voice and search over your own data." },
      { q: "Who owns the app and the store accounts?", a: "You do. The code, the developer accounts and the infrastructure belong to you from day one." },
    ],
  },

  ai: {
    metaTitle: "AI integration, agents and voice assistants",
    metaDescription:
      "Practical AI built into your product or workflow: search and chat over your own data, AI agents, voice assistants and speech-to-text, engineered to be reliable in production.",
    h1: "AI integration, agents and voice assistants",
    lead:
      "Practical AI built into the product or workflow you already have: search over your own data, voice and chat agents, and automation, engineered to be reliable in production rather than impressive in a demo.",
    bestFor: [
      "Teams adding AI features to an existing product",
      "Businesses automating documentation, support or outbound calling",
      "Founders building an AI-first product",
    ],
    problems: [
      { title: "AI that makes things up", text: "Answers should come from your own data, with a source you can check." },
      { title: "Slow, robotic conversations", text: "A voice agent needs low-latency, two-way audio to hold a natural conversation." },
      { title: "Repetitive work that never ends", text: "Writing notes, finding the right codes, calling a list. Work that AI can draft and a person can review." },
      { title: "From demo to production", text: "A prototype is easy. Handling errors, cost, privacy and many users at once is the real job." },
    ],
    included: [
      { title: "Search and chat over your data", text: "Retrieval with LangChain and a vector database such as Qdrant, so answers are grounded in your documents." },
      { title: "AI agents and workflows", text: "Multi-step automation that fits the way your team already works." },
      { title: "Voice assistants", text: "Live two-way audio between Twilio and the OpenAI Realtime API, as built for the AI Voice Outreach platform." },
      { title: "Speech-to-text and summaries", text: "Deepgram transcription turned into structured notes and call summaries." },
      { title: "A person in the loop", text: "Review steps where they matter, such as a clinician signing off a drafted note." },
      { title: "Secure integration", text: "Connections to your systems and data, designed to send only what each service needs." },
    ],
    stack: ["OpenAI", "LangChain", "Qdrant", "Deepgram", "Twilio", "FastAPI", "Node.js", "Supabase"],
    work: ["cordial", "voice", "woodward"],
    topic: "AI integration",
    faqs: [
      { q: "How do you stop the AI giving wrong answers?", a: "By grounding answers in your own documents through retrieval, showing where an answer came from, and keeping a person in the loop for decisions that matter. No system is perfect, so we test against real examples before launch." },
      { q: "Which AI models do you use?", a: "OpenAI most often, alongside Deepgram for speech. The right choice depends on the task, the cost and your privacy requirements." },
      { q: "What happens to our data?", a: "We decide that together before anything is built. I explain how each service handles data so you can choose with the facts in front of you, and I design the system to send only what it needs." },
      { q: "Can you add AI to a product we already have?", a: "Yes, and that is the most common starting point. I fit it to your existing stack rather than asking you to rebuild." },
    ],
  },

  backend: {
    metaTitle: "API and backend development",
    metaDescription:
      "Secure, documented APIs and backends for web and mobile apps: authentication, databases, real-time events, scheduled jobs and integrations, with separate staging and production.",
    h1: "API and backend development",
    lead:
      "Secure, documented backends that power your web and mobile apps: clean APIs, well-designed databases, authentication, background jobs and the integrations your product depends on.",
    bestFor: [
      "Product teams whose front end has outgrown its backend",
      "Mobile apps that need a reliable, real-time API",
      "Businesses connecting payments, messaging or calling into one system",
    ],
    problems: [
      { title: "An API that is hard to build on", text: "Inconsistent endpoints and missing documentation slow every new feature." },
      { title: "Sign-in and security", text: "Authentication and access control have to be right from the start, because they are expensive to retrofit." },
      { title: "Integrations that break", text: "Payments, messaging, calling and notifications each have their own quirks and failure modes." },
      { title: "Releases that feel risky", text: "Without separate staging and production, every deployment is a gamble." },
    ],
    included: [
      { title: "REST APIs and real-time events", text: "Documented endpoints, plus WebSockets or Socket.io where updates need to be live." },
      { title: "Authentication", text: "Email OTP, Google and Apple sign-in, and role-based permissions." },
      { title: "Database design", text: "A sound data model in MongoDB, PostgreSQL, MySQL or Supabase." },
      { title: "Scheduled jobs and integrations", text: "Background tasks, plus Stripe, Twilio and Firebase push notifications." },
      { title: "Documentation", text: "API documentation your own team, or the next developer, can pick up." },
      { title: "Staging and production", text: "Separate environments, so every release is routine." },
    ],
    stack: ["Node.js", "Express", "TypeScript", "Python (Flask, FastAPI)", "MongoDB", "PostgreSQL", "MySQL", "Supabase", "Socket.io", "Stripe", "Twilio"],
    work: ["precision", "voice", "cordial"],
    topic: "API & backend",
    faqs: [
      { q: "Do you document the APIs you build?", a: "Yes. Documented endpoints are part of the work, so your team can build on them without needing me." },
      { q: "Can you work with our existing database?", a: "Yes. I begin by reviewing what is there, then agree what to keep, change or migrate." },
      { q: "Do you set up staging and production?", a: "Yes. Separate environments are standard, so every release is reviewed before it reaches users." },
      { q: "Is there an open-source example I can look at?", a: "Yes. Companion is an open-source backend for an AI companion app, on my GitHub profile." },
    ],
  },

  existing: {
    metaTitle: "Improve and take over an existing product",
    metaDescription:
      "Performance tuning, refactoring and new features on an existing MERN or Next.js app. It starts with a short code review, and a rewrite is only recommended when it is the more cost-effective option.",
    h1: "Improve an existing product",
    lead:
      "Already have a product? I tune performance, refactor without costly rewrites and ship new features on existing MERN and Next.js apps, starting with a short code review so we agree priorities before any work begins.",
    bestFor: [
      "Teams whose previous developer has moved on",
      "Products that have become slow, fragile or hard to change",
      "Businesses that want new features without starting again",
    ],
    problems: [
      { title: "A codebase nobody wants to touch", text: "Every change risks breaking something else, so the roadmap stalls." },
      { title: "Slow pages and growing bugs", text: "Performance and reliability problems that hurt users and conversions." },
      { title: "A developer who has left", text: "Knowledge that lived in one person's head, and no documentation." },
      { title: "Unsure whether to rewrite", text: "A rewrite is costly and risky. It is sometimes necessary, but often it is not." },
    ],
    included: [
      { title: "Code review", text: "A short review that identifies risks and priorities, and gives you a plan to approve." },
      { title: "Performance and reliability fixes", text: "Faster pages, fewer errors and sturdier releases." },
      { title: "Refactoring in small steps", text: "Improving the code while the product keeps running, rather than stopping for a rewrite." },
      { title: "New features", text: "Built to fit the existing architecture and style." },
      { title: "Bug fixing and maintenance", text: "Ongoing support, billed weekly, for products that keep evolving." },
      { title: "Documentation and handover", text: "So the next developer, or your own team, can carry on." },
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "TypeScript"],
    work: [],
    topic: "existing product",
    faqs: [
      { q: "Can you take over an existing codebase?", a: "Yes. I begin with a short code review to identify risks and priorities, then we agree on a plan. A rewrite is recommended only when it is genuinely the more cost-effective option." },
      { q: "Will you tell me to rewrite everything?", a: "Only if that is genuinely the more cost-effective route. Where I can, I fix problems in smaller steps while the product keeps running, so you are not paying for a rebuild you do not need." },
      { q: "Who owns the code afterwards?", a: "You do. All code, accounts and infrastructure belong to you from day one." },
      { q: "Can we keep working together after the first fix?", a: "Yes. Ongoing work is billed weekly, with a weekly demo so you can see what has changed." },
    ],
  },
};
