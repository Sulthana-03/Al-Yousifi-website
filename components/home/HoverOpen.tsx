"use client";

import { useEffect } from "react";

/* On inner pages, pointing at a question opens it and closes the one that was open.
   Touch and keyboard still tap or press to open; the questions stay in the page's HTML either way. */
export function HoverOpen() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>("[data-hover-open]").forEach((list) => {
      list.querySelectorAll<HTMLDetailsElement>("details").forEach((item) => {
        const summary = item.querySelector("summary");
        if (!summary) return;
        const over = (event: PointerEvent) => { if (event.pointerType === "mouse") item.open = true; };
        // With a mouse the question is already open by now, so a click must not shut it again.
        const click = (event: MouseEvent) => { if (item.open && (event as PointerEvent).pointerType === "mouse") event.preventDefault(); };
        summary.addEventListener("pointerenter", over);
        summary.addEventListener("click", click);
        cleanups.push(() => { summary.removeEventListener("pointerenter", over); summary.removeEventListener("click", click); });
      });
    });
    return () => cleanups.forEach((undo) => undo());
  }, []);
  return null;
}
