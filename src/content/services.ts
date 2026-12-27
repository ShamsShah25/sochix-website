export type ServiceSlug =
  | "web-development" | "mobile-app-development" | "agentic-ai" | "ai-automation"
  | "cybersecurity" | "software-development" | "digital-marketing";

export type Service = { slug: ServiceSlug; title: string; description: string; capabilities: string[] };

/** The slug doubles as the section anchor today and can become /services/[slug] later. */
export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    description: "Fast, search-friendly websites and web applications, designed around what your visitors came to do.",
    capabilities: ["Business websites", "SaaS platforms", "Custom web applications", "E-commerce solutions", "Full-stack development"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Apps for Android and iPhone that feel natural in the hand and stay quick on everyday devices.",
    capabilities: ["Android applications", "iOS applications", "Cross-platform applications", "Mobile-first experiences"],
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI Solutions",
    description: "AI agents that read your data, use your tools and complete tasks, with a person in control of the decisions that matter.",
    capabilities: ["AI agents", "Intelligent AI assistants", "LLM-powered applications", "RAG-based systems", "AI-powered business solutions"],
  },
  {
    slug: "ai-automation",
    title: "AI & Business Automation",
    description: "We connect the apps you already use, so orders, leads and follow-ups move without copying and pasting.",
    capabilities: ["Workflow automation", "n8n integrations", "AI-powered automation", "CRM automation", "Business process optimization"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Find the weak points in your website and systems, understand the risk, and fix what matters first.",
    capabilities: ["Security assessments", "Web application security", "Vulnerability assessments", "Security consulting", "Security awareness solutions"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    description: "Custom software for the way your business runs, from the database to the screens your team uses.",
    capabilities: ["Custom software", "Backend development", "API integrations", "SaaS development", "Business management systems"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "Help the right people find you, recognise you and get in touch, on search and on social media.",
    capabilities: ["Social media management", "SEO optimization", "Digital branding", "Content strategy", "Performance marketing"],
  },
];
