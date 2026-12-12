"use client";
import { useEffect, useState } from "react";

// The coordinator's lines arrive one after another, with a little "typing" pause before each, like a person writing to you.
export default function Lines({ lines, className = "", lastClassName = "", onTalking, onReveal }: { lines: string[]; className?: string; lastClassName?: string; onTalking?: (talking: boolean) => void; onReveal?: () => void }) {
  const [shown, setShown] = useState(0);
  const key = lines.join("|");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(lines.length); return; }
    setShown(0);
    const timers = lines.map((_, i) => window.setTimeout(() => setShown(i + 1), 450 + i * 950));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // whoever is "speaking" moves their mouth for a moment each time a new line appears
  useEffect(() => {
    if (!onTalking || shown === 0) return;
    onTalking(true);
    const t = window.setTimeout(() => onTalking(false), 1100);
    return () => { window.clearTimeout(t); onTalking(false); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, key]);

  // each new line can push the controls down the screen: let the page follow
  useEffect(() => {
    if (!onReveal) return;
    const t = window.setTimeout(onReveal, 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, key]);

  return (
    <div aria-live="polite" className={className}>
      {lines.slice(0, shown).map((l, i) => (
        <p key={l} className={`lp-note ${i === lines.length - 1 ? lastClassName : "mb-2 text-xl md:text-2xl xl:text-[1.9rem]"}`}>{l}</p>
      ))}
      {shown < lines.length && (
        <p className="lp-dots mt-2 h-6" aria-hidden><i /><i /><i /></p>
      )}
    </div>
  );
}
