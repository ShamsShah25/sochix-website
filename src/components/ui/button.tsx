import Link from "next/link";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-electric text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_40px_-8px_rgb(42_56_255/0.7)] hover:bg-[#4350ff]",
  secondary: "rim bg-white/[0.06] text-white backdrop-blur-md hover:bg-white/[0.13]",
};
const base = "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 font-semibold transition-colors duration-200";

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof styles };

export function ButtonLink({ variant = "primary", className = "", href, ...props }: Props) {
  const classes = `${base} ${styles[variant]} ${className}`;
  const external = typeof href === "string" && /^(https?:|\/chat\b)/.test(href);
  return external ? <a href={href} target="_blank" rel="noopener" className={classes} {...props} /> : <Link href={href} className={classes} {...props} />;
}
