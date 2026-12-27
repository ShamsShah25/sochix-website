import { Photo } from "@/components/ui/photo";
import { MARK } from "@/components/brand/logo";

const C = { ink: "#0a1036", slate: "#5a628a", blue: "#2a38ff", cyan: "#19c9ea", line: "#e3e7f4", soft: "#f2f4fc" };

/**
 * A real laptop photo with an example dashboard drawn on its screen. The drawing uses the photo's own
 * 1200 x 800 coordinates, and both sit in one block, so the screen lines up at every size.
 */
export function HeroVisual() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mist ring-1 ring-ink/10 lg:aspect-[6/5]">
      <div className="hero-photo absolute aspect-[3/2]">
        <Photo name="hero" alt="Laptop on a desk showing an example business dashboard with orders, a revenue chart and completed automations" sizes="(min-width: 64rem) 74rem, 200vw" priority />
        <svg viewBox="0 0 1200 800" className="absolute inset-0 size-full" aria-hidden="true">
          <g transform="translate(393 229)">
            <rect width="408" height="259" rx="2" fill="#fff" />
            <rect width="74" height="259" fill={C.ink} />
            <g transform="translate(12 13) scale(.13)"><path d={MARK.solid} fill="#fff" /><path d={MARK.strands} fill={C.cyan} /></g>
            {["Overview", "Orders", "Customers", "Agents", "Reports"].map((t, i) => <g key={t}>{i === 0 && <rect x="6" y="40" width="62" height="16" rx="3" fill="#ffffff" opacity=".14" />}<text x="13" y={51 + i * 20} fontSize="7.5" fill="#fff" opacity={i ? 0.65 : 1}>{t}</text></g>)}
            <text x="88" y="24" fontSize="12" fontWeight="650" fill={C.ink}>Overview</text><rect x="344" y="12" width="52" height="16" rx="3" fill={C.blue} /><text x="370" y="22.5" fontSize="7" fontWeight="600" fill="#fff" textAnchor="middle">New order</text>
            {[["Orders", "128"], ["Awaiting reply", "4"], ["Tasks automated", "312"]].map(([l, v], i) => <g key={l}><rect x={88 + i * 104} y="38" width="98" height="42" rx="4" fill={C.soft} /><text x={96 + i * 104} y="52" fontSize="7" fill={C.slate}>{l}</text><text x={96 + i * 104} y="70" fontSize="15" fontWeight="650" fill={C.ink}>{v}</text></g>)}
            <text x="88" y="98" fontSize="8" fontWeight="600" fill={C.ink}>Revenue</text>
            <path d="M88 112h200M88 134h200M88 156h200M88 178h200" stroke={C.line} />
            <path d="M88 170c22-4 30-14 48-12s26 10 46-4 26-20 48-18 34-14 58-24v66H88z" fill={C.blue} opacity=".1" /><path d="M88 170c22-4 30-14 48-12s26 10 46-4 26-20 48-18 34-14 58-24" stroke={C.blue} strokeWidth="2" fill="none" /><circle cx="288" cy="112" r="3" fill={C.blue} />
            <text x="302" y="98" fontSize="8" fontWeight="600" fill={C.ink}>Automations</text>
            {["Order sync", "Invoices", "Follow-ups", "Stock alerts"].map((t, i) => <g key={t}><circle cx="306" cy={113 + i * 19} r="3" fill="#0f8a5f" /><text x="314" y={115.5 + i * 19} fontSize="7.5" fill={C.ink}>{t}</text><text x="396" y={115.5 + i * 19} fontSize="6.5" fill={C.slate} textAnchor="end">Done</text></g>)}
            <path d="M88 194h308" stroke={C.line} />
            {[["Order 1042", "Reply drafted by agent"], ["Order 1041", "Packed"], ["Order 1040", "Delivered"]].map(([a, b], i) => <g key={a}><text x="88" y={208 + i * 17} fontSize="7.5" fontWeight="600" fill={C.ink}>{a}</text><text x="150" y={208 + i * 17} fontSize="7.5" fill={C.slate}>{b}</text><rect x="350" y={201 + i * 17} width="46" height="10" rx="2" fill={i ? C.soft : "#e2e4ff"} /></g>)}
          </g>
        </svg>
      </div>
    </div>
  );
}
