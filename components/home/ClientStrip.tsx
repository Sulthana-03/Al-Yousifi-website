import Image from "next/image";
import { clients } from "../../content/site";
import h from "../../app/home.module.css";

/* A slow strip of logos. It pauses under the pointer, and stands still if motion is turned off. */
export function ClientStrip() {
  return (
    <div className={h.marquee}>
      <div className={h.track}>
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
  );
}
