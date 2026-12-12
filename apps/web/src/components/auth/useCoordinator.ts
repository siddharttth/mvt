"use client";
import { useEffect, useState } from "react";
import { coordinatorByName, randomCoordinator, type Coordinator } from "@/lib/coordinators";

export type { Coordinator };
const KEY = "curavia-coordinator";

/**
 * Each new visitor is given Asmi or Siddharth at random and keeps the same one on every page (and, once they register, on
 * their account). Open any page with ?coordinator=asmi or ?coordinator=siddharth to see a specific one.
 * null until the browser has chosen, so the server and the first client render match.
 */
export function useCoordinator(): Coordinator | null {
  const [c, setC] = useState<Coordinator | null>(null);
  useEffect(() => {
    let pick = coordinatorByName(new URLSearchParams(window.location.search).get("coordinator"));
    if (!pick) { try { pick = coordinatorByName(localStorage.getItem(KEY)); } catch { /* private mode */ } }
    if (!pick) pick = randomCoordinator();
    try { localStorage.setItem(KEY, pick.name); } catch { /* ignore */ }
    setC(pick);
  }, []);
  return c;
}
