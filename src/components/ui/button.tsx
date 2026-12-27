import type { ComponentProps } from "react";

const styles = {
  primary: "bg-electric text-white hover:bg-ink",
  secondary: "bg-white text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink",
};
const base = "inline-flex min-h-12 items-center justify-center rounded-md px-6 text-base font-semibold transition-colors duration-200";

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return <a className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
