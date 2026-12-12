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
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setShown(true);
      io.disconnect();
      window.removeEventListener("scroll", check);
    };
    // IntersectionObserver alone can miss an element after an anchor jump, so a position check backs it up,
    // but only until the element has appeared (so there are no lingering scroll handlers).
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) show();
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && show(), { threshold: 0.15 });
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => { io.disconnect(); window.removeEventListener("scroll", check); };
  }, []);

  const Comp = Tag as "div";
  return (
    <Comp ref={ref as never} className={`lp-reveal ${shown ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Comp>
  );
}
