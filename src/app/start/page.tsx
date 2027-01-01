import { JsonLd } from "@/components/json-ld";
import { Planner } from "@/components/planner/planner";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/page-metadata";
import { pageData } from "@/lib/structured-data";

const description = "Plan your website, app, AI or automation project in four short steps. Choose what you need, see your plan take shape and send it to the SochiX team.";
export const metadata = pageMetadata({ path: "/start", title: "Plan Your Project", description, image: "start" });

export default function StartPage() {
  return (
    <div className="shell pb-20 pt-28 lg:pb-32 lg:pt-36">
      <JsonLd data={pageData("WebPage", "/start", "Plan your project", description)} />
      <Breadcrumb trail={[{ name: "Plan your project" }]} />
      <h1 className="mt-5 text-h1">Plan your project</h1>
      <p className="mb-10 mt-5 max-w-[52ch] text-lead text-soft">Four short steps. Your plan takes shape as you answer, and nothing is sent until you choose to send it.</p>
      <Planner services={services.map((s) => ({ slug: s.slug, title: s.title, description: s.description, needs: s.capabilities.map((c) => c.name) }))} />
    </div>
  );
}
