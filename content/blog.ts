/*
 * The blog. Each post below is what the editor (CMS) will supply for one article, so
 * the backend team can fill these same fields:
 *
 *   slug            the page address, e.g. "planning-a-warehouse-layout" -> /blog/planning-a-warehouse-layout
 *   title           the article's headline (one H1 on its page)
 *   category        one of the blog's categories, e.g. "Design"
 *   summary         one or two sentences, shown on cards and used as the Google description
 *   cover, coverAlt the cover photo and a plain description of it, for search engines and screen readers
 *   body            the article text as blocks: paragraph, h2, h3, list
 *   date            publishing date, "YYYY-MM-DD" (shown and sent to Google when present)
 *   author          optional
 *   seoTitle        optional Google title; the article title is used when empty
 *   seoDescription  optional Google description; the summary is used when empty
 *
 * These three are draft starting articles with general storage advice, for the company to confirm.
 * No dates or events are claimed; they are replaced with the company's own articles.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2" | "h3"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  cover: string;
  coverAlt: string;
  body: Block[];
  date?: string;
  author?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export const posts: Post[] = [
  {
    slug: "products-from-stock",
    title: "Shelving or pallet racking: which suits your goods?",
    category: "Products",
    summary: "Start with how your goods are stored and handled: by hand in small units, or on pallets moved by forklift.",
    cover: "/images/home/news-1.webp",
    coverAlt: "A large warehouse with pallets and racking seen from above",
    body: [{ type: "p", text: "Start with how your goods are stored and handled: by hand in small units, or on pallets moved by forklift." }, { type: "list", items: ["Are the goods loose, boxed or on pallets?", "Are they picked by hand or moved by forklift?", "How heavy is one shelf or one pallet load?", "How often does each item move in and out?"] }],
  },
  {
    slug: "planning-a-warehouse-layout",
    title: "What to note before planning a warehouse",
    category: "Design",
    summary: "A few details about your building and your stock make the first conversation much quicker.",
    cover: "/images/photos/drawing-table.webp",
    coverAlt: "Two people going over a floor plan",
    body: [{ type: "p", text: "A few details about your building and your stock make the first conversation much quicker." }, { type: "list", items: ["Floor area and clear height", "Position of columns, doors and lights", "Size and weight of what you store", "The handling equipment you use"] }],
  },
  {
    slug: "moving-or-extending-racking",
    title: "Is your racking still right for your stock?",
    category: "Services",
    summary: "Signs that a storage layout may need another look as a business changes.",
    cover: "/images/home/news-3.webp",
    coverAlt: "Shelving racks and a walkway inside a large warehouse",
    body: [{ type: "p", text: "Signs that a storage layout may need another look as a business changes." }, { type: "list", items: ["Goods are standing in the aisles", "Upper levels are empty while the floor is full", "New products do not fit the existing levels", "Uprights or beams show damage"] }],
  },
];

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const categories = [...new Set(posts.map((p) => p.category))].map((name) => ({ name, slug: slugify(name) }));

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
