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
