"use client";

import { IconButton } from "@astryxdesign/core/IconButton";
import { useEffect, useState } from "react";
import styles from "./SiteFooter.module.css";

/* Appears once the visitor has scrolled past the first screen. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const check = () => setShown(window.scrollY > window.innerHeight * 0.8);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  /* Tells the WhatsApp button to step up and make room while this button is showing. */
  useEffect(() => {
    const root = document.documentElement;
    if (shown) root.setAttribute("data-to-top", "");
    else root.removeAttribute("data-to-top");
    return () => root.removeAttribute("data-to-top");
  }, [shown]);

  if (!shown) return null;

  const toTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
  };

  return (
    <span className={styles.toTop}>
      <IconButton
        label="Back to top"
        variant="primary"
        size="lg"
        elevation="med"
        onClick={toTop}
        icon={
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        }
      />
    </span>
  );
}
