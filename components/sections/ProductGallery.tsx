"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import c from "../inner/inner.module.css";

/* First photo large, any others under it. Selecting one opens it full size. */
export function ProductGallery({ name, photos }: { name: string; photos: string[] }) {
  const [index, setIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);
  const media = photos.map((src, i) => ({ src, alt: photos.length > 1 ? `${name}, photo ${i + 1}` : name }));

  return (
    <div>
      <div className={c.gallery}>
        {media.map((item, i) => (
          <button key={item.src} type="button" onClick={() => { setIndex(i); setOpen(true); }}>
            <Image src={item.src} alt={`Enlarge: ${item.alt}`} fill sizes="(max-width: 900px) 100vw, 560px" priority={i === 0} />
          </button>
        ))}
      </div>
      <Lightbox isOpen={isOpen} onOpenChange={setOpen} media={media} index={index} onIndexChange={setIndex} />
    </div>
  );
}
