import { siWhatsapp } from "simple-icons";

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path} /></svg>;
}
