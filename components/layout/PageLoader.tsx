"use client";

import Image from "next/image";
import { useEffect } from "react";
import logo from "../../public/images/brand/logo.webp";

/*
 * The loading screen. It waits only for what is on the first screen (four seconds at most),
 * marks <html data-ready> so the entrances can start, then fetches every other picture.
 */
export function PageLoader() {
  useEffect(() => {
    const ready = () => {
      if (document.documentElement.dataset.ready) return;
      document.documentElement.dataset.ready = "true";
      window.dispatchEvent(new Event("site-ready"));
      for (const img of document.images) img.loading = "eager"; // the rest, in the background
    };
    const pictures = [...document.images]
      .filter((img) => {
        const box = img.getBoundingClientRect();
        // The hero's second and third photographs are stacked unseen behind the first.
        return box.width > 0 && box.top < window.innerHeight && !(img.previousElementSibling instanceof HTMLImageElement);
      })
      .map((img) => {
        img.loading = "eager";
        if (img.complete) return null;
        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      });
    const limit = setTimeout(ready, 4000);
    const least = new Promise((resolve) => setTimeout(resolve, 600));
    Promise.all([...pictures, document.fonts.ready, least]).then(ready);
    return () => clearTimeout(limit);
  }, []);

  return (
    <div className="loader" aria-hidden="true">
      <Image src={logo} alt="" priority />
    </div>
  );
}
