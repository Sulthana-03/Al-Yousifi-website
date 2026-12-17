"use client";

import { useEffect } from "react";

/* On the home page, clicking the header or footer logo goes back to the top. */
export function LogoToTop() {
  useEffect(() => {
    const toTop = (event: MouseEvent) => {
      // A new tab or window was asked for: leave the click alone.
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = (event.target as Element).closest?.('a[href="/"]');
      if (!link?.querySelector("img") || window.location.pathname !== "/") return;
      event.preventDefault();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
    };
    window.addEventListener("click", toTop, true);
    return () => window.removeEventListener("click", toTop, true);
  }, []);

  return null;
}
