"use client";
import { useEffect, useState } from "react";
import { CITIES } from "./data";

// Cycles through the cities our patients fly in from.
export default function Hello() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % CITIES.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.4em] min-w-[11ch] items-center overflow-hidden align-bottom" aria-live="off">
      <span key={i} className="lp-hello absolute left-0 whitespace-nowrap">{CITIES[i]}</span>
    </span>
  );
}
