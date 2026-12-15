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
    <span className="relative inline-flex h-9 min-w-[10.5rem] items-center overflow-hidden align-middle md:h-[1.4em] md:min-w-[15ch]" aria-live="off">
      <span key={i} className="lp-hello lp-city absolute inset-y-0 left-0 flex items-center whitespace-nowrap">{CITIES[i]}?</span>
    </span>
  );
}
