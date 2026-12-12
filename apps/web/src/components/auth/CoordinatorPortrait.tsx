"use client";

import Avatar from "./Avatar";
import { useEffect, useState } from "react";
import { deskStatus } from "@/lib/deskTime";
import type { Coordinator } from "@/lib/coordinators";

// The coordinator as a person: portrait, name, and whether she (or he) is at their desk right now.
export default function CoordinatorPortrait({
  coordinator,
  size = 300,
  nod = 0,
  talking = false,
  className = "",
}: {
  coordinator: Coordinator | null;
  size?: number;
  nod?: number; // changes whenever they "react" to your answer (a nod, raised eyebrows, a wider smile)
  talking?: boolean; // their mouth moves while they speak
  className?: string;
}) {
  const [status, setStatus] = useState<{ open: boolean; delhi: string } | null>(null);
  useEffect(() => {
    const tick = () => setStatus(deskStatus());
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  const compact = size < 120;
  return (
    <div className={`flex ${compact ? "items-center gap-3" : "flex-col items-center text-center"} ${className}`}>
      <div key={nod} className={`${nod ? "lp-nod" : ""}`}>
        <div className="lp-breathe overflow-hidden rounded-full bg-brand-soft transition-opacity duration-700" style={{ width: size, height: size, opacity: coordinator ? 1 : 0 }}>
          {coordinator && <Avatar name={coordinator.name} size={size} reacting={nod > 0} />}
        </div>
      </div>
      <div className={`${compact ? "" : "mt-6"} transition-opacity duration-700 ${coordinator ? "opacity-100" : "opacity-0"}`}>
        <p className={`font-display leading-none ${compact ? "text-2xl" : "text-6xl"}`}>{coordinator?.name ?? " "}</p>
        <p className={`mt-1.5 font-semibold uppercase tracking-[0.14em] text-teal-deep ${compact ? "text-[0.65rem]" : "text-xs"}`}>{coordinator?.title ?? "\u00a0"}</p>
        <p className={`mt-2 items-center gap-2 text-navy/70 ${compact ? "hidden" : "flex justify-center text-sm"}`}>
          <span className={`h-2 w-2 rounded-full ${status?.open ? "bg-[#3aa05a]" : "bg-navy/30"}`} />
          {status ? `Always there for you · it's ${status.delhi} in India now` : " "}
        </p>
      </div>
    </div>
  );
}
