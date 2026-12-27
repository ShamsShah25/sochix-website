import { site } from "@/content/site";

const DEFAULT_MESSAGE = "Hello SochiX Team! I'm interested in your technology services. I'd like to discuss a project.";

/** Opens a real WhatsApp conversation with the text already typed. The visitor presses send. */
export const whatsappUrl = (message = DEFAULT_MESSAGE) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
