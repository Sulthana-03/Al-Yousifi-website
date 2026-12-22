// The five services, one page each (/services/[slug]).
// Based on the old website's Services page. Wording is a draft for the company to confirm.

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  title: string; // the page's H1
  heading: string;
  intro: string;
  icon: string; // one line-icon path, drawn in a gold hexagon
  photo: string;
  alt: string;
  steps: string[];
  deliverables: [string, string][];
  products: string[]; // product slugs
  faqs: Faq[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "consultation",
    name: "Consultation",
    short: "We look at what you store and the budget you have.",
    title: "Racking and storage consultation in Kuwait",
    heading: "Start with advice that fits your budget",
    intro: "Our consulting staff work with you from the first day. We look at what you store, how you handle it and what you want to spend, then suggest the system that suits you.",
    icon: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    photo: "/images/photos/site-walk.webp",
    alt: "Two people walking through a warehouse",
    steps: ["Tell us what you store", "Show us the space", "Compare the options", "Choose a direction"],
    deliverables: [["A clear starting point", "Which family of systems suits your goods."], ["Options to compare", "Ideas and alternatives, from the economical upwards."], ["Room to grow", "A choice that can be extended later."]],
    products: ["heavy-duty", "bolted-shelving"],
    faqs: [
      { q: "What should I have ready?", a: "What you store, its size and weight, the floor area and clear height, and how you move goods." },
      { q: "Do I need a drawing of my building?", a: "It helps, but it is not required to start. Measurements can be taken on site." },
    ],
    cta: "Arrange a consultation",
  },
  {
    slug: "warehouse-design",
    name: "Design",
    short: "We measure your space and draw the system on computer.",
    title: "Warehouse design and layout planning in Kuwait",
    heading: "Plan storage around your operations",
    intro: "Our crew can take measurements on site, so obstructions are solved before installation begins. Engineers use computer-aided design to lay out a system that fits your building and your budget.",
    icon: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
    photo: "/images/photos/drawing-table.webp",
    alt: "Two people going over a floor plan",
    steps: ["Measure the site", "Prepare the layout", "Review it with you", "Agree the scope"],
    deliverables: [["Space planning", "A proposed arrangement for your floor and height."], ["System selection", "Suitable products for what you store."], ["Obstructions checked", "Columns, doors and lights allowed for before installation."]],
    products: ["heavy-duty", "mezzanine"],
    faqs: [
      { q: "What information is required?", a: "Floor area, clear height, the position of columns and doors, what you store and the handling equipment you use." },
      { q: "Can an existing layout be changed?", a: "Yes. We can move, correct or extend an existing system." },
    ],
    cta: "Request a design consultation",
  },
  {
    slug: "supply",
    name: "Supply",
    short: "A range of products is available from stock in Kuwait.",
    title: "Racking and shelving supply in Kuwait",
    heading: "A complete range, available in Kuwait",
    intro: "Our Kuwait division offers a complete range of storage products at competitive prices from its own stock, from shelving and pallet racking to pallets and bins.",
    icon: "M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    photo: "/images/photos/stocked-aisle.webp",
    alt: "Loaded pallet racking along an aisle",
    steps: ["Agree the list", "Confirm the quotation", "Prepare the materials", "Deliver to your site"],
    deliverables: [["Racking and shelving", "The structure your layout calls for."], ["Accessories", "Pallets, bins, grating and converters."], ["Later additions", "Extra parts as your needs grow."]],
    products: ["bolt-free-shelving", "plastic-pallets"],
    faqs: [
      { q: "Can I buy products without design work?", a: "Yes. Send us the list or a description and we will quote for supply." },
      { q: "Do you keep stock in Kuwait?", a: "A range of products is available from stock. Ask us about the items and quantities you need." },
    ],
    cta: "Ask about supply",
  },
  {
    slug: "installation",
    name: "Installation",
    short: "Our crew puts the system up.",
    title: "Racking installation in Kuwait",
    heading: "Fitted to your building",
    intro: "Our crew takes measurements on site and solves obstructions before work starts, then erects the system to the agreed layout.",
    icon: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
    photo: "/images/photos/shelving-hall.webp",
    alt: "A hall fitted with shelving",
    steps: ["Check the site", "Plan the work", "Erect the system", "Walk through it with you"],
    deliverables: [["Site measurements", "The system is checked against your building."], ["Erection to layout", "Built as agreed in the design."], ["Handover", "A walk through the finished system."]],
    products: ["heavy-duty", "cantilever"],
    faqs: [
      { q: "Can you install while we are working?", a: "Tell us your working hours and areas in use, and we will discuss how to plan the work around them." },
      { q: "What must be ready on site?", a: "A clear floor in the area to be fitted and access for materials." },
    ],
    cta: "Plan an installation",
  },
  {
    slug: "after-sales",
    name: "After installation",
    short: "We move, correct and extend existing systems.",
    title: "Racking relocation, repair and expansion in Kuwait",
    heading: "Your system can change with your business",
    intro: "When your stock or your building changes, we can shift a system to a new place, rectify one that needs correction, or add to it.",
    icon: "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5L15 12l-3-3z",
    photo: "/images/photos/racking-run.webp",
    alt: "A long run of storage racking",
    steps: ["Tell us what changed", "We look at the system", "Agree the work", "Carry it out"],
    deliverables: [["Shifting", "Moving an existing system to a new place."], ["Rectification", "Putting right a system that needs correction."], ["Add-ons", "Extending a system as your needs grow."]],
    products: ["heavy-duty", "long-span-picking"],
    faqs: [
      { q: "Can you move racking we already have?", a: "Yes. Tell us where it is now and where it should go." },
      { q: "What if an upright or beam is damaged?", a: "Stop loading that section and contact us so it can be looked at." },
    ],
    cta: "Ask about your existing system",
  },
];
