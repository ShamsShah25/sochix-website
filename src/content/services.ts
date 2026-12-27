import { photos } from "./photos";

export type ServiceSlug = Exclude<keyof typeof photos, "hero">;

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
  goodFit: string[];
  faq: { q: string; a: string }[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    description: "Fast websites and web apps, built around what your customers came to do.",
    imageAlt: "Desk with a large monitor showing website code beside a finished landing page, and a tablet with another web design",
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
    goodFit: ["Your current site is slow, dated or hard to use on a phone", "You want to sell online or take bookings", "You have an idea for a web product and need a first version"],
    faq: [
      { q: "Which technology do you build websites with?", a: "Usually Next.js and React with a Postgres database, because they are fast, widely used and easy for another developer to take over. If you already run on something else, we'll work with it where that makes sense." },
      { q: "Will my website be ready for Google?", a: "Yes. We include page titles, descriptions, a sitemap, structured data and fast loading as part of the build. Ranking also depends on your content, your competitors and links from other sites, so nobody can promise a position." },
    ],
    related: ["custom-software-development", "digital-marketing", "mobile-app-development"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Android and iPhone apps that feel natural and stay quick on everyday devices.",
    imageAlt: "Hand holding a smartphone that shows an app with charts and cards, with a computer in the background",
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
    goodFit: ["Your customers come back often and need something faster than a website", "Your team works in the field and needs information on a phone", "You need notifications, camera, location or offline use"],
    faq: [
      { q: "Do I need an app or a mobile website?", a: "If people will use it every week, or it needs the camera, location, notifications or offline access, an app makes sense. If they visit now and then, a good mobile website is cheaper and easier to reach. We'll tell you if you don't need an app." },
      { q: "Can you publish the app in the stores?", a: "Yes. We prepare the listing and submit it through your own Google Play and Apple developer accounts, so the app belongs to you. Apple and Google decide on approval." },
    ],
    related: ["web-development", "custom-software-development", "agentic-ai"],
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI Solutions",
    description: "AI agents that use your data and tools to finish tasks, with you in control.",
    imageAlt: "Person working at a dark desk with three bright screens, with an example panel of an AI support agent waiting for approval",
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
    goodFit: ["Your team answers the same questions every day", "Important information is spread across documents, chats and spreadsheets", "You want to try AI on one real task before investing more"],
    faq: [
      { q: "What is an AI agent, and how is it different from a chatbot?", a: "A chatbot replies to messages. An AI agent can also take steps towards a goal: look up a record, check a document, update a system or hand a case to a person." },
      { q: "Can AI agents make mistakes?", a: "Yes. Language models can be wrong, so we limit what an agent can touch, test it on your real cases and keep a person in charge of decisions about money, customers and data." },
    ],
    related: ["business-automation", "custom-software-development", "cybersecurity"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    description: "Connect your apps so orders, leads and follow-ups move on their own.",
    imageAlt: "Long warehouse aisle with stacked goods, with an example workflow that takes a new order to stock, invoice and customer message",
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
    goodFit: ["Staff copy data between apps or spreadsheets", "Leads or orders get missed when things are busy", "You prepare the same report every week"],
    faq: [
      { q: "Which tasks can a business automate first?", a: "Start with work that is repeated often, follows clear rules and moves data between apps. Common examples are sending new enquiries to a CRM, order updates, invoice reminders and weekly reports." },
      { q: "Do I have to change the software I use?", a: "Usually not. If your apps have an integration or an API, we connect them as they are. We'll tell you early if one of them can't be connected." },
    ],
    related: ["agentic-ai", "custom-software-development", "digital-marketing"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Find the weak points in your systems, and fix what matters first.",
    imageAlt: "Server racks with network cables and status lights, with an example panel of security alerts by priority",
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
    goodFit: ["You store customer data or take payments online", "You've never had your website or systems checked", "A client or partner has asked how you protect their data"],
    faq: [
      { q: "Will a security assessment disrupt my website?", a: "We agree the scope and timing with you before we start, and avoid tests that could take a live system down." },
      { q: "Can you guarantee we won't be hacked?", a: "No, and nobody honestly can. We reduce the most likely risks, help you notice problems sooner and make sure you can recover." },
    ],
    related: ["web-development", "custom-software-development", "agentic-ai"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    description: "Software shaped to how your business runs, from database to screen.",
    imageAlt: "Laptop on a white desk showing application source code in an editor",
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
    goodFit: ["Key processes live in spreadsheets only one person understands", "You pay for several tools that don't talk to each other", "Your existing system needs new features or a rebuild"],
    faq: [
      { q: "Who owns the software when it's finished?", a: "We agree ownership in writing before work starts. Our normal approach is that code we write for your project is yours once it's paid for, apart from open-source parts, which keep their own licences." },
      { q: "Can you take over an existing system?", a: "Often, yes. We first review the code and tell you whether it's better to improve it or replace it, and why." },
    ],
    related: ["web-development", "business-automation", "mobile-app-development"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "Help the right people find you, on search and on social media.",
    imageAlt: "Laptop showing a marketing analytics dashboard with charts, a world map and audience figures",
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
    goodFit: ["You depend on word of mouth and want a second source of customers", "You post often but can't tell if it helps", "Your website gets visitors but few enquiries"],
    faq: [
      { q: "How long does SEO take to work?", a: "Google can take days or weeks to pick up changes, and competitive searches usually take months. We report on progress along the way and don't promise positions." },
      { q: "Do I pay for ads on top of your work?", a: "Yes. Ad spend goes directly from you to Google, Meta or another platform, so you always see and control it." },
    ],
    related: ["web-development", "business-automation", "agentic-ai"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
