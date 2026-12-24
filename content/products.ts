// Descriptions are reworded from alyousifiracking.com. Those marked `draft` were
// written as general descriptions and must be confirmed by the company.

export type Product = {
  slug: string;
  name: string;
  photos: string[];
  detail: { summary: string; points: string[]; draft?: boolean };
};

export type Group = {
  slug: string;
  figure: "racking" | "shelving" | "cantilever" | "bins";
  name: string;
  text: string;
  photo?: string;
  alt?: string;
  products: Product[];
};

const photo = (name: string) => `/images/products/${name}.webp`;

export const groups: Group[] = [
  {
    slug: "shelving-systems",
    figure: "shelving",
    name: "Shelving systems",
    text: "For archives, stores and hand-picked goods.",
    photo: photo("p1"),
    alt: "Rows of grey bolted shelving with dividers",
    products: [
      {
        slug: "bolted-shelving",
        name: "Bolted shelving",
        photos: ["p1", "q1", "q2"].map(photo),
        detail: {
          summary:
            "Steel shelving for storing light and fairly heavy loads by hand. A metric slot pattern gives many bolting positions and a rigid structure.",
          points: ["Four flange sizes", "Back-to-back and two-tier layouts", "Can form work tables", "Easy to assemble"],
        },
      },
      {
        slug: "bolt-free-shelving",
        name: "Bolt-free shelving",
        photos: ["p2", "bolt-free-2", "bolt-free-3"].map(photo),
        detail: {
          summary:
            "Shelving for goods, tools, documents and binned items, suited to archives and light or medium-weight storage.",
          points: ["Quick to set up without bolts", "Easy to take apart", "Can be added to existing racking"],
        },
      },
      {
        slug: "long-span-picking",
        name: "Long-span picking racking",
        photos: [photo("p3")],
        detail: {
          summary: "Wide shelves for bulky loads, filling the gap between ordinary shelving and pallet racking.",
          points: ["Starts as a single unit", "Can grow into a multi-level picking system"],
        },
      },
      {
        slug: "mobile-shelving",
        name: "Mobile shelving",
        photos: [photo("p6")],
        detail: {
          summary: "High-density shelving on moving bases, so fixed aisles are no longer needed.",
          points: ["Up to 200% more storage in the same space", "Or the same storage in less floor space", "For files, books and archive boxes", "For office supplies and industrial items"],
        },
      },
    ],
  },
  {
    slug: "pallet-racking",
    figure: "racking",
    name: "Pallet racking",
    text: "For palletised goods and dense warehouse storage.",
    photo: photo("p4"),
    alt: "Blue and orange pallet racking loaded with cartons",
    products: [
      {
        slug: "heavy-duty",
        name: "Heavy-duty pallet racking",
        photos: ["p4", "heavy-duty-2"].map(photo),
        detail: {
          summary:
            "Racking that organises warehouse space for palletised and non-palletised goods, in a range of sizes and load capacities.",
          points: ["Direct access to every pallet", "Better use of height", "Safe, orderly storage", "Less time storing and retrieving"],
        },
      },
      {
        slug: "medium-duty",
        name: "Medium-duty racking",
        photos: [photo("medium-duty")],
        detail: {
          draft: true,
          summary: "Racking for loads that are heavier than shelving carries but do not need heavy-duty pallet racking.",
          points: ["Direct access to every item stored","Full use of vertical space","Less damage to stored goods","Levels set to suit what you store"],
        },
      },
      {
        slug: "drive-in",
        name: "Drive-in racking",
        photos: ["p7", "drive-in-2", "drive-in-3", "drive-in-4"].map(photo),
        detail: {
          summary:
            "Forklifts drive into the bay, giving continuous high-density storage without dividing aisles. Suited to temperature-controlled stores.",
          points: ["Block storage of unstable loads", "Many pallets of the same product", "Last in, first out or first in, first out"],
        },
      },
      {
        slug: "twin-bay",
        name: "Twin bay racking",
        photos: [photo("p8")],
        detail: {
          draft: true,
          summary: "Racking arranged as two bays side by side, sharing the structure between them.",
          points: ["Organised storage for cartons and packed goods","Levels set to suit what you store"],
        },
      },
    ],
  },
  {
    slug: "specialised-structures",
    figure: "cantilever",
    name: "Specialised structures",
    text: "For long loads and for using the height of a room.",
    photo: photo("p5"),
    alt: "Yellow and black cantilever racking",
    products: [
      {
        slug: "cantilever",
        name: "Cantilever racking",
        photos: ["p5", "cantilever-2"].map(photo),
        detail: {
          summary: "Open arms for furniture, steel bars, pipe, tubing and timber, loaded by forklift.",
          points: ["Take one piece or a full load", "Arms, uprights and braces can be added later"],
        },
      },
      {
        slug: "mezzanine",
        name: "Mezzanine floors",
        photos: [photo("mezzanine")],
        detail: {
          draft: true,
          summary: "A raised steel floor that adds a working or storage level inside an existing building.",
          points: ["Uses the height of the room","Space below stays in use"],
        },
      },
      {
        slug: "multi-tier",
        name: "Two-tier and three-tier racking",
        photos: ["/images/photos/shelving-hall.webp"],
        detail: {
          draft: true,
          summary: "Racking with walkways at two or three heights, so goods can be picked by hand on each level.",
          points: ["More storage on the same floor area","Suits many small items"],
        },
      },
    ],
  },
  {
    slug: "accessories",
    figure: "bins",
    name: "Accessories and handling",
    text: "For pallets, bins and decking in warehouses and stores.",
    photo: photo("p3"),
    alt: "Bins on wide shelving",
    products: [
      {
        slug: "pallet-converters",
        name: "Pallet converters",
        photos: [photo("pallet-converter")],
        detail: {
          draft: true,
          summary: "Frames that turn a loaded pallet into a unit that can be stacked.",
          points: ["Protects goods that cannot bear weight","Removed when not needed"],
        },
      },
      {
        slug: "plastic-pallets",
        name: "Plastic pallets",
        photos: [photo("plastic-pallet")],
        detail: {
          draft: true,
          summary: "Plastic pallets for storing and moving goods.",
          points: ["Easy to clean","No splinters or nails"],
        },
      },
      {
        slug: "plastic-bins",
        name: "Plastic bins",
        photos: [photo("plastic-bin")],
        detail: {
          draft: true,
          summary: "Bins for keeping small parts sorted on shelves or benches.",
          points: ["Open front for picking","Stackable"],
        },
      },
      {
        slug: "galvanized-grating",
        name: "Galvanized grating",
        photos: [photo("grating")],
        detail: {
          draft: true,
          summary: "Zinc-coated steel grating for decks and walkways.",
          points: ["Lets light and air through","Coated against rust"],
        },
      },
    ],
  },
];

export const allProducts = groups.flatMap((group) => group.products.map((product) => ({ ...product, group })));
