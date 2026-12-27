import type { ServiceSlug } from "@/content/services";

const C = { ink: "#0a1036", slate: "#5a628a", blue: "#2a38ff", line: "#e3e7f4", soft: "#f2f4fc", ok: "#0f8a5f", warn: "#b45309", bad: "#b3142b" };
const Tick = ({ x, y }: { x: number; y: number }) => <g><circle cx={x} cy={y} r="7" fill="#dcf5ea" /><path d={`m${x - 3} ${y} 2.2 2.4 4-4.6`} stroke={C.ok} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;

/** Small example interfaces for services a photo can't explain alone. Decorative: the photo's alt text describes them. */
const panels: Partial<Record<ServiceSlug, { box: string; art: React.ReactNode }>> = {
  "agentic-ai": {
    box: "0 0 260 142",
    art: (
      <>
        <text x="16" y="25" fontSize="12" fontWeight="650" fill={C.ink}>Support agent</text><text x="244" y="25" fontSize="10" fill={C.slate} textAnchor="end">Order 1042</text>
        <path d="M0 37h260" stroke={C.line} />
        {["Read the customer's message", "Found the delayed parcel", "Drafted a reply"].map((t, i) => <g key={t}><Tick x={23} y={54 + i * 19} /><text x="37" y={57.5 + i * 19} fontSize="10.5" fill={C.ink}>{t}</text></g>)}
        <rect x="12" y="106" width="236" height="26" rx="4" fill={C.soft} /><text x="22" y="122.5" fontSize="10.5" fontWeight="600" fill={C.ink}>Waiting for your approval</text>
        <rect x="194" y="110" width="50" height="18" rx="3" fill={C.blue} /><text x="219" y="122.5" fontSize="9.5" fontWeight="600" fill="#fff" textAnchor="middle">Approve</text>
      </>
    ),
  },
  "business-automation": {
    box: "0 0 300 96",
    art: (
      <>
        <text x="16" y="24" fontSize="12" fontWeight="650" fill={C.ink}>Order workflow</text><g><circle cx="248" cy="20.5" r="3" fill={C.ok} /><text x="284" y="24" fontSize="10" fill={C.slate} textAnchor="end">Active</text></g>
        <path d="M74 60h12M144 60h12M214 60h12" stroke={C.blue} strokeWidth="1.8" /><path d="m83 57 3 3-3 3M153 57l3 3-3 3M223 57l3 3-3 3" stroke={C.blue} strokeWidth="1.8" fill="none" />
        {["New order", "Check stock", "Invoice", "Message"].map((t, i) => <g key={t}><rect x={16 + i * 70} y="44" width="58" height="32" rx="4" fill={i ? C.soft : C.blue} stroke={i ? C.line : C.blue} /><text x={45 + i * 70} y="63.5" fontSize="9" fontWeight="600" fill={i ? C.ink : "#fff"} textAnchor="middle">{t}</text></g>)}
      </>
    ),
  },
  cybersecurity: {
    box: "0 0 260 122",
    art: (
      <>
        <text x="16" y="25" fontSize="12" fontWeight="650" fill={C.ink}>Security alerts</text><text x="244" y="25" fontSize="10" fill={C.slate} textAnchor="end">Last 24 hours</text>
        <path d="M0 37h260" stroke={C.line} />
        {([["Repeated failed sign-ins", "High", C.bad, "#fde8eb"], ["Sign-in from a new device", "Medium", C.warn, "#fdf0dc"], ["Update available for server", "Low", C.slate, C.soft]] as const).map(([t, l, c, bg], i) => (
          <g key={t}><text x="16" y={57.5 + i * 24} fontSize="10.5" fill={C.ink}>{t}</text><rect x="198" y={45 + i * 24} width="46" height="17" rx="3" fill={bg} /><text x="221" y={57 + i * 24} fontSize="9" fontWeight="650" fill={c} textAnchor="middle">{l}</text></g>
        ))}
      </>
    ),
  },
};

export function ServicePanel({ slug }: { slug: ServiceSlug }) {
  const panel = panels[slug];
  if (!panel) return null;
  return <svg viewBox={panel.box} aria-hidden="true" className="absolute bottom-3 left-3 h-auto w-[62%] max-w-72 rounded-md bg-white shadow-lg shadow-ink/40 sm:bottom-4 sm:left-4 sm:w-[74%]">{panel.art}</svg>;
}
