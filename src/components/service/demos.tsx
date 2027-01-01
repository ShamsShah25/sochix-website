"use client";

import { Check, Mail, RefreshCw, Search } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import app1 from "@/art/app1.webp";
import app2 from "@/art/app2.webp";
import chair from "@/art/chair.webp";
import type { ServiceSlug } from "@/content/service-links";

/** Small working examples, one per service. All of the data in them is made up, and the page says so. */
const panel = "rim rounded-3xl bg-raise p-5 sm:p-8";
const chip = (on: boolean) => `min-h-11 rounded-full px-5 font-semibold transition-colors ${on ? "bg-electric text-white" : "bg-white/8 text-soft hover:bg-white/15 hover:text-white"}`;

function Choices<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">{options.map((o) => <button key={o} type="button" aria-pressed={o === value} className={chip(o === value)} onClick={() => onChange(o)}>{o}</button>)}</div>;
}

function Web() {
  const [size, setSize] = useState<"Phone" | "Tablet" | "Desktop">("Desktop");
  const width = { Phone: "max-w-[15rem]", Tablet: "max-w-[30rem]", Desktop: "max-w-[60rem]" }[size];
  const small = size === "Phone";
  return (
    <div className={panel}>
      <Choices label="Screen size" options={["Phone", "Tablet", "Desktop"]} value={size} onChange={setSize} />
      <div className="mt-6 grid min-h-[25rem] place-items-center">
        <div className={`w-full overflow-hidden rounded-2xl bg-[#eef1ff] text-ink transition-[max-width] duration-500 ${width}`}>
          <div className="flex items-center justify-between px-5 py-3.5 font-semibold"><span>Meridian</span><span className="text-sm font-medium">{small ? "Menu" : "Shop   Story   Cart"}</span></div>
          <div className={`grid gap-4 bg-[#1a27c9] p-5 text-white ${small ? "" : "grid-cols-2 items-center sm:p-8"}`}><p className={`font-semibold leading-none tracking-tight ${small ? "text-2xl" : "text-2xl sm:text-4xl"}`}>Made slowly. Delivered fast.</p><Image src={chair} alt="White armchair on a blue background" sizes="28rem" className="aspect-[2/1] rounded-xl object-cover" /></div>
          <div className={`grid gap-3 p-5 ${small ? "grid-cols-2" : size === "Tablet" ? "grid-cols-3" : "grid-cols-3 sm:grid-cols-4"}`}>{["Chair", "Lamp", "Shelf", "Table"].slice(0, size === "Tablet" ? 3 : 4).map((p) => <div key={p} className="text-sm font-semibold"><div className="mb-1.5 aspect-[4/3] rounded-lg bg-linear-to-br from-[#aab6ff] to-[#e4e8ff]" />{p}</div>)}</div>
        </div>
      </div>
    </div>
  );
}

function Phone({ src, alt }: { src: StaticImageData; alt: string }) {
  return <div className="w-full max-w-[15rem] rounded-[2.4rem] bg-linear-to-b from-[#8f99c9] to-[#2a3260] p-[3px] shadow-2xl shadow-black/60"><div className="overflow-hidden rounded-[2.25rem] border-[6px] border-night"><Image src={src} alt={alt} sizes="15rem" /></div></div>;
}
function Mobile() {
  return <div className={`${panel} flex items-start justify-center gap-4 overflow-hidden bg-[radial-gradient(70%_80%_at_50%_0%,#2433d6,transparent)] pb-0 sm:gap-10 sm:pb-0`}><div className="-mb-16 mt-6 sm:-mb-28"><Phone src={app1} alt="Example driver app: next delivery at 10:45, a map and a list of stops" /></div><div className="-mb-6 mt-16 sm:-mb-10 sm:mt-24"><Phone src={app2} alt="Example activity app: a weekly chart, tasks and messages" /></div></div>;
}

