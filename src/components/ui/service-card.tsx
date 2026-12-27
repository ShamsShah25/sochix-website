import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { ServicePanel } from "@/components/ui/panels";
import type { Service } from "@/content/services";

export function ServiceCard({ service, sizes, className = "", level: Heading = "h3" }: { service: Service; sizes: string; className?: string; level?: "h2" | "h3" }) {
  return (
    <li className={`reveal group relative ${className}`}>
      <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-mist ring-1 ring-ink/10 sm:aspect-[4/3]">
        <Photo name={service.slug} alt={service.imageAlt} sizes={sizes} className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
        <ServicePanel slug={service.slug} />
      </div>
      <Heading className="mt-4 text-h3">{service.title}</Heading>
      <p className="mt-1 text-slate">{service.description}</p>
      {/* The link covers the whole card, so the photo is clickable too. */}
      <Link href={`/services/${service.slug}`} prefetch={false} className="mt-2 inline-flex min-h-8 items-center gap-1 text-[0.9375rem] font-semibold text-electric after:absolute after:inset-0">
        <span>Explore Service<span className="sr-only">: {service.title}</span></span> <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </li>
  );
}
