import Image from "next/image";
import c from "./inner.module.css";

/* Challenges and solutions: dark cards in the style of the About page mission cards.
   Each card has a small gold label (the challenge) and the solution written large. */
export function ChallengeCards({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className={`${c.useCards} ${c.challengeCards}`} style={{ "--n": items.length } as React.CSSProperties}>
      {items.map(([name, text], i) => (
        <li key={name} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
          <Image className={c.useBg} src="/images/photos/racking-run.webp" alt="" fill sizes="(max-width: 900px) 100vw, 400px" />
          <span className={c.challengeLabel}>{name}</span>
          <p className={c.challengeText}>{text}</p>
        </li>
      ))}
    </ul>
  );
}
