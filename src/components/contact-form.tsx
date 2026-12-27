"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { LIMITS, SERVICE_OPTIONS, validateContact, type ContactErrors, type ContactField } from "@/lib/contact";

const FIELDS: ContactField[] = ["name", "email", "company", "service", "message"];
const control = "mt-2 block min-h-13 w-full rounded-xl border border-white/35 bg-night/70 px-4 py-3 text-base text-white transition-colors hover:border-white/60 aria-invalid:border-2 aria-invalid:border-danger";

const noSubscription = () => () => {};

export function ContactForm({ service = "" }: { service?: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failure, setFailure] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  // False in the server-rendered HTML, true once the form can actually send.
  const ready = useSyncExternalStore(noSubscription, () => true, () => false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const openedAt = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => { openedAt.current = performance.now(); }, []);
  useEffect(() => { if (state === "sent") done.current?.focus(); }, [state]);

  function show(next: ContactErrors) {
    setErrors(next);
    const first = FIELDS.find((f) => next[f]);
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const { errors: found, ok } = validateContact(values);
    setFailure("");
    if (!ok) return show(found);
    setErrors({});
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, elapsed: Math.round(performance.now() - openedAt.current) }),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) return setState("sent");
      setState("idle");
      if (result.errors) show(result.errors);
      else setFailure(result.error ?? "Your message wasn't sent. Please try again in a minute.");
    } catch {
      setState("idle");
      setFailure("We couldn't confirm your message was sent. Check your connection and try again.");
    }
  }

  if (state === "sent") {
    return (
      <LazyMotion features={domAnimation} strict>
        <m.div initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.3 }}
          role="status" className="self-start rim rounded-[1.75rem] bg-raise p-7 sm:p-12">
          <h3 ref={done} tabIndex={-1} className="text-h3 outline-none">Message received</h3>
          <p className="mt-3 max-w-[48ch] text-soft">Thank you. We&apos;ve saved your message and will reply to the email address you gave us.</p>
          <button type="button" onClick={() => { openedAt.current = performance.now(); setState("idle"); }}
            className="mt-7 min-h-11 font-semibold text-ice underline underline-offset-4 hover:no-underline">Send another message</button>
        </m.div>
      </LazyMotion>
    );
  }

  const field = (name: ContactField) => ({
    id: name, name, className: control,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const error = (name: ContactField) => errors[name] && <p id={`${name}-error`} className="mt-1.5 text-[0.9375rem] font-medium text-danger">{errors[name]}</p>;
  const label = "font-semibold";

  return (
    <form ref={form} onSubmit={submit} noValidate method="post" aria-labelledby="contact-title" className="grid gap-5 self-start rounded-[1.75rem] rim bg-raise p-5 sm:grid-cols-2 sm:p-9">
      <div><label htmlFor="name" className={label}>Name</label><input {...field("name")} autoComplete="name" required maxLength={LIMITS.name} />{error("name")}</div>
      <div><label htmlFor="email" className={label}>Email</label><input {...field("email")} type="email" autoComplete="email" required maxLength={LIMITS.email} />{error("email")}</div>
      <div><label htmlFor="company" className={label}>Company <span className="font-normal text-soft">(optional)</span></label><input {...field("company")} autoComplete="organization" maxLength={LIMITS.company} />{error("company")}</div>
      <div>
        <label htmlFor="service" className={label}>Service required</label>
        <select {...field("service")} required defaultValue={service}>
          <option value="" disabled>Choose a service</option>
          {SERVICE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {error("service")}
      </div>
      <div className="sm:col-span-2"><label htmlFor="message" className={label}>What do you need?</label><textarea {...field("message")} rows={5} required maxLength={LIMITS.message} />{error("message")}</div>
      {/* Hidden from people. Bots that fill every field give themselves away. */}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={!ready || state === "sending"} className="min-h-13 rounded-full bg-electric px-8 font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_40px_-8px_rgb(42_56_255/0.7)] transition-colors hover:bg-[#4350ff] disabled:cursor-progress disabled:bg-white/20 max-sm:w-full">
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-[0.9375rem] text-soft">We use your details only to reply. <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">Privacy policy</Link></p>
      </div>
      <p role="alert" className="font-medium text-danger empty:hidden sm:col-span-2">{failure}</p>
      <noscript><p className="sm:col-span-2">Please turn on JavaScript to use this form.</p></noscript>
    </form>
  );
}
