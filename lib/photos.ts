/*
 * Banner and closing-card photographs, chosen per page so the same picture is not shown twice on one
 * page and the same banner is not used on neighbouring pages. Change a picture here, in one place.
 */
const p = (name: string) => `/images/photos/${name}.webp`;
const h = (name: string) => `/images/home/${name}.webp`;

const exact: Record<string, string> = {
  "/about": p("site-walk"),
  "/certificates": p("shelf-detail"),
  "/products": p("forklift-aisle"),
  "/products/shelving-systems": h("news-2"),
  "/products/pallet-racking": h("news-1"),
  "/products/specialised-structures": h("news-3"),
  "/products/accessories": p("racking-run"),
  "/industries": p("stocked-aisle"),
  "/industries/warehousing-logistics": h("project-2"),
  "/industries/retail-supermarkets": h("project-3"),
  "/industries/healthcare": h("project-5"),
  "/industries/archives-records": h("project-6"),
  "/industries/government-education": h("project-4"),
  "/services": p("warehouse-aisle"),
  "/services/consultation": h("news-2"),
  "/services/warehouse-design": h("news-3"),
  "/services/supply": h("news-1"),
  "/services/installation": h("project-2"),
  "/services/after-sales": h("project-4"),
  "/projects": p("racking-run"),
  "/clients": p("warehouse-floor"),
  "/blog": p("shelving-hall"),
  "/contact": p("kuwait"),
  "/request-a-quote": p("drawing-table"),
  "/privacy": p("warehouse-floor"),
  "/thank-you": p("shelving-hall"),
  "/photo-credits": p("stocked-aisle"),
};

// Pages with one address per item: the banner follows the item's list position.
const projectPool = [p("shelving-hall"), p("warehouse-floor"), p("stocked-aisle"), p("forklift-aisle"), p("warehouse-aisle"), p("drawing-table")];
const articlePool = [p("warehouse-aisle"), p("stocked-aisle"), p("racking-run"), h("project-1")];
const pick = (pool: string[], key: string) => pool[[...key].reduce((n, ch) => n + ch.charCodeAt(0), 0) % pool.length];

export function heroFor(path: string): string {
  if (exact[path]) return exact[path];
  const [, section, a] = path.split("/");
  if (section === "products" && a) return exact[`/products/${a}`] ?? p("forklift-aisle");
  if (section === "projects") return pick(projectPool, path);
  if (section === "blog") return a === "category" ? p("warehouse-floor") : pick(articlePool, path);
  return p("stocked-aisle");
}

export const ctaPool = [p("racking-run"), p("shelving-hall"), p("forklift-aisle"), p("warehouse-aisle"), p("stocked-aisle"), p("warehouse-floor")];
export function ctaFor(path: string): string {
  const hero = heroFor(path);
  const start = [...path].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  for (let i = 0; i < ctaPool.length; i++) {
    const choice = ctaPool[(start + i) % ctaPool.length];
    if (choice !== hero) return choice;
  }
  return ctaPool[0];
}
