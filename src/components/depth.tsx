"use client";

import { useRef, type ComponentProps } from "react";

/** Gives its layers a sense of depth: children with `.layer` and a `--z` move a little with the mouse. */
export function Depth({ className = "", ...props }: ComponentProps<"div">) {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className={`depth ${className}`} {...props}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = box.current!.getBoundingClientRect();
        box.current!.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
        box.current!.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
      }}
      onPointerLeave={() => { box.current!.style.removeProperty("--px"); box.current!.style.removeProperty("--py"); }} />
  );
}