const cases = {
  "Late parcel": { ask: "Where is my order? It was due yesterday.", steps: ["Read the message about order 1042", "Looked up the order and found the parcel delayed", "Wrote a reply with the new delivery date"], reply: "Hi Sara, your order 1042 was held up at the depot. It's now due on Thursday. Sorry for the wait." },
  "Wrong size": { ask: "The shirt is too small. Can I swap it for a large?", steps: ["Read the message about order 1077", "Checked the return rules and found a large in stock", "Reserved one and wrote a reply"], reply: "Hi Bilal, yes. We've put a large aside for you. Hand the small one to the courier when it arrives." },
  "Refund request": { ask: "I was charged twice. Please send my money back.", steps: ["Read the message about order 1103", "Compared the payments and found two for one order", "Stopped, because refunds need a person"], reply: "Hi Hina, you're right, we received two payments. A colleague is checking the refund now and will confirm it today." },
};
function Agentic() {
  const [name, setName] = useState<keyof typeof cases>("Late parcel");
  // -1 is not started. Each number after that is a finished step.
  const [done, setDone] = useState(-1);
  const [approved, setApproved] = useState(false);
  const { ask, steps, reply } = cases[name];
  const ready = done === steps.length, running = done >= 0 && !ready;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setDone(done + 1), 750);
    return () => window.clearTimeout(timer);
  }, [running, done]);
  const reset = (next: keyof typeof cases) => { setName(next); setDone(-1); setApproved(false); };
  return (
    <div className={panel}>
      <Choices label="Customer message" options={Object.keys(cases) as (keyof typeof cases)[]} value={name} onChange={reset} />
      <div className="mt-6 grid gap-7 lg:grid-cols-2">
        <div>
          <p className="w-fit max-w-md rounded-2xl rounded-bl-sm bg-white/10 px-5 py-3.5 text-lg leading-snug">{ask}</p>
          <ol className="mt-6 space-y-4" aria-live="polite">
            {steps.map((s, i) => <li key={s} className={`flex gap-3.5 transition-colors ${done > i ? "" : "text-soft"}`}>{done > i ? <Check className="mt-0.5 size-5 shrink-0 text-ice" aria-hidden="true" /> : <span aria-hidden="true" className={`mt-1 size-4 shrink-0 rounded-full border-2 ${done === i ? "border-ice" : "border-white/25"}`} />}{done > i ? s : done === i ? "Working…" : `Step ${i + 1}`}</li>)}
          </ol>
        </div>
        <div className="flex min-h-56 flex-col items-start rounded-2xl bg-night/70 p-5">
          <p className="text-soft">{approved ? "Approved by a person, then sent" : ready ? "Waiting for a person to approve" : "Drafted reply"}</p>
          <p className="mb-5 mt-2 text-lg leading-snug">{ready ? reply : running ? "The agent is working on it." : "Start the agent to see what it does with this message."}</p>
          <button type="button" disabled={running} className={`mt-auto ${chip(!approved && !running)} disabled:opacity-60`} onClick={() => { if (!ready) setDone(0); else if (approved) reset(name); else setApproved(true); }}>{!ready ? "Start the agent" : approved ? "Start again" : "Approve and send"}</button>
        </div>
      </div>
    </div>
  );
}

const flow = [["New order", "arrives from the website"], ["Stock", "is checked and reserved"], ["Invoice", "is created and filed"], ["Customer", "gets a WhatsApp update"]];
function Automation() {
  return (
    <ol className={`${panel} relative grid gap-3 lg:grid-cols-4 lg:gap-8`}>
      {flow.map(([name, text], i) => (
        <li key={name} className="relative rounded-2xl bg-night/70 p-5"><p className="text-h3">{name}</p><p className="mt-1 text-soft">{text}</p>
          {i < 3 && <svg viewBox="0 0 32 8" className="absolute left-full top-1/2 hidden h-2 w-8 overflow-visible lg:block" aria-hidden="true"><path d="M0 4H32" stroke="#3a49ff" strokeWidth="2" /><circle r="4" fill="#62e2fb" className="travel [offset-path:path('M0_4H32')]" style={{ animationDelay: `${i * 0.6}s` }} /></svg>}
        </li>
      ))}
    </ol>
  );
}

const findings = [["Admin page open to the internet", "High", "Limit access and add two-step sign-in"], ["Old plugin with a known weakness", "High", "Update it, or remove it if unused"], ["Backups never tested", "Medium", "Restore one copy and set a monthly check"], ["Server version shown in replies", "Low", "Hide it in the server settings"]] as const;
function Cyber() {
  const [level, setLevel] = useState<"All" | "High" | "Medium" | "Low">("All");
  const tone = { High: "bg-[#ff9aa8] text-night", Medium: "bg-[#ffc46b] text-night", Low: "bg-[#a9b5ff] text-night" };
  return (
    <div className={panel}>
      <Choices label="Risk level" options={["All", "High", "Medium", "Low"]} value={level} onChange={setLevel} />
      <ul className="mt-5 divide-y divide-white/12 lg:min-h-[17rem]">{findings.filter((f) => level === "All" || f[1] === level).map(([what, risk, fix]) => <li key={what} className="grid items-center gap-x-6 gap-y-1 py-4 sm:grid-cols-[5.5rem_1fr_1fr]"><span className={`w-fit rounded-full px-3 py-0.5 text-sm font-semibold ${tone[risk]}`}>{risk}</span><span className="font-semibold">{what}</span><span className="text-soft">{fix}</span></li>)}</ul>
    </div>
  );
}

