"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** A list item that leans towards the mouse. Touch and reduced motion get a still card (see globals.css). */
export function Tilt({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const card = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`); card.current.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
  };
  const leave = () => { card.current?.style.setProperty("--ry", "0deg"); card.current?.style.setProperty("--rx", "0deg"); };
  return <li id={id} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className.split(" ").filter((c) => c.includes("col-span")).join(" ")}`}><div ref={card} className={`tilt-card ${className.split(" ").filter((c) => !c.includes("col-span")).join(" ")}`}>{children}</div></li>;
}
