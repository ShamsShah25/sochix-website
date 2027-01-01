import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Approach } from "@/components/sections/approach";
import { Cta } from "@/components/sections/cta";
import { Founder } from "@/components/sections/founder";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Everyday } from "@/components/sections/everyday";
import { Latest } from "@/components/sections/latest";
import { Questions } from "@/components/sections/questions";
import { TryIt } from "@/components/sections/try-it";
import { homeData } from "@/lib/structured-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <><JsonLd data={homeData()} /><Hero /><Services /><TryIt /><Everyday /><About /><Founder /><Approach /><Questions /><Latest /><Cta /></>;
}
