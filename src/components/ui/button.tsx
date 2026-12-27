import type { ComponentProps } from "react";

const styles = {
  primary: "bg-electric text-white hover:bg-[#1622d8]",
  secondary: "bg-white text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/50",
};
const base = "inline-flex min-h-12 items-center justify-center rounded-md px-6 font-semibold transition-colors duration-200";

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return <a className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
