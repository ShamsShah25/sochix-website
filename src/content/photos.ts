/**
 * Photographs, free for commercial use under the Unsplash License (https://unsplash.com/license).
 * They show everyday work, not SochiX's own team or clients, so never caption them as either.
 * Next.js fetches and resizes them, so a visitor's browser only ever talks to this website.
 */
const photo = (id: string, alt: string, by: string, page: string) => ({ src: `https://images.unsplash.com/${id}?w=2000&q=75&fm=jpg&fit=max`, alt, by, page: `https://unsplash.com/photos/${page}` });

export const photos = {
  packing: photo("photo-1648747067192-790595bc6d5e", "Woman folding a cardboard box beside a laptop in a bright studio", "M. Cooper", "V5XaBkW6PO8"),
  tailor: photo("photo-1753164597612-5e71b83fda91", "Clothing designer taking a phone call at a laptop in her workshop", "Vitaly Gariev", "kk4J92iaSBk"),
  counter: photo("photo-1594392175511-30eca83d51c8", "Two takeaway boxes being handed across a shop counter", "Dan Burton", "oNlMfgwLbWI"),
  phone: photo("photo-1592890288564-76628a30a657", "Person in a dark sweater using a smartphone in an office", "Jonas Leupe", "wK-elt11pF0"),
  desk: photo("photo-1498050108023-c5249f4df085", "Laptop showing lines of code on a busy desk", "Christopher Gower", "m_HRfLhgABo"),
  night: photo("photo-1753545975907-dcb51efdd0d5", "Person writing code on a laptop at night", "Chirayu Trivedi", "M1yPeeHZ08w"),
};
export type PhotoName = keyof typeof photos;
export const isPhoto = (name: string): name is PhotoName => Object.hasOwn(photos, name);
