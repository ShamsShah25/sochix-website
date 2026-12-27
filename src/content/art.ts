import type { StaticImageData } from "next/image";
import agentic from "@/art/agentic-ai.webp";
import automation from "@/art/business-automation.webp";
import cyber from "@/art/cybersecurity.webp";
import marketing from "@/art/digital-marketing.webp";
import mobile from "@/art/mobile-app-development.webp";
import software from "@/art/software-development.webp";
import web from "@/art/web-development.webp";
import type { ServiceSlug } from "./service-links";

/** 3D renders, one per service. The Blender scenes that make them are in scripts/render. */
export const art: Record<ServiceSlug, StaticImageData> = {
  "web-development": web, "mobile-app-development": mobile, "agentic-ai": agentic, "business-automation": automation,
  cybersecurity: cyber, "software-development": software, "digital-marketing": marketing,
};
/** Still frames in public/orbit/[slug], from the camera's left to its right. */
export const ORBIT_FRAMES = 11;
/** Services whose camera angles are rendered. The others show their still image. */
export const TURNABLE: readonly string[] = ["web-development", "mobile-app-development", "agentic-ai", "business-automation"];
