import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section shell">
      <h1 className="text-h2">This page doesn&apos;t exist</h1>
      <p className="mt-5 text-lead text-slate">The link may be old or mistyped.</p>
      <ButtonLink href="/" className="mt-8">Go to the home page</ButtonLink>
    </section>
  );
}
