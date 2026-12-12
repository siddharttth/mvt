"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Light-weight "realtime": re-fetches server data on an interval while the tab is visible.
export default function AutoRefresh({ seconds = 10 }: { seconds?: number }) {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => document.visibilityState === "visible" && router.refresh(), seconds * 1000);
    return () => clearInterval(t);
  }, [router, seconds]);
  return null;
}
