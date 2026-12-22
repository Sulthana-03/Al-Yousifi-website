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
 * These are draft starting articles with general storage advice, for the company to confirm.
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
    body: [
      { type: "p", text: "Start with how your goods are stored and handled: by hand in small units, or on pallets moved by forklift." },
      { type: "h2", text: "When shelving suits you" },
      { type: "p", text: "Shelving holds goods that people load and pick by hand, such as files, spare parts and cartons." },
      { type: "list", items: ["Bolted shelving for a rigid frame", "Bolt-free shelving for quick set-up", "Mobile shelving where floor space is short"] },
      { type: "h2", text: "When pallet racking suits you" },
      { type: "p", text: "Pallet racking holds goods on pallets, usually placed with a forklift." },
      { type: "list", items: ["Direct access to every pallet with standard racking", "Dense block storage with drive-in racking"] },
      { type: "h2", text: "Questions to answer first" },
      { type: "list", items: ["Are the goods loose, boxed or on pallets?", "How heavy is one shelf or one pallet load?", "How often does each item move in and out?"] },
    ],
  },
  {
    slug: "planning-a-warehouse-layout",
    title: "What to note before planning a warehouse",
    category: "Design",
    summary: "A few details about your building and your stock make the first conversation much quicker.",
    cover: "/images/photos/drawing-table.webp",
    coverAlt: "Two people going over a floor plan",
    body: [
      { type: "p", text: "A few details about your building and your stock make the first conversation much quicker." },
      { type: "h2", text: "About the building" },
      { type: "list", items: ["Floor area and clear height", "Position of columns, doors and lights", "The condition of the floor"] },
      { type: "h2", text: "About your stock" },
      { type: "list", items: ["Size and weight of what you store", "How many different product lines you hold", "How you expect this to change"] },
      { type: "h2", text: "About handling" },
      { type: "p", text: "The equipment you use decides how wide the aisles need to be and how high you can load." },
    ],
  },
  {
    slug: "moving-or-extending-racking",
    title: "Is your racking still right for your stock?",
    category: "Services",
    summary: "Signs that a storage layout may need another look as a business changes.",
    cover: "/images/home/news-3.webp",
    coverAlt: "Shelving racks and a walkway inside a large warehouse",
    body: [
      { type: "p", text: "Signs that a storage layout may need another look as a business changes." },
      { type: "h2", text: "Signs to look for" },
      { type: "list", items: ["Goods are standing in the aisles", "Upper levels are empty while the floor is full", "New products do not fit the existing levels"] },
      { type: "h2", text: "Damage" },
      { type: "p", text: "If an upright or beam is damaged, stop loading that section and have it looked at." },
      { type: "h2", text: "What can be done" },
      { type: "p", text: "An existing system can often be moved, corrected or extended instead of being replaced." },
    ],
  },
  {
    slug: "selecting-archive-storage",
    title: "Choosing storage for an archive room",
    category: "Products",
    summary: "Files and boxes add up quickly. These points help you pick between fixed and mobile shelving.",
    cover: "/images/home/project-5.webp",
    coverAlt: "Rows of shelving in an archive room",
    body: [
      { type: "p", text: "Files and boxes add up quickly. These points help you pick between fixed and mobile shelving." },
      { type: "h2", text: "Fixed shelving" },
      { type: "p", text: "Bolted or bolt-free shelving keeps every aisle open, which suits records that are used all day." },
      { type: "h2", text: "Mobile shelving" },
      { type: "p", text: "Mobile shelving stands on moving bases, so one aisle opens where it is needed and floor space is saved." },
      { type: "h2", text: "What to check" },
      { type: "list", items: ["How many metres of files you hold now", "How fast the archive grows", "The floor area and what the floor can carry", "How many people need access at once"] },
    ],
  },
];

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const categories = [...new Set(posts.map((p) => p.category))].map((name) => ({ name, slug: slugify(name) }));

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
