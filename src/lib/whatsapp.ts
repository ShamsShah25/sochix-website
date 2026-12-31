/** Opens a real WhatsApp conversation with the text already typed. The visitor presses send. See app/chat/route.ts. */
export const whatsappUrl = (message?: string) => (message ? `/chat?text=${encodeURIComponent(message)}` : "/chat");
