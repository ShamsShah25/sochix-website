import type { Metadata } from "next";
import Image from "next/image";
import lost from "@/art/lost.webp";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[max(38rem,100svh)] flex-col justify-end overflow-hidden lg:justify-center">
      <div className="melt-box absolute inset-y-0 right-0 -z-10 w-full max-lg:bottom-[28%] lg:-right-[8%] lg:w-[84%]"><Image src={lost} alt="" fill sizes="(min-width: 64rem) 90vw, 170vw" preload className="settle object-cover object-[45%_50%]" /></div>
      <div className="shell pb-28 pt-28">
        <h1 className="rise text-h1 max-w-[10ch]">This page came apart</h1>
        <p className="rise mt-5 max-w-[34ch] text-lead text-[#cdd4f6]">The address may be old or mistyped. Everything else is still in one piece.</p>
        <div className="rise mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/">Go to the home page</ButtonLink><ButtonLink href="/services" variant="secondary">See our services</ButtonLink></div>
      </div>
    </section>
  );
}
