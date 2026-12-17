// All words and facts on the site. Change them here, not in the pages.
// Contact details are from alyousifiracking.com and still need the client's confirmation.

export const contact = {
  phone: "+965 9407 1270",
  phoneHref: "tel:+96594071270",
  fax: "+965 2481 2104",
  email: "director.racking@alyousifi.net",
  address: "Shuwaikh Industrial Area, near ROC roundabout, Kuwait",
};

// Paste each page's address into href. While it is empty the icon shows but does not link.
export const social = [
  { name: "Facebook", href: "" },
  { name: "Twitter", href: "" },
  { name: "Instagram", href: "" },
  { name: "LinkedIn", href: "" },
];

export const process = [
  { name: "Consultation", text: "We look at what you store and the budget you have." },
  { name: "Design", text: "We measure the site and draw the system on computer." },
  { name: "Supply", text: "A range of products is available from stock in Kuwait." },
  { name: "Installation", text: "Obstructions are solved before the crew starts." },
];

export type ProjectType = "Warehouse" | "Retail" | "Archive";

// No type is given where the source does not show what the job was.
export const projects: { client: string; work: string; type?: ProjectType }[] = [
  { client: "KGL", work: "Mina Abdulla warehouse", type: "Warehouse" },
  { client: "Azadea", work: "Decathlon warehouse", type: "Retail" },
  { client: "Azadea", work: "Pull & Bear basement, The Avenues", type: "Retail" },
  { client: "Kharafi National", work: "Sulaibiya project" },
  { client: "Sultan Record Management", work: "Ahmadiah project", type: "Archive" },
  { client: "International Hospital", work: "Archival storage room", type: "Archive" },
  { client: "Ali Abdulwahab", work: "Agility warehouse", type: "Warehouse" },
  { client: "Al Wafir", work: "Kabd warehouse", type: "Warehouse" },
  { client: "Hassan Abdul", work: "Furniture warehouse", type: "Warehouse" },
  { client: "Babtain", work: "Mina Abdulla project" },
];

// [logo file number, name]. The first twelve also appear on the home page.
export const clients: [number, string][] = [
  [2, "KNPC"], [3, "National Bank of Kuwait"], [4, "Hyundai"], [5, "Ministry of Education"],
  [7, "KGL Holding"], [9, "Kharafi National"], [10, "Kuwait National Assembly"], [13, "American University of Kuwait"],
  [20, "Gucci"], [22, "Dar Al Shifa"], [25, "Mabanee"], [27, "Alghanim"],
  [1, "Ali Abdulwahab"], [6, "Viva"], [8, "Sultan Records"], [11, "Asnaf"],
  [12, "City Centre"], [14, "Azadea"], [15, "Alforda"], [16, "American Mattress"],
  [17, "Muhammed Abdulrahman"], [18, "Al Rashid"], [19, "Public Authority for Civil Information"], [21, "Al Salam International Hospital"],
  [23, "Wafra"], [24, "JTC"], [26, "Public Institution for Social Security"], [28, "Al Wazzan"],
  [29, "CG Kuwait"], [30, "Albabtain Group"], [31, "Armada"],
];

// Written for now from the services already described on the site. No events or dates
// are claimed; replace these with the client's own news.
export const news = [
  {
    slug: "products-from-stock",
    title: "Racking and shelving from stock in Kuwait",
    label: "Products",
    summary: "A range of our products is available from stock in Kuwait. Ask us what suits your goods.",
  },
  {
    slug: "planning-a-warehouse-layout",
    title: "Planning a new warehouse layout",
    label: "Design",
    summary: "We measure your site and draw the system on computer, so columns and obstructions are solved early.",
  },
  {
    slug: "moving-or-extending-racking",
    title: "Moving or extending your racking",
    label: "Services",
    summary: "We move, correct and extend existing systems as your storage needs change.",
  },
];

export const companyLinks: [string, string][] = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Clients", "/clients"],
  ["News", "/news"],
  ["Contact", "/contact"],
  ["Certificates", "/about#certificates"],
];
