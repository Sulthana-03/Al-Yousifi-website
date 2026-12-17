"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import { HairlineFigure } from "../figures/HairlineFigure";
import styles from "./site.module.css";

export function ProductGallery({ name, photos }: { name: string; photos: string[] }) {
  const [index, setIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);
  const media = photos.map((src, i) => ({ src, alt: `${name}, photo ${i + 1}` }));

  return (
    <div>
      {!media.length && <div className={styles.drawing}><HairlineFigure name="bins" /></div>}
      <div className={styles.gallery}>
        {media.map((item, i) => (
          <button
            key={item.src}
            type="button"
            className={styles.photo}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
          >
            <Image src={item.src} alt={`Enlarge ${item.alt}`} fill sizes="(max-width: 900px) 100vw, 560px" />
          </button>
        ))}
      </div>
      <Lightbox isOpen={isOpen} onOpenChange={setOpen} media={media} index={index} onIndexChange={setIndex} />
    </div>
  );
}
