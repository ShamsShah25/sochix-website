import { LIMITS } from "@/lib/contact";

export const STAGES = ["It's a new idea", "I have something to improve", "I need to replace an old system"] as const;
export const TIMES = ["As soon as possible", "In one to three months", "Later this year", "I'm only exploring"] as const;

export type Brief = { services: string[]; needs: string[]; stage: string; time: string; notes: string };

/** The planner's answers as plain text. It goes into the normal contact message, so its rules and limits apply. */
export function briefText(b: Brief) {
  const line = (name: string, value: string) => (value ? `${name}: ${value}` : "");
  return [
    line("Services", b.services.join(", ") || "Not sure yet"), line("Needs", b.needs.join(", ")), line("Situation", b.stage), line("Timing", b.time),
    b.notes.trim() && `\n${b.notes.trim()}`,
  ].filter(Boolean).join("\n").slice(0, LIMITS.message);
}
