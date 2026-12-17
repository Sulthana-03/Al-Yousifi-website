"use client";

import Image from "next/image";
import { useEffect } from "react";
import logo from "../../public/images/brand/logo.webp";

/*
 * The loading screen. It stays until every picture and font on the page has arrived
 * (eight seconds at most), then marks <html data-ready> so the entrances can start.
 */
export function PageLoader() {
  useEffect(() => {
    const ready = () => {
      if (document.documentElement.dataset.ready) return;
      document.documentElement.dataset.ready = "true";
      window.dispatchEvent(new Event("site-ready"));
    };
    const pictures = [...document.images].map((img) => {
      img.loading = "eager"; // also fetch the ones further down the page
      if (img.complete) return null;
      return new Promise((resolve) => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    });
    const limit = setTimeout(ready, 8000);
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
