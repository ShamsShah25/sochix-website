/** Photos from Unsplash, free for commercial use (https://unsplash.com/license). Next.js resizes them and serves AVIF or WebP. */
const photo = (id: string, focus = "50% 50%") => ({ src: `https://images.unsplash.com/photo-${id}?w=2000&h=1333&fit=crop&q=80`, focus });

export const photos = {
  hero: photo("1496181133206-80ce9b88a853"),
  "web-development": photo("1547658719-da2b51169166", "40% 45%"),
  "mobile-app-development": photo("1551650975-87deedd944c3", "50% 55%"),
  "agentic-ai": photo("1550439062-609e1531270e", "50% 25%"),
  "business-automation": photo("1553413077-190dd305871c", "50% 40%"),
  cybersecurity: photo("1558494949-ef010cbdcc31", "50% 40%"),
  "custom-software-development": photo("1517694712202-14dd9538aa97", "35% 50%"),
  "digital-marketing": photo("1504868584819-f8e8b4b6d7e3", "70% 45%"),
};
