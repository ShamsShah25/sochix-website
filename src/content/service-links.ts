/** Slugs and names only, so menus and forms in the browser don't carry every service's full text. */
export const serviceLinks = [
  { slug: "web-development", title: "Web Development" },
  { slug: "mobile-app-development", title: "Mobile App Development" },
  { slug: "agentic-ai", title: "Agentic AI" },
  { slug: "business-automation", title: "Business Automation" },
  { slug: "cybersecurity", title: "Cybersecurity" },
  { slug: "software-development", title: "Software Development" },
  { slug: "digital-marketing", title: "Digital Marketing" },
] as const;

export type ServiceSlug = (typeof serviceLinks)[number]["slug"];
