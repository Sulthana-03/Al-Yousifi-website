import { Button } from "@astryxdesign/core/Button";
import { faqs } from "../../content/faq";
import h from "../../app/home.module.css";
import { HoverOpen } from "./HoverOpen";

/* Questions open one by one with plain details/summary, so they work without script and read fully to search engines.
   Beside the list sits a short note for anyone whose question is not here. */
export function Faq({ items = faqs, askLink = false }: { items?: { q: string; a: string }[]; askLink?: boolean }) {
  return (
    <section className={h.faqLayout} aria-label="Frequently asked questions">
      <ol className={h.faq} data-hover-open={askLink ? "" : undefined}>
        {items.map((item, i) => (
          <li key={item.q}>
            <details name="faq" open={i === 0}>
              <summary>
                <span className={h.faqNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className={h.faqQ}>{item.q}</span>
                <span className={h.faqIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p>{item.a}</p>
            </details>
          </li>
        ))}
      </ol>
      {askLink && <HoverOpen />}
      <aside className={h.faqAside}>
        <h3>Still have a question?</h3>
        <p>Send us the size of your space and what you store, and we will come back with a proposal.</p>
        {askLink ? <Button label="Ask us a question" variant="primary" href="/contact" /> : <Button label="Request a quote" variant="primary" href="/request-a-quote" />}
      </aside>
    </section>
  );
}
