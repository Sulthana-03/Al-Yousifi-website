"use client";

import { useEffect } from "react";

// Plays each [data-anim] element's entrance when it scrolls into view, and counts up each [data-count].
// Without script, or with motion turned off, everything is simply there.
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames: number[] = [];

    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const from = end > 1000 ? end - 60 : 0; // years run the last sixty, small numbers from nothing
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / 1600, 1);
        el.textContent = String(Math.round(from + (end - from) * (1 - (1 - t) ** 3)));
        if (t < 1) frames.push(requestAnimationFrame(step));
      };
      frames.push(requestAnimationFrame(step));
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const el = target as HTMLElement;
          if (el.dataset.count) count(el);
          else el.dataset.state = "in";
          seen.unobserve(el);
        }
      },
      // Starts as soon as the element is on the screen, so the area under the opening banner is never left looking empty.
      { rootMargin: "0px" },
    );

    const waiting: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
      // What is already above the reader stays as it is.
      if (el.getBoundingClientRect().bottom < 0) return;
      el.dataset.state = "wait";
      waiting.push(el);
    });

    // Nothing moves behind the loading screen.
    const start = () => [...waiting, ...document.querySelectorAll<HTMLElement>("[data-count]")].forEach((el) => seen.observe(el));
    if (document.documentElement.dataset.ready) start();
    else window.addEventListener("site-ready", start, { once: true });

    return () => {
      window.removeEventListener("site-ready", start);
      seen.disconnect();
      frames.forEach(cancelAnimationFrame);
      document.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => delete el.dataset.state);
    };
  }, []);

  return null;
}
