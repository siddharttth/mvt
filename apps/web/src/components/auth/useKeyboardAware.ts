"use client";
import { useEffect } from "react";

/**
 * Phone keyboards cover half the screen. This keeps the field you are typing in (and the button under it) in view
 * when the keyboard opens, closes or the screen rotates, and tells the page whether it is on a touch device so it does
 * not pop the keyboard open before anyone has read the greeting.
 */
export function useKeyboardAware() {
  useEffect(() => {
    let timer: number | undefined;
    const reveal = () => {
      window.clearTimeout(timer);
      // wait for the keyboard animation to settle, then bring the active field to the middle of what is left
      timer = window.setTimeout(() => {
        const el = document.activeElement;
        if (el instanceof HTMLElement && el.matches("input, select, textarea")) {
          el.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }, 280);
    };
    const vv = window.visualViewport;
    document.addEventListener("focusin", reveal);
    vv?.addEventListener("resize", reveal);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("focusin", reveal);
      vv?.removeEventListener("resize", reveal);
    };
  }, []);

}

/** Ref callback: focus a field on mount only where there is no on-screen keyboard to pop up. */
export function focusOnDesktop(el: HTMLElement | null) {
  if (el && !window.matchMedia("(pointer: coarse)").matches) el.focus();
}
