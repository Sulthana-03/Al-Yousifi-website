// All words and facts on the site. Change them here, not in the pages.
// Contact details are from the old website (existing website/1.Design/Contact.html) and still need the client's confirmation.

export const contact = {
  phone: "+965 2220 2493",
  phoneHref: "tel:+96522202493",
  fax: "2484 0847",
  email: "info@alyousifi.net",
  address: "Shuwaikh, Block C, Street 30, Sweet Land Chocolate Factory, 1st Floor, Kuwait",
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
// `photo` is a representative picture, not a photograph of the job. `size` only where the company has stated it.
type Project = { client: string; work: string; type?: ProjectType; location?: string; size?: string; industry?: string; photo?: string; systems?: string[] };

const projectList: Project[] = [
  { client: "KGL", work: "Mina Abdulla warehouse", type: "Warehouse", location: "Mina Abdulla, Kuwait", size: "25,000 m²", industry: "warehousing-logistics", photo: "/images/home/project-1.webp", systems: ["heavy-duty", "drive-in", "mezzanine"] },
  { client: "Azadea", work: "Decathlon warehouse", type: "Retail", industry: "retail-supermarkets", photo: "/images/home/project-2.webp", systems: ["heavy-duty", "twin-bay", "plastic-bins"] },
  { client: "Azadea", work: "Pull & Bear basement, The Avenues", type: "Retail", location: "The Avenues, Kuwait", industry: "retail-supermarkets", photo: "/images/home/project-3.webp", systems: ["bolted-shelving", "long-span-picking", "multi-tier"] },
  { client: "Kharafi National", work: "Sulaibiya project", location: "Sulaibiya, Kuwait", photo: "/images/home/project-4.webp", systems: ["heavy-duty", "cantilever", "medium-duty"] },
  { client: "Sultan Record Management", work: "Ahmadiah project", type: "Archive", industry: "archives-records", photo: "/images/home/project-5.webp", systems: ["mobile-shelving", "bolted-shelving", "bolt-free-shelving"] },
  { client: "International Hospital", work: "Archival storage room", type: "Archive", industry: "healthcare", photo: "/images/home/project-6.webp", systems: ["mobile-shelving", "bolted-shelving", "plastic-bins"] },
  { client: "Ali Abdulwahab", work: "Agility warehouse", type: "Warehouse" },
  { client: "Al Wafir", work: "Kabd warehouse", type: "Warehouse" },
  { client: "Hassan Abdul", work: "Furniture warehouse", type: "Warehouse" },
  { client: "Babtain", work: "Mina Abdulla project" },
];

const toSlug = (p: Project) => {
  const client = p.client.toLowerCase();
  const work = p.work.toLowerCase().replace(/, the avenues$/, "");
  return `${client} ${work}`.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};

export const projects = projectList.map((p) => ({ ...p, slug: toSlug(p) }));

// [logo file number, name]. The first twelve also appear on the home page.
export const clients: [number, string][] = [
  [2, "KNPC"], [3, "National Bank of Kuwait"], [4, "Hyundai"], [5, "Ministry of Education"],
  [7, "KGL Holding"], [9, "Kharafi National"], [10, "Kuwait National Assembly"], [13, "American University of Kuwait"],
  [20, "Gucci"], [22, "Dar Al Shifa"], [25, "Mabanee"], [27, "Alghanim"],
  [1, "Ali Abdulwahab"], [6, "stc"], [8, "Sultan Records"], [11, "Asnaf"],
  [12, "City Centre"], [14, "Azadea"], [15, "Alforda"], [16, "American Mattress"],
  [17, "Mohamed Abdulrahman Al-Bahar"], [18, "Al-Rashed"], [19, "Public Authority for Civil Information"], [21, "Al Salam International Hospital"],
  [23, "Wafra"], [24, "JTC"], [26, "Public Institution for Social Security"], [28, "Al Wazzan"],
  [29, "Combined Group Contracting"], [30, "Albabtain Group"], [31, "Armada"],
];

export const companyLinks: [string, string][] = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Industries", "/industries"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Insights", "/blog"],
  ["Contact", "/contact"],
  ["Clients", "/clients"],
  ["Certificates", "/certificates"],
];

// The address search engines are told about. Change it when the final domain is chosen.
export const siteUrl = "https://al-yousifi-website.web.app";

// Number used by the WhatsApp button (digits only, with country code). The old website folder has no WhatsApp number, so this is the mobile number from alyousifiracking.com. The company must confirm it.
export const whatsapp = { number: "96594071270", message: "Hello, I would like to ask about racking and shelving." };

export const company = {
  name: "Al-Yousifi General Trading & Contracting Co.",
  founded: 1984,
  tagline: "Storage, planned to the metre.",
  city: "Shuwaikh, Kuwait",
};
