// The sectors the company has stored for. Each is shown by jobs and clients already on the site (content/site.ts).
// Wording is a draft for the company to confirm.

export type Industry = { slug: string; name: string; text: string; photo: string; alt: string };

export const industries: Industry[] = [
  {
    slug: "warehousing-logistics",
    name: "Warehousing & logistics",
    text: "Pallet racking for warehouses and distribution stores, planned around your pallets and forklifts.",
    photo: "/images/photos/warehouse-floor.webp",
    alt: "Pallet racking on a warehouse floor",
  },
  {
    slug: "retail-supermarkets",
    name: "Retail & stores",
    text: "Back-of-store and basement stock rooms, with shelving that keeps goods easy to find.",
    photo: "/images/products/p8.webp",
    alt: "Cartons stored on stock room shelving",
  },
  {
    slug: "healthcare",
    name: "Healthcare & hospitals",
    text: "Shelving for hospital stores and archive rooms where records and supplies must stay in order.",
    photo: "/images/photos/shelf-detail.webp",
    alt: "Close view of steel shelving",
  },
  {
    slug: "archives-records",
    name: "Archives & records",
    text: "Bolted and mobile shelving for files, books and archive boxes.",
    photo: "/images/products/p6.webp",
    alt: "Mobile shelving filled with archive boxes",
  },
  {
    slug: "government-education",
    name: "Government & education",
    text: "Storage for ministries, public bodies and universities, from a single room to a full hall.",
    photo: "/images/photos/shelving-hall.webp",
    alt: "A hall fitted with shelving",
  },
];

// What each industry's own page says (/industries/[slug]). Drafts for the company to confirm.
export type IndustryDetail = {
  title: string;
  heading: string;
  intro: string;
  challenges: [string, string][];
  products: string[];
  project?: string; // a project slug, only where the company's records show one
  faqs: { q: string; a: string }[];
  cta: string;
};

const quoteFaq = { q: "What details are needed for a quote?", a: "What you store, its size and weight, the floor area and clear height, and how you move goods." };

export const industryDetails: Record<string, IndustryDetail> = {
  "warehousing-logistics": {
    title: "Warehouse and logistics storage solutions in Kuwait",
    heading: "More pallets, still easy to reach",
    intro: "A warehouse has to hold as much as it can while forklifts keep moving. We choose racking around your pallets, your handling equipment and how often each line moves.",
    challenges: [["Space", "Pallet racking and mezzanine floors use the height you already pay for."], ["Access", "Aisles and levels are planned for the way you pick and move."], ["Change", "Systems can be extended or rearranged as your stock changes."]],
    products: ["heavy-duty", "drive-in", "mezzanine"],
    project: "kgl-mina-abdulla-warehouse",
    faqs: [{ q: "How do I plan a warehouse layout?", a: "Start with the floor area, clear height, columns and doors, then the size and weight of your loads and the equipment that handles them." }, quoteFaq],
    cta: "Request a warehouse consultation",
  },
  "retail-supermarkets": {
    title: "Retail stockroom shelving and racking in Kuwait",
    heading: "Back rooms that keep the shop floor full",
    intro: "Stock rooms and basements are often small and busy. Shelving and racking sized to the room keeps goods visible and quick to find.",
    challenges: [["Tight rooms", "Sizes are chosen to fit basements and back-of-store spaces."], ["Many lines", "Adjustable levels keep different products separate."], ["Fast picking", "Staff reach goods by hand without moving others."]],
    products: ["bolted-shelving", "twin-bay", "plastic-bins"],
    project: "azadea-pull-bear-basement",
    faqs: [{ q: "Which suits a stockroom, shelving or racking?", a: "Shelving for goods picked by hand; pallet racking for goods stored and moved on pallets." }, quoteFaq],
    cta: "Plan your stockroom",
  },
  healthcare: {
    title: "Hospital storage and archive shelving in Kuwait",
    heading: "Records and supplies kept in order",
    intro: "Hospitals store records and supplies that must be found without delay. Shelving and mobile shelving keep them organised in limited space.",
    challenges: [["Limited space", "Mobile shelving removes fixed aisles."], ["Order", "Clear shelves and bins keep items where staff expect them."], ["Cleaning", "Plastic bins and pallets are easy to clean."]],
    products: ["mobile-shelving", "bolt-free-shelving", "plastic-bins"],
    project: "international-hospital-archival-storage-room",
    faqs: [{ q: "Can an archive room hold more without building work?", a: "Often, by using mobile shelving in place of fixed rows. We check the floor and room first." }, quoteFaq],
    cta: "Discuss your storage room",
  },
  "archives-records": {
    title: "Archive and records shelving in Kuwait",
    heading: "Files you can find again",
    intro: "Archives grow every year. Bolted and mobile shelving hold files, books and boxes densely while keeping every one reachable.",
    challenges: [["Growth", "Shelving can be added as the archive grows."], ["Density", "Mobile bases open one aisle only where it is needed."], ["Retrieval", "Consistent levels make boxes easy to label and find."]],
    products: ["mobile-shelving", "bolted-shelving", "bolt-free-shelving"],
    project: "sultan-record-management-ahmadiah-project",
    faqs: [{ q: "What is mobile shelving?", a: "Shelving on moving bases, so one aisle can be opened where it is needed and floor space is saved." }, quoteFaq],
    cta: "Plan your archive",
  },
  "government-education": {
    title: "Storage systems for government and education in Kuwait",
    heading: "From a single room to a full hall",
    intro: "Ministries, public bodies and universities store documents, equipment and supplies. We have experience of government tendering in Kuwait since the company's early years.",
    challenges: [["Mixed contents", "Shelving, racking and bins can be combined."], ["Procurement", "We are used to preparing government tenders."], ["Long service", "Systems can be moved or extended later."]],
    products: ["bolted-shelving", "mobile-shelving", "medium-duty"],
    faqs: [{ q: "Do you respond to tenders?", a: "The company has worked in government tendering since its early years. Send us the tender details." }, quoteFaq],
    cta: "Discuss your requirement",
  },
};
