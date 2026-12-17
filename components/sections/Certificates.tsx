"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import styles from "./site.module.css";

// Copied from the old website. Every one of them is issued to Rosss S.p.A.
const media = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
  src: `/images/certificates/cer${n}.webp`,
  alt: `Certificate ${n} of 9, issued to Rosss S.p.A.`,
}));

export function Certificates() {
  const [index, setIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <ul className={styles.certificates}>
        {media.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
            >
              <Image src={item.src} alt={`Enlarge: ${item.alt}`} width={700} height={928} sizes="(max-width: 700px) 50vw, 220px" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox isOpen={isOpen} onOpenChange={setOpen} media={media} index={index} onIndexChange={setIndex} />
    </>
  );
}
