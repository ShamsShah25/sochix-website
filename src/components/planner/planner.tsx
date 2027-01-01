"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { briefText, STAGES, TIMES } from "@/lib/brief";
import { LIMITS, validateContact, type ContactErrors } from "@/lib/contact";
import { sendContact } from "@/lib/send-contact";
import { whatsappUrl } from "@/lib/whatsapp";

export type PlannerService = { slug: string; title: string; description: string; needs: string[] };
const STEPS = ["Service", "Details", "Timing", "Contact"];
const NOTES_MAX = 2_000, WHATSAPP_MAX = 480;
const input = "mt-2 block min-h-12 w-full rounded-lg border border-white/30 bg-night/70 px-4 py-3 text-white transition-colors hover:border-white/60 aria-invalid:border-danger";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric px-6 font-semibold transition-colors hover:bg-[#4350ff] disabled:cursor-progress disabled:bg-white/20";

function Option({ on, onClick, title, text }: { on: boolean; onClick: () => void; title: string; text?: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`flex min-h-14 w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${on ? "border-ice bg-electric/25" : "border-white/15 bg-white/[0.03] hover:border-white/40"}`}>
      <span><span className="font-semibold">{title}</span>{text && <span className="mt-1 block text-[0.9375rem] leading-snug text-soft">{text}</span>}</span>
      <span aria-hidden="true" className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${on ? "border-ice bg-ice text-night" : "border-white/40"}`}>{on && <Check className="size-3.5" strokeWidth={3} />}</span>
    </button>
  );
}

export function Planner({ services }: { services: PlannerService[] }) {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [needs, setNeeds] = useState<string[]>([]);
  const [stage, setStage] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [person, setPerson] = useState({ name: "", email: "", company: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failure, setFailure] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const openedAt = useRef(0);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    openedAt.current = performance.now();
    // Links such as /start?service=agentic-ai arrive with that service chosen.
    const from = new URLSearchParams(window.location.search).get("service");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
    if (from && services.some((s) => s.slug === from)) setChosen([from]);
  }, [services]);
  useEffect(() => { if (moved.current) title.current?.focus(); }, [step, state]);

  const picked = services.filter((s) => chosen.includes(s.slug));
  const activeNeeds = needs.filter((n) => picked.some((s) => s.needs.includes(n)));
  const brief = briefText({ services: picked.map((s) => s.title), needs: activeNeeds, stage, time, notes });
  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  const go = (to: number) => { moved.current = true; setFailure(""); setStep(to); };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const website = String(new FormData(event.currentTarget).get("website") ?? "");
    const values = { ...person, service: chosen.length === 1 ? chosen[0] : "not-sure", message: brief };
    const check = validateContact(values);
    setFailure(""); setErrors(check.errors);
    if (!check.ok) { const first = (["name", "email", "company"] as const).find((f) => check.errors[f]); document.getElementById(`plan-${first}`)?.focus(); return; }
    setState("sending");
    const result = await sendContact({ ...values, website }, openedAt.current);
    moved.current = true;
    if (result.ok) return setState("sent");
    setState("idle");
    if (result.errors) setErrors(result.errors);
    setFailure(result.failure ?? "Please check your details and try again.");
  }

  const heading = (text: string, help: string) => <><h2 ref={title} tabIndex={-1} className="text-h3 outline-none">{text}</h2><p className="mt-1.5 text-soft">{help}</p></>;
  const field = (name: keyof typeof person) => ({
    id: `plan-${name}`, name, value: person[name], maxLength: LIMITS[name], className: input, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `plan-${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => { setPerson({ ...person, [name]: e.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }); },
  });
  const error = (name: keyof typeof person) => errors[name] && <p id={`plan-${name}-error`} className="mt-1.5 text-[0.9375rem] font-medium text-danger">{errors[name]}</p>;

  if (state === "sent") return (
    <div role="status" className="max-w-2xl rounded-2xl border border-white/12 bg-raise p-7 sm:p-10">
      <h2 ref={title} tabIndex={-1} className="text-h2 outline-none">We have your plan</h2>
      <p className="mt-4 text-lead text-soft">We&apos;ll read it and reply to {person.email} with questions and next steps.</p>
      <p className="mt-6 whitespace-pre-line border-l-2 border-electric pl-5">{brief}</p>
      <Link href="/blog" className="mt-8 inline-flex min-h-11 items-center font-semibold text-ice underline underline-offset-4">Read our articles while you wait</Link>
    </div>
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <form onSubmit={submit} noValidate method="post" aria-label="Project planner" className="relative overflow-hidden rounded-2xl border border-white/12 bg-raise p-5 sm:p-8">
        <ol className="mb-8 grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined}>
            <button type="button" disabled={i >= step} onClick={() => go(i)} className={`w-full border-t-2 pt-2 text-left text-sm font-medium sm:text-[0.9375rem] ${i <= step ? "border-ice" : "border-white/20 text-soft"} ${i < step ? "hover:text-ice" : ""}`}>{s}</button>
          </li>)}
        </ol>
        {step === 0 && <>{heading("What do you need help with?", "Choose one or more. If you're not sure, skip this step.")}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{services.map((s) => <Option key={s.slug} title={s.title} text={s.description} on={chosen.includes(s.slug)} onClick={() => setChosen(toggle(chosen, s.slug))} />)}</div></>}
        {step === 1 && <>{heading("Tell us more", "Pick what applies and add anything else in your own words.")}
          {picked.map((s) => <fieldset key={s.slug} className="mt-6"><legend className="font-semibold">{s.title}</legend><div className="mt-3 flex flex-wrap gap-2">{s.needs.map((n) => <button key={n} type="button" aria-pressed={needs.includes(n)} onClick={() => setNeeds(toggle(needs, n))} className={`min-h-11 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors ${needs.includes(n) ? "border-ice bg-electric/25" : "border-white/20 text-soft hover:border-white/50 hover:text-white"}`}>{n}</button>)}</div></fieldset>)}
          <div className="mt-6"><label htmlFor="plan-notes" className="font-semibold">What should be better when this is done? <span className="font-normal text-soft">(optional)</span></label><textarea id="plan-notes" rows={5} maxLength={NOTES_MAX} value={notes} onChange={(e) => setNotes(e.target.value)} className={input} /></div></>}
        {step === 2 && <>{heading("Where are you now?", "This helps us suggest a sensible first step.")}
          <div role="group" aria-label="Situation" className="mt-6 grid gap-3">{STAGES.map((s) => <Option key={s} title={s} on={stage === s} onClick={() => setStage(stage === s ? "" : s)} />)}</div>
          <h3 className="mb-3 mt-8 font-semibold">When would you like to start?</h3>
          <div role="group" aria-label="Timing" className="grid gap-3 sm:grid-cols-2">{TIMES.map((t) => <Option key={t} title={t} on={time === t} onClick={() => setTime(time === t ? "" : t)} />)}</div></>}
        {step === 3 && <>{heading("Where should we reply?", "We'll answer by email. You can also send the plan on WhatsApp.")}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="plan-name" className="font-semibold">Name</label><input {...field("name")} autoComplete="name" required />{error("name")}</div>
            <div><label htmlFor="plan-email" className="font-semibold">Email</label><input {...field("email")} type="email" autoComplete="email" required />{error("email")}</div>
            <div className="sm:col-span-2"><label htmlFor="plan-company" className="font-semibold">Company <span className="font-normal text-soft">(optional)</span></label><input {...field("company")} autoComplete="organization" />{error("company")}</div>
          </div>
          <p className="mt-5 text-[0.9375rem] text-soft">We use your details only to reply. <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">Privacy policy</Link></p></>}
        <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="plan-website">Leave this empty</label><input id="plan-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <p role="alert" className="mt-5 font-medium text-danger empty:hidden">{failure}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-6">
          {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-12 items-center gap-2 font-semibold text-soft hover:text-white"><ArrowLeft className="size-5" aria-hidden="true" />Back</button> : <span />}
          {step < 3
            ? <button key="next" type="button" onClick={() => go(step + 1)} className={primary}>{step === 0 && chosen.length === 0 ? "I'm not sure yet" : "Continue"}<ArrowRight className="size-5" aria-hidden="true" /></button>
            : <button key="send" type="submit" disabled={state === "sending"} className={primary}>{state === "sending" ? "Sending…" : "Send my plan"}</button>}
        </div>
        <noscript><p className="mt-4">The planner needs JavaScript. You can also reach us on <a href="/chat" className="underline">WhatsApp</a>.</p></noscript>
      </form>
      <aside aria-labelledby="plan-title" className="rounded-2xl border border-white/12 bg-deep p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 id="plan-title" className="text-h3">Your plan so far</h2>
        <p className="mt-4 min-h-24 whitespace-pre-line break-words text-[0.9375rem] leading-relaxed text-soft">{picked.length || stage || time || notes ? brief : "Your answers appear here as you choose them."}</p>
        <a href={whatsappUrl(`Hello SochiX Team! Here is my project plan.\n${brief}`.slice(0, WHATSAPP_MAX))} target="_blank" rel="noopener" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border border-white/20 px-5 font-semibold transition-colors hover:bg-white/10"><WhatsAppIcon className="size-5 text-[#25d366]" />Send it on WhatsApp</a>
      </aside>
    </div>
  );
}
