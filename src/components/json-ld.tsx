import { toJsonLd } from "@/lib/structured-data";

export const JsonLd = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
