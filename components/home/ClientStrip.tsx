"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { clients } from "../../content/site";
import h from "../../app/home.module.css";

/* A slow strip of logos. It can be paused, and stands still if motion is turned off. */
export function ClientStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className={h.marquee}>
        <div className={h.track} data-paused={paused}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {clients.map(([file, name]) => (
                <li key={file}>
                  <Image src={`/clients/${file}.jpg`} alt={name} width={160} height={96} loading="eager" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className={h.stripActions}>
        <Button label={paused ? "Play logos" : "Pause logos"} onClick={() => setPaused(!paused)} />
        <Button label="All clients" variant="primary" href="/clients" />
      </div>
    </>
  );
}
