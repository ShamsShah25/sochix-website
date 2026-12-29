/** Company facts used across the page, metadata, structured data and llms.txt. Change them here once. */

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const site = {
  name: "SochiX",
  url: resolveSiteUrl(),
  tagline: "Building Intelligence. Engineering the Future.",
  title: "SochiX | Software, AI & Automation Company in Pakistan",
  description:
    "SochiX builds websites, mobile apps, AI agents, business automation and custom software for companies in Pakistan and worldwide. Tell us about your project.",
  summary:
    "SochiX is an emerging technology and AI solutions company from Pakistan, founded by Syed Shams Ul Hassan. It provides web development, mobile app development, agentic AI, business automation, cybersecurity, software development and digital marketing to clients in Pakistan and internationally.",
  email: process.env.CONTACT_EMAIL || null,
  /** International format without "+", as wa.me needs it. */
  whatsapp: { number: "923123337181", display: "0312 3337181" },
  /** Company profiles. Add { label, href } entries and they appear in the footer and structured data. */
  social: [] as { label: string; href: string }[],
};

export const founder = {
  name: "Syed Shams Ul Hassan",
  role: "Founder, SochiX",
  intro: "Building at the intersection of software engineering, artificial intelligence, and entrepreneurship.",
  bio: "Syed Shams Ul Hassan is a Computer Science student, technology enthusiast, and entrepreneur passionate about artificial intelligence, cybersecurity, and software development. Through SochiX, he aims to turn innovative ideas into practical digital solutions and help businesses embrace the opportunities of emerging technologies.",
  linkedin: "https://linkedin.com/in/shams-ul-hassan-89358b3a2",
  portfolio: "https://shamsulhassan.vercel.app",
  /** Put the portrait at public/founder.jpg. It is used in search data. The cut-out on the pages is src/art/founder-cutout.webp. */
  photo: "/founder.jpg",
};

export const cofounder = {
  name: "Noman",
  role: "Co-founder, SochiX",
  bio: "Noman is a full-stack developer who works with React, Node.js and MongoDB, builds mobile apps in React Native and sets up WordPress sites. He makes websites, online stores and web apps, and is studying for a BS in Computer Science.",
  linkedin: "https://www.linkedin.com/in/chnoman/",
  portfolio: "https://chnoman92.netlify.app/",
  /** Used in search data. The picture on the page is src/art/cofounder.webp. */
  photo: "/cofounder.jpg",
};
