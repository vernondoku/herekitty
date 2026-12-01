"use client";
import { useEffect, useRef } from "react";

type Props = {
  /** which asset: the cat's head+paws, or the whole logo */
  kind?: "cat" | "logo";
  /** slide in from the right edge instead of up from the bottom */
  side?: boolean;
  /** play the peek once and stay up, instead of looping */
  once?: boolean;
  delay?: number;   // seconds
  dur?: number;     // seconds per loop
  className?: string; // position + size (absolute; parent must be position:relative)
  label?: string;
};

/**
 * Peekaboo cat. A clipped window on the edge of a section; the cat slides into view the first time the
 * window scrolls on screen, then loops. Pure CSS motion; this component only flips `is-on`.
 */
export default function Peek({ kind = "cat", side, once, delay = 0, dur = 7, className = "", label = "Here Kitty cat peeking in" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("is-on"); return; }
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { el.classList.add("is-on"); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const img = kind === "logo" ? "/media/logo.png" : "/media/cat-peek.png";
  return (
    <div ref={ref} className={`peek ${side ? "side" : ""} ${once ? "once" : ""} ${className}`} role="img" aria-label={label}
      style={{ ["--peek-delay" as string]: `${delay}s`, ["--peek-dur" as string]: `${dur}s` }}>
      <div className="peek-img" style={{ backgroundImage: `url(${img})`}} />
    </div>
  );
}