const releases = { "Release 1": ["Orders", "Customers"], "Release 2": ["Orders", "Customers", "Stock", "Invoices"], "Release 3": ["Orders", "Customers", "Stock", "Invoices", "Reports", "Staff access"] } as const;
function Software() {
  const [r, setR] = useState<keyof typeof releases>("Release 1");
  const on: readonly string[] = releases[r];
  return (
    <div className={panel}>
      <Choices label="Release" options={Object.keys(releases) as (keyof typeof releases)[]} value={r} onChange={setR} />
      <ul className="mt-6 grid grid-cols-2 gap-3 [perspective:60rem] sm:grid-cols-3">{releases["Release 3"].map((m) => <li key={m} className={`rounded-2xl p-5 transition duration-500 sm:p-7 ${on.includes(m) ? "bg-linear-to-b from-[#4250ff] to-[#1c28c4] shadow-[inset_0_1px_0_rgb(255_255_255/0.4),0_18px_40px_-14px_rgb(42_56_255/0.8)]" : "translate-y-1 bg-night/60 text-soft"}`}><span className="text-h3 block">{m}</span><span className={on.includes(m) ? "text-white/85" : ""}>{on.includes(m) ? "In use" : "Planned"}</span></li>)}</ul>
    </div>
  );
}

function Marketing() {
  const steps = [[Search, "Someone searches", "They find a page that answers their question."], [RefreshCw, "They look around", "The page is quick, clear and shows what to do next."], [Mail, "They get in touch", "The enquiry is counted, with the search that led to it."]] as const;
  return (
    <div className={`${panel} relative overflow-hidden`}>
      <svg viewBox="0 0 1200 220" className="h-28 w-full sm:h-44" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3a49ff" stopOpacity=".7" /><stop offset="1" stopColor="#3a49ff" stopOpacity="0" /></linearGradient></defs><path d="M0 200C180 190 260 150 420 150S700 100 820 84 1060 30 1200 14V220H0z" fill="url(#fall)" /><path d="M0 200C180 190 260 150 420 150S700 100 820 84 1060 30 1200 14" fill="none" stroke="#62e2fb" strokeWidth="4" vectorEffect="non-scaling-stroke" /></svg>
      <ol className="mt-5 grid gap-6 sm:grid-cols-3">{steps.map(([Icon, name, text]) => <li key={name}><Icon className="size-6 text-ice" aria-hidden="true" /><p className="mt-2 text-h3">{name}</p><p className="mt-1 text-soft">{text}</p></li>)}</ol>
    </div>
  );
}

const demos: Record<ServiceSlug, [title: string, text: string, view: () => ReactNode]> = {
  "web-development": ["One website, every screen", "Change the screen size and watch the layout rearrange itself.", Web],
  "mobile-app-development": ["Few screens, each with one job", "Two example apps: one for a delivery driver, one for a daily routine.", Mobile],
  "agentic-ai": ["The agent does the work. You decide.", "Pick a customer message, start the agent and approve its reply.", Agentic],
  "business-automation": ["One order, no copying", "An example workflow from the first click to the customer update.", Automation],
  cybersecurity: ["Findings you can act on", "Part of an example report. Filter it by risk.", Cyber],
  "software-development": ["Useful from the first release", "An example plan. Step through it to see the system grow.", Software],
  "digital-marketing": ["From a search to an enquiry", "The path we build and measure.", Marketing],
};

export const demoText = (slug: ServiceSlug) => [demos[slug][0], demos[slug][1]] as const;
export function DemoView({ slug }: { slug: ServiceSlug }) { const View = demos[slug][2]; return <View />; }

export function ServiceDemo({ slug }: { slug: ServiceSlug }) {
  const [title, text, View] = demos[slug];
  return (
    <section aria-labelledby="demo-title">
      <div className="shell"><h2 id="demo-title" className="text-h2">{title}</h2><p className="mb-8 mt-3 max-w-[56ch] text-lead text-soft">{text}</p><View /></div>
    </section>
  );
}
