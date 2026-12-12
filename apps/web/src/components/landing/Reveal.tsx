"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Fade and rise once, when scrolled into view. A position check on scroll as well as an
// IntersectionObserver guarantees content is never left invisible after an anchor jump.
export default function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "p" | "h2" | "span" }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) setShown(true);
    };
    check();
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.15 });
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", check); };
  }, []);

  const Comp = Tag as "div";
  return (
    <Comp ref={ref as never} className={`lp-reveal ${shown ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Comp>
  );
}
