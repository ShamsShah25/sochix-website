import { MARK } from "@/components/brand/logo";
import type { ServiceSlug } from "@/content/services";

const P = { cyan: "#19c9ea", blue: "#2a38ff", violet: "#7b4dff", ink: "#0a1036" };

/** One small drawing per service. They are decorative, so they're hidden from assistive technology. */
const art: Record<ServiceSlug, React.ReactNode> = {
  "web-development": (
    <>
      <g className="shift-a"><rect x="150" y="42" width="330" height="200" rx="8" fill="#5b66ff" /><rect x="170" y="66" width="120" height="10" rx="2" fill="#fff" opacity=".5" /></g>
      <g className="shift-b">
        <rect x="210" y="74" width="340" height="190" rx="8" fill="#fff" />
        <path d="M210 82a8 8 0 0 1 8-8h324a8 8 0 0 1 8 8v16H210z" fill={P.ink} />
        <circle cx="225" cy="86" r="3.5" fill={P.cyan} /><circle cx="238" cy="86" r="3.5" fill="#fff" opacity=".6" /><circle cx="251" cy="86" r="3.5" fill="#fff" opacity=".6" />
        <rect x="230" y="120" width="130" height="14" rx="2" fill={P.ink} /><rect x="230" y="142" width="96" height="14" rx="2" fill={P.ink} />
        <rect x="230" y="170" width="54" height="16" rx="3" fill={P.blue} />
        <g transform="translate(424 116) scale(.86)"><path d={MARK.solid} fill={P.blue} /><path d={MARK.strands} fill={P.cyan} /></g>
      </g>
    </>
  ),
  "mobile-app-development": (
    <>
      <g className="shift-a"><rect x="215" y="40" width="112" height="240" rx="18" fill="#dde3fa" /><rect x="225" y="52" width="92" height="200" rx="9" fill="#fff" /><rect x="235" y="66" width="50" height="8" rx="2" fill={P.ink} /><rect x="235" y="84" width="72" height="44" rx="5" fill={P.cyan} /><rect x="235" y="136" width="72" height="8" rx="2" fill="#dde3fa" /><rect x="235" y="150" width="46" height="8" rx="2" fill="#dde3fa" /></g>
      <g className="shift-b"><rect x="300" y="72" width="118" height="240" rx="20" fill={P.ink} /><rect x="309" y="82" width="100" height="220" rx="12" fill={P.blue} /><rect x="342" y="88" width="34" height="8" rx="4" fill={P.ink} /><circle cx="334" cy="122" r="11" fill="#fff" /><rect x="352" y="113" width="44" height="7" rx="2" fill="#fff" /><rect x="352" y="125" width="28" height="7" rx="2" fill="#fff" opacity=".6" /><rect x="321" y="146" width="76" height="26" rx="6" fill="#fff" /><rect x="321" y="180" width="76" height="26" rx="6" fill={P.cyan} /></g>
    </>
  ),
  "agentic-ai": (
    <>
      <g stroke="#3b4694" strokeWidth="2.5" fill="none"><path d="M320 120 190 66M320 120 180 176M320 120 455 60M320 120 470 170" /></g>
      <circle className="orbit" cx="320" cy="120" r="66" stroke={P.cyan} strokeWidth="2.5" strokeDasharray="6 9" fill="none" />
      <g fill={P.ink} stroke="#8f9bff" strokeWidth="2.5"><rect x="150" y="46" width="62" height="40" rx="6" /><rect x="140" y="156" width="62" height="40" rx="6" /><rect x="430" y="40" width="62" height="40" rx="6" /><rect x="446" y="150" width="62" height="40" rx="6" /></g>
      <g stroke={P.cyan} strokeWidth="3" fill="none" strokeLinecap="round"><path d="M164 60h34M164 71h22" /><ellipse cx="171" cy="169" rx="13" ry="4.5" /><path d="M158 169v14c0 6 26 6 26 0v-14" /><path d="m447 66 9-13 8 8 11-15" /><path d="m466 171 7 7 14-15" /></g>
      <circle cx="320" cy="120" r="40" fill={P.blue} /><g transform="translate(302.0 100.0) scale(0.4)"><path d={MARK.solid} fill="#fff" /><path d={MARK.strands} fill={P.cyan} /></g>
    </>
  ),
  "ai-automation": (
    <>
      <g fill="none" stroke={P.ink} strokeWidth="3"><path d="M128 124h70M288 124h30c30 0 20-58 52-58h30M288 124h30c30 0 20 58 52 58h30M490 66h60M490 182h60" /></g>
      <g className="travel" fill={P.blue}><circle cx="160" cy="124" r="7" /><circle cx="358" cy="72" r="7" /><circle cx="358" cy="176" r="7" /></g>
      <rect x="66" y="94" width="66" height="60" rx="8" fill="#fff" /><path d="m80 112 19 15 19-15M80 112h38v25H80z" stroke={P.ink} strokeWidth="3" fill="none" />
      <rect x="198" y="88" width="90" height="72" rx="8" fill={P.ink} /><g transform="translate(225.9 105.0) scale(0.38)"><path d={MARK.solid} fill="#fff" /><path d={MARK.strands} fill={P.cyan} /></g>
      <rect x="400" y="38" width="90" height="56" rx="8" fill={P.blue} /><circle cx="426" cy="60" r="7" fill="#fff" /><path d="M414 80c2-13 22-13 24 0" fill="#fff" /><path d="M450 60h26M450 73h18" stroke="#fff" strokeWidth="4" />
      <rect x="400" y="154" width="90" height="56" rx="8" fill={P.violet} /><path d="M418 192v-10M434 192v-22M450 192v-15M466 192v-28" stroke="#fff" strokeWidth="7" />
      <g fill="#fff"><rect x="550" y="44" width="44" height="44" rx="22" /><rect x="550" y="160" width="44" height="44" rx="22" /></g><path d="m562 66 7 7 13-14M562 182l7 7 13-14" stroke={P.ink} strokeWidth="3.5" fill="none" />
    </>
  ),
  cybersecurity: (
    <>
      <g fill="#dde3fa">{Array.from({ length: 60 }, (_, i) => <rect key={i} x={140 + (i % 12) * 31} y={34 + Math.floor(i / 12) * 38} width="23" height="28" rx="3" fill={i === 17 ? P.violet : i === 30 ? P.cyan : undefined} />)}</g>
      <g className="scan"><circle cx="312" cy="110" r="66" fill="#fff" fillOpacity=".55" stroke={P.ink} strokeWidth="7" /><path d="m360 158 46 46" stroke={P.ink} strokeWidth="13" strokeLinecap="round" /><path d="M312 76l28 10v22c0 18-12 29-28 36-16-7-28-18-28-36V86z" fill={P.blue} /><path d="m300 109 9 9 16-17" stroke="#fff" strokeWidth="5" fill="none" /></g>
    </>
  ),
  "software-development": (
    <>
      <g className="stack-3"><path d="m320 122 130 56-130 56-130-56z" fill={P.ink} /></g>
      <g className="stack-2"><path d="m320 82 130 56-130 56-130-56z" fill={P.violet} /></g>
      <g className="stack-1"><path d="m320 42 130 56-130 56-130-56z" fill="#fff" /><path d="m292 86-26 11 26 12M348 86l26 11-26 12M330 80l-20 37" stroke={P.ink} strokeWidth="5" fill="none" /></g>
    </>
  ),
  "digital-marketing": (
    <>
      <g className="shift-a"><rect x="150" y="52" width="340" height="46" rx="23" fill="#fff" /><circle cx="180" cy="74" r="8" stroke={P.ink} strokeWidth="3.5" fill="none" /><path d="m186 80 7 7" stroke={P.ink} strokeWidth="3.5" /><rect x="206" y="69" width="130" height="11" rx="2" fill={P.ink} /></g>
      <g className="shift-b"><rect x="170" y="116" width="300" height="58" rx="8" fill="#fff" /><rect x="186" y="132" width="26" height="26" rx="5" fill={P.blue} /><rect x="226" y="132" width="150" height="10" rx="2" fill={P.blue} /><rect x="226" y="149" width="210" height="8" rx="2" fill="#dde3fa" /></g>
      <g fill="#8a68ff"><rect x="170" y="186" width="300" height="44" rx="8" /><rect x="170" y="242" width="300" height="44" rx="8" opacity=".6" /></g>
    </>
  ),
};

export function ServiceVisual({ slug }: { slug: ServiceSlug }) {
  return <svg viewBox={slug === "ai-automation" ? "40 14 580 220" : slug === "software-development" ? "100 28 440 210" : "100 20 440 210"} preserveAspectRatio="xMidYMax meet" className="h-48 w-full sm:h-56" aria-hidden="true">{art[slug]}</svg>;
}
