import Image from "next/image";
import Link from "next/link";
import { HairlineFigure, type FigureName } from "../figures/HairlineFigure";
import styles from "./site.module.css";

type Props = { title: string; intro?: string; trail?: [string, string][]; figure?: FigureName; photo?: string };

/* Company pages open on a photograph, product and enquiry pages on a drawing. */
export function PageHead({ title, intro, trail, figure, photo }: Props) {
  return (
    <div className={`${styles.section} ${styles.head} ${photo ? styles.onPhoto : styles.hero}`}>
      {photo && <Image src={photo} alt="" fill priority sizes="100vw" />}
      <div className={figure ? styles.headSplit : styles.headText}>
        <div>
          {trail && (
            <nav aria-label="Breadcrumb">
              <p className={styles.crumbs}>
                {trail.map(([label, href]) => (
                  <span key={href}>
                    <Link href={href}>{label}</Link> /{" "}
                  </span>
                ))}
                {title}
              </p>
            </nav>
          )}
          <h1>{title}</h1>
          {intro && <p className={styles.intro}>{intro}</p>}
        </div>
        {figure && <HairlineFigure name={figure} />}
      </div>
    </div>
  );
}
