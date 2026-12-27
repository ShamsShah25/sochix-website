import type { ComponentProps } from "react";

const styles = {
  primary: "bg-electric text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_12px_24px_-10px_rgb(42_56_255/0.7)] hover:bg-ink",
  secondary: "bg-white text-ink shadow-[0_12px_24px_-14px_rgb(10_16_54/0.45)] ring-1 ring-inset ring-ink/15 hover:ring-ink",
};
const base = "inline-flex min-h-12 items-center justify-center rounded-lg px-6 text-base font-semibold transition-colors duration-200";

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return <a className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
