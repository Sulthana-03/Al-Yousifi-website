"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* A word with a hyphen (high-quality, bolt-free, Al-Yousifi) is never split across two lines.
   After the page is shown, the hyphen inside such a word becomes a non-breaking one, so the line breaks before the word instead.
   The text in the page's HTML is unchanged, so search engines still read the ordinary hyphen. */
const inWord = /(?<=[A-Za-z])-(?=[A-Za-z])/g;

function fix(root: ParentNode) {
  const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT);
  const found: Text[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node as Text;
    if (text.nodeValue && inWord.test(text.nodeValue)) found.push(text);
    inWord.lastIndex = 0;
  }
  for (const text of found) {
    if (text.parentElement?.closest("script, style, textarea, input")) continue;
    text.nodeValue = text.nodeValue!.replace(inWord, "\u2011");
  }
}

export function KeepHyphens() {
  const path = usePathname();
  useEffect(() => {
    const run = () => fix(document.body);
    const frame = requestAnimationFrame(run);
    const later = window.setTimeout(run, 600);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(later);
    };
  }, [path]);
  return null;
}
