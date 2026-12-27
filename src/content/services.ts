import type { ServiceSlug } from "./service-links";

export type { ServiceSlug };

export type Service = {
  slug: ServiceSlug;
  title: string;
  /** One or two lines, used on cards. */
  description: string;
  imageAlt: string;
  /** Page at /services/[slug]. */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  capabilities: { name: string; detail: string }[];
  /** Problems this service solves: the situation, then what we do about it. */
  problems: { problem: string; answer: string }[];
  stack: string[];
  faq: { q: string; a: string }[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    description: "Fast websites and web apps, built around what your customers came to do.",
    imageAlt: "3D render of layered browser windows: a wireframe behind a finished shop website, with a code window in front",
    heading: "Web development for businesses in Pakistan and beyond",
    metaTitle: "Web Development Services in Pakistan",
    metaDescription: "Business websites, online stores, SaaS platforms and custom web apps. SochiX designs, builds and launches fast, search-friendly sites from Pakistan.",
    intro: [
      "Your website is often the first conversation a customer has with your business. We design and build sites that load quickly, read clearly on a phone and lead visitors to one next step.",
      "We handle the whole job: structure, design, development, hosting setup and launch. You get the code and a short guide to running it.",
    ],
    capabilities: [
      { name: "Business websites", detail: "Clear pages that explain what you offer and make it easy to get in touch." },
      { name: "E-commerce solutions", detail: "Product pages, cart, checkout and order handling that fit how you sell." },
      { name: "SaaS platforms", detail: "Sign-in, roles, dashboards and billing for software you sell online." },
      { name: "Custom web applications", detail: "Portals and internal tools your team opens in a browser." },
      { name: "Full-stack development", detail: "One team for the interface, the server and the database." },
    ],
    problems: [
      { problem: "Your site is slow or hard to use on a phone", answer: "We rebuild around the phone first, and test loading speed before launch." },
      { problem: "Visitors leave without getting in touch", answer: "Each page leads to one clear next step, with the form or WhatsApp close by." },
      { problem: "You want to sell or take bookings online", answer: "We build the catalogue, checkout and order handling around how you already work." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Vercel"],
    faq: [
      { q: "Which technology do you build websites with?", a: "Usually Next.js and React with a Postgres database, because they are fast, widely used and easy for another developer to take over. If you already run on something else, we'll work with it where that makes sense." },
      { q: "Will my website be ready for Google?", a: "Yes. We include page titles, descriptions, a sitemap, structured data and fast loading as part of the build. Ranking also depends on your content, your competitors and links from other sites, so nobody can promise a position." },
      { q: "Can I update the website myself?", a: "Yes, if you want to. We can add an editor for the parts you change often, such as products, prices or posts, and show you how to use it." },
    ],
    related: ["software-development", "digital-marketing", "mobile-app-development"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Android and iPhone apps that feel natural and stay quick on everyday devices.",
    imageAlt: "3D render of two smartphones showing app screens, with a delivery notification floating in front",
    heading: "Mobile app development for Android and iPhone",
    metaTitle: "Mobile App Development in Pakistan",
    metaDescription: "Android, iOS and cross-platform apps designed for real phones and real connections. SochiX takes your app from first screens to store release.",
    intro: [
      "A good app does one important thing quickly. We start with that task, design the few screens it needs, and test on ordinary phones as well as the newest ones.",
      "For most businesses we recommend one shared codebase for Android and iPhone. It costs less to build and keeps both versions in step.",
    ],
    capabilities: [
      { name: "Android applications", detail: "Built for the wide range of devices your customers own." },
      { name: "iOS applications", detail: "Apps that follow the patterns iPhone users expect." },
      { name: "Cross-platform applications", detail: "One codebase for both stores, with shared features and updates." },
      { name: "Mobile-first experiences", detail: "Web apps that work like an app without a download." },
    ],
    problems: [
      { problem: "Customers come back often and a website feels slow", answer: "An app opens in one tap, remembers them and works on a weak connection." },
      { problem: "Your team works in the field", answer: "We put the few things they need on a phone, with camera, location and offline use." },
      { problem: "You can't justify two separate apps", answer: "One shared codebase covers Android and iPhone." },
    ],
    stack: ["React Native", "Expo", "TypeScript", "Swift", "Kotlin", "Firebase", "REST APIs"],
    faq: [
      { q: "Do I need an app or a mobile website?", a: "If people will use it every week, or it needs the camera, location, notifications or offline access, an app makes sense. If they visit now and then, a good mobile website is cheaper and easier to reach. We'll tell you if you don't need an app." },
      { q: "Can you publish the app in the stores?", a: "Yes. We prepare the listing and submit it through your own Google Play and Apple developer accounts, so the app belongs to you. Apple and Google decide on approval." },
      { q: "What happens after the app is released?", a: "Apps need updates as Android and iOS change. We can agree a support plan, or hand the code and store accounts to your own team." },
    ],
    related: ["web-development", "software-development", "agentic-ai"],
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI",
    description: "AI agents that use your data and tools to finish tasks, with you in control.",
    imageAlt: "3D render of a glass core connected to a network of glass, metal and glowing nodes",
    heading: "AI agent development for everyday business work",
    metaTitle: "AI Agent Development & Agentic AI",
    metaDescription: "AI agents, assistants and RAG systems that read your data, use your tools and ask before important steps. Built by SochiX for businesses in Pakistan and abroad.",
    intro: [
      "A chatbot answers. An agent gets something done: it reads a message, looks up the order, drafts the reply and updates your system.",
      "We decide with you which steps an agent may take alone and which need a person. Every action is logged, so you can see what it did and why.",
    ],
    capabilities: [
      { name: "AI agents", detail: "Software that completes multi-step tasks using your own tools." },
      { name: "Intelligent AI assistants", detail: "Help for customers or staff, in the language they use." },
      { name: "LLM-powered applications", detail: "Products with language models built into the workflow." },
      { name: "RAG-based systems", detail: "Answers drawn from your documents, with the source shown." },
      { name: "AI-powered business solutions", detail: "Sorting, summarising and checking work that slows your team down." },
    ],
    problems: [
      { problem: "Your team answers the same questions every day", answer: "An assistant drafts or sends the routine replies and passes on the rest." },
      { problem: "Information is spread across documents and chats", answer: "A search system answers from your own files and shows the source." },
      { problem: "You want to try AI without a big commitment", answer: "We start with one real task and measure it before going further." },
    ],
    stack: ["Python", "TypeScript", "LLM APIs", "RAG", "Vector search", "n8n", "PostgreSQL"],
    faq: [
      { q: "What is an AI agent, and how is it different from a chatbot?", a: "A chatbot replies to messages. An AI agent can also take steps towards a goal: look up a record, check a document, update a system or hand a case to a person." },
      { q: "Can AI agents make mistakes?", a: "Yes. Language models can be wrong, so we limit what an agent can touch, test it on your real cases and keep a person in charge of decisions about money, customers and data." },
      { q: "Will my business data stay private?", a: "We choose the model provider and hosting with you, share only the data a task needs, and keep access keys out of the code. We'll explain where data goes before anything is connected." },
    ],
    related: ["business-automation", "software-development", "cybersecurity"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    description: "Connect your apps so orders, leads and follow-ups move on their own.",
    imageAlt: "3D render of metal modules linked by glowing pipes, like steps in a workflow",
    heading: "Business automation with n8n and AI",
    metaTitle: "Business Automation & n8n Services",
    metaDescription: "Workflow, CRM and AI-powered automation that connects the apps you already use. SochiX builds n8n workflows for businesses in Pakistan and internationally.",
    intro: [
      "Copying an order from one app to another takes a minute. Doing it fifty times a day takes a job. We connect the tools you already use, so routine work happens in the background.",
      "We start with one process, measure what it saves, then move to the next. You can see each step running and pause it at any time.",
    ],
    capabilities: [
      { name: "Workflow automation", detail: "Orders, approvals, reminders and reports that run by themselves." },
      { name: "n8n integrations", detail: "Workflows on a tool you can host and own." },
      { name: "AI-powered automation", detail: "Reading, sorting and drafting, where simple rules aren't enough." },
      { name: "CRM automation", detail: "New enquiries captured, assigned and followed up." },
      { name: "Business process optimization", detail: "Finding the steps to remove before automating the rest." },
    ],
    problems: [
      { problem: "Staff copy data between apps and spreadsheets", answer: "We connect the apps, so a record is entered once and arrives everywhere." },
      { problem: "Leads or orders get missed on busy days", answer: "Each one is captured, assigned and followed up automatically." },
      { problem: "The same report is prepared every week", answer: "It builds itself and lands in your inbox." },
    ],
    stack: ["n8n", "REST APIs", "Webhooks", "Google Workspace", "WhatsApp Business", "CRM tools", "PostgreSQL"],
    faq: [
      { q: "Which tasks can a business automate first?", a: "Start with work that is repeated often, follows clear rules and moves data between apps. Common examples are sending new enquiries to a CRM, order updates, invoice reminders and weekly reports." },
      { q: "Do I have to change the software I use?", a: "Usually not. If your apps have an integration or an API, we connect them as they are. We'll tell you early if one of them can't be connected." },
      { q: "What happens if an automation fails?", a: "We add alerts and a retry for the steps that matter, so someone knows quickly and nothing disappears silently." },
    ],
    related: ["agentic-ai", "software-development", "digital-marketing"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Find the weak points in your systems, and fix what matters first.",
    imageAlt: "3D render of a metal and glass shield with a white padlock at its centre",
    heading: "Cybersecurity services for growing businesses",
    metaTitle: "Cybersecurity Services in Pakistan",
    metaDescription: "Security assessments, web application security, vulnerability checks and staff awareness for growing businesses. Clear findings, ranked by risk, from SochiX.",
    intro: [
      "Most attacks on smaller businesses use known gaps: a weak password, an old plugin, an open admin page. We look for those first.",
      "You get a short report in plain language: what we found, what it could lead to and what to fix first. We only test systems you own or have written permission to test.",
    ],
    capabilities: [
      { name: "Security assessments", detail: "A review of your accounts, website and setup against common risks." },
      { name: "Web application security", detail: "Checks based on the OWASP Top 10, with fixes for your developers." },
      { name: "Vulnerability assessments", detail: "Finding outdated software and exposed services." },
      { name: "Security consulting", detail: "Practical decisions on access, backups and monitoring." },
      { name: "Security awareness solutions", detail: "Short sessions that help staff spot phishing and scams." },
    ],
    problems: [
      { problem: "You've never had your systems checked", answer: "We review the most common gaps first and rank what we find by risk." },
      { problem: "You store customer data or take payments", answer: "We test the website and its access rules, and help your developers fix them." },
      { problem: "A client asks how you protect their data", answer: "You get a clear written report you can act on and share." },
    ],
    stack: ["OWASP Top 10", "Burp Suite", "Nmap", "Wazuh", "Linux", "Cloudflare"],
    faq: [
      { q: "Will a security assessment disrupt my website?", a: "We agree the scope and timing with you before we start, and avoid tests that could take a live system down." },
      { q: "Can you guarantee we won't be hacked?", a: "No, and nobody honestly can. We reduce the most likely risks, help you notice problems sooner and make sure you can recover." },
      { q: "What do I receive at the end?", a: "A written report with each finding, how serious it is, how to fix it and in what order. We go through it with you, and can check the fixes afterwards." },
    ],
    related: ["web-development", "software-development", "agentic-ai"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    description: "Software shaped around the way your business runs.",
    imageAlt: "3D render of a tower of glass and steel floors beside a floating code window",
    heading: "Custom software built around your business",
    metaTitle: "Custom Software Development Company",
    metaDescription: "Business management systems, backends, API integrations and SaaS products. SochiX builds custom software for companies in Pakistan and internationally.",
    intro: [
      "Spreadsheets and off-the-shelf tools work until they don't. When your team spends more time working around software than using it, it's time for something that fits.",
      "We build in small, usable releases. You see working software early, give feedback, and decide what comes next.",
    ],
    capabilities: [
      { name: "Business management systems", detail: "Inventory, orders, staff and accounts in one place." },
      { name: "Backend development", detail: "Reliable services and databases behind your website or app." },
      { name: "API integrations", detail: "Payments, delivery, messaging and other services connected." },
      { name: "SaaS development", detail: "Multi-customer products with accounts, plans and permissions." },
      { name: "Custom software", detail: "Tools for the parts of your work nothing else covers." },
    ],
    problems: [
      { problem: "Key work lives in one person's spreadsheet", answer: "We turn it into a system the whole team can use, with a history of changes." },
      { problem: "You pay for tools that don't talk to each other", answer: "We connect them, or replace several with one." },
      { problem: "Your existing system is hard to change", answer: "We review the code, then improve it step by step or plan a rebuild." },
    ],
    stack: ["TypeScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "Docker", "AWS"],
    faq: [
      { q: "Who owns the software when it's finished?", a: "We agree ownership in writing before work starts. Our normal approach is that code we write for your project is yours once it's paid for, apart from open-source parts, which keep their own licences." },
      { q: "Can you take over an existing system?", a: "Often, yes. We first review the code and tell you whether it's better to improve it or replace it, and why." },
      { q: "How long does custom software take?", a: "It depends on the scope. We split the work into small releases, so you use the first part early instead of waiting for everything." },
    ],
    related: ["web-development", "business-automation", "mobile-app-development"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "Help the right people find you, on search and on social media.",
    imageAlt: "3D render of rising chart columns with a ribbon climbing over them, beside an analytics panel",
    heading: "Digital marketing and SEO that you can measure",
    metaTitle: "Digital Marketing & SEO Services in Pakistan",
    metaDescription: "SEO, social media management, content, branding and paid campaigns with clear reporting. Digital marketing by SochiX for businesses in Pakistan and abroad.",
    intro: [
      "Marketing works when you know who you're talking to and can see what happened next. We set up both before spending on ads.",
      "You get a simple monthly view: what we did, what changed and what we'll do next. We build websites too, so SEO fixes don't wait for another team.",
    ],
    capabilities: [
      { name: "SEO optimization", detail: "Technical fixes, page structure and content for the searches your customers make." },
      { name: "Social media management", detail: "Planning, posting and replies in a consistent voice." },
      { name: "Content strategy", detail: "Topics that answer real questions about what you sell." },
      { name: "Digital branding", detail: "Logo, colours and templates that look the same everywhere." },
      { name: "Performance marketing", detail: "Paid campaigns with a clear goal and a budget you control." },
    ],
    problems: [
      { problem: "You depend on word of mouth", answer: "We build a second source of customers through search and social media." },
      { problem: "You post often but can't tell if it helps", answer: "We track enquiries, not only likes, and report in plain language." },
      { problem: "Your website gets visitors but few enquiries", answer: "We find where people leave and fix the page." },
    ],
    stack: ["Google Search Console", "Google Analytics", "Google Ads", "Meta Ads", "Structured data", "Canva"],
    faq: [
      { q: "How long does SEO take to work?", a: "Google can take days or weeks to pick up changes, and competitive searches usually take months. We report on progress along the way and don't promise positions." },
      { q: "Do I pay for ads on top of your work?", a: "Yes. Ad spend goes directly from you to Google, Meta or another platform, so you always see and control it." },
      { q: "Will I see what you're doing?", a: "Yes. The accounts stay in your name, and you get a short monthly summary of what we did, what changed and what comes next." },
    ],
    related: ["web-development", "business-automation", "agentic-ai"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
