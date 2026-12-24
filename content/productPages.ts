// Product page extras: where each product is used, and its questions.
// Written as general drafts from the product descriptions; the company should confirm them.

const ph = (f: string) => `/images/photos/${f}.webp`;
const pr = (f: string) => `/images/products/${f}.webp`;
const hm = (f: string) => `/images/home/${f}.webp`;

// [sector, industry page, how it is used, photo]
type Use = [string, string, string, string];
// [label, value, icon]: only facts from the company's product descriptions; figures stay in the quotation.
export type Icon = "load" | "size" | "layers" | "grid" | "check" | "arrow";
type Spec = [string, string, Icon];
type Extra = { specs: Spec[]; uses: Use[]; faqs: { q: string; a: string }[] };

const W = "warehousing-logistics";
const R = "retail-supermarkets";
const H = "healthcare";
const A = "archives-records";
const G = "government-education";

export const productPages: Record<string, Extra> = {
  "bolted-shelving": {
    specs: [
      ["Load capacity", "60 to 90 kg per shelf", "load"],
      ["Dimensions", "900 × 300 to 600 × 2000 mm", "size"],
      ["Material / finish", "Quality steel", "check"],
      ["Fixing", "Metric slot pattern with many bolting positions", "grid"],
    ],
    uses: [
      ["Archives", A, "An archive room stores files, books and boxes on bolted bays, with shelf heights set to the box size, so every box has a fixed place and the rigid frame carries the weight.", pr("p1")],
      ["Retail", R, "A shop's stock room keeps cartons and packed goods on bolted shelves within hand reach, and back-to-back bays use the middle of the room, so staff pick stock by hand.", pr("q1")],
      ["Healthcare", H, "A hospital store keeps supplies and records on steel shelves in fixed places, and the steel is simple to wipe clean.", pr("q2")],
    ],
    faqs: [
      { q: "Can bolted shelving be made into work tables?", a: "Yes. The same frames can form work tables, so one system can serve storage and workbench needs." },
      { q: "Can I add bays later?", a: "Yes. Bays and levels can be added as your stock grows." },
      { q: "How is it installed?", a: "It is simple to assemble. We can supply and install it, or supply it for your own team." },
    ],
  },
  "bolt-free-shelving": {
    specs: [
      ["Load capacity", "150 to 350 kg per shelf", "load"],
      ["Dimensions", "1000 × 400 × 1830 mm", "size"],
      ["Material / finish", "Steel", "check"],
      ["Assembly", "Fits together without bolts, and is easily expanded", "grid"],
    ],
    uses: [
      ["Archives", A, "An office archive keeps documents and boxed files on bolt-free shelving that goes up quickly, and extra bays are added as the files grow.", pr("p2")],
      ["Retail", R, "A back room keeps tools, binned items and light stock on shelves that staff rearrange by hand when the stock changes.", pr("p2")],
      ["Schools and offices", G, "A school or office store holds documents and supplies on light shelving, and takes it apart and moves it when the room is used for something else.", pr("p2")],
    ],
    faqs: [
      { q: "What does bolt-free mean?", a: "The parts lock together without bolts, so a bay can be built, changed or taken apart quickly." },
      { q: "What weight does it suit?", a: "Light and medium loads. For heavier goods we would suggest bolted shelving or racking." },
      { q: "Can it join existing racking?", a: "Yes. It can be added to existing racking. Send us what you have and we will check the fit." },
    ],
  },
  "long-span-picking": {
    specs: [
      ["Load capacity", "300 to 400 kg per level", "load"],
      ["Dimensions", "Beams 1.2 to 2.4 m long", "size"],
      ["Material / finish", "Steel", "check"],
      ["Shelves", "Wide, for bulky loads picked by hand", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A distribution store picks bulky cartons and parts by hand from wide shelves, so these goods need no pallet racking and no forklift.", pr("p3")],
      ["Retail", R, "A retailer keeps larger stock lines on wide levels near the packing area, so orders are picked and sent out from one place.", pr("p3")],
      ["Ministry stores", G, "A central supply store keeps bulky items on wide open shelves that staff reach without equipment.", pr("p3")],
    ],
    faqs: [
      { q: "Where does it fit between shelving and pallet racking?", a: "It carries bulkier and heavier goods than ordinary shelving, and it is picked by hand rather than by forklift." },
      { q: "Can it grow later?", a: "Yes. It can start as a single unit and grow into a multi-level picking system." },
      { q: "How do I choose the span?", a: "Send us the size of your cartons or parts and the room, and we will recommend the bay width." },
    ],
  },
  "mobile-shelving": {
    specs: [
      ["Load capacity", "75 to 400 kg per shelf", "load"],
      ["Dimensions", "Shelves 300 to 500 mm deep", "size"],
      ["Material / finish", "Steel", "check"],
      ["Base", "Moving bases, so fixed aisles are no longer needed", "grid"],
    ],
    uses: [
      ["Archives", A, "An archive keeps files, books and boxes in closely packed bays on moving bases, and opens one aisle only where someone is working, so the same room holds more.", pr("p6")],
      ["Healthcare", H, "A hospital records room stores patient files on mobile shelving and opens one aisle at a time, which frees floor space for the working area.", hm("project-5")],
      ["Offices and stores", G, "An office or industrial store keeps supplies on moving bases, so floor space is used for storage instead of fixed aisles.", pr("p6")],
    ],
    faqs: [
      { q: "How much space does mobile shelving save?", a: "Fixed aisles are no longer needed, so the same room holds more. The saving depends on your room and layout." },
      { q: "What is mobile shelving used for?", a: "Files, books and archive boxes, and also office supplies and industrial items. Moving bases remove the fixed aisles, so the same room holds more." },
      { q: "Does the floor need preparing?", a: "It does need a level, suitable floor. Send us the plan and we will advise." },
    ],
  },
  "heavy-duty": {
    specs: [
      ["Load capacity", "Up to 4,500 kg per beam pair", "load"],
      ["Dimensions", "Beams 2.5 to 6.5 m long", "size"],
      ["Material / finish", "Steel", "check"],
      ["Selectivity", "100% of the items stored", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse stores palletised goods of every kind with direct access to each pallet, and the racks use the full height of the building.", pr("p4")],
      ["Retail", R, "A retailer's central store holds bulk stock on pallets in order, ready for forklifts to bring to the shop floor.", ph("stocked-aisle")],
      ["Ministry stores", G, "A ministry or school central store keeps pallets of supplies in numbered bays, so any pallet is reached by forklift without moving the others.", ph("warehouse-aisle")],
    ],
    faqs: [
      { q: "What load can it carry?", a: "The load per level is worked out for your pallets and layout, and stated in your quotation." },
      { q: "Can it store non-palletised goods?", a: "Yes. It organises both palletised and non-palletised goods." },
      { q: "Can the layout be changed later?", a: "Beam levels can be moved, and bays can be added as your stock changes." },
    ],
  },
  "medium-duty": {
    specs: [
      ["Load capacity", "300 to 800 kg per level", "load"],
      ["Dimensions", "Beams 1.8 to 2.7 m long", "size"],
      ["Material / finish", "Steel", "check"],
      ["Selectivity", "100% of the items stored", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse stores mixed stock that is heavier than shelving carries on beam levels set to the goods, with direct access to each item.", pr("medium-duty")],
      ["Retail", R, "A stock room keeps heavy cartons on medium-duty racking, with levels set to the size of the goods.", pr("medium-duty")],
      ["Maintenance stores", G, "A maintenance store puts tools and spare parts that are too heavy for shelving on beams set to the load, without needing full pallet racking.", pr("medium-duty")],
    ],
    faqs: [
      { q: "When is medium-duty better than heavy-duty?", a: "When your loads are heavier than shelving carries, but you do not need to store full pallets by forklift." },
      { q: "What can it store?", a: "Both palletised and non-palletised goods, in a range of sizes and load capacities." },
      { q: "Can levels be adjusted?", a: "Yes. Levels are set to suit what you store and can be changed." },
    ],
  },
  "drive-in": {
    specs: [
      ["Load capacity", "1,000 kg per pallet position", "load"],
      ["Dimensions", "Lanes 5 to 10 pallets deep", "size"],
      ["Material / finish", "Steel", "check"],
      ["Handling", "Forklifts drive into the bay, pallets rest on rails", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse with many pallets of the same product stores them in deep lanes that forklifts drive into, so no floor is lost to aisles between racks.", pr("p7")],
      ["Cold stores", W, "A cold store holds pallets of one product in deep lanes, so less floor needs cooling than with aisles between racks.", pr("p7")],
      ["Retail", R, "A retailer holds seasonal or bulk stock of one product in blocks near where it ships, in last in first out or first in first out lanes.", pr("p7")],
    ],
    faqs: [
      { q: "Is it last in, first out?", a: "It can be arranged as last in, first out, or as first in, first out, depending on the design." },
      { q: "What is it best for?", a: "Many pallets of the same product, and loads that are unstable and are better stored in blocks." },
      { q: "Is it suited to cold stores?", a: "Yes. It gives dense storage without aisles to cool, so it suits temperature-controlled stores." },
    ],
  },
  "twin-bay": {
    specs: [
      ["Load capacity", "Up to 4,500 kg per beam pair", "load"],
      ["Dimensions", "Beams 2.5 to 6.5 m long", "size"],
      ["Material / finish", "Steel", "check"],
      ["Layout", "Two bays side by side, sharing the structure", "grid"],
    ],
    uses: [
      ["Retail", R, "A retail stock room keeps cartons and packed goods in organised double bays, with levels set to the size of the cartons.", pr("p8")],
      ["Warehousing", W, "A warehouse stores and picks packed goods along long rows of double bays that share one frame between them.", pr("p8")],
      ["Ministry stores", G, "A central supply store arranges packed supplies in rows of double bays, with levels set to the cartons they hold.", pr("p8")],
    ],
    faqs: [
      { q: "What is twin bay racking?", a: "Two bays side by side that share the structure between them." },
      { q: "What does it suit?", a: "Cartons and packed goods that need organised storage. Levels are set to suit what you store." },
      { q: "Can levels be set to my goods?", a: "Yes. Levels are set to suit what you store." },
    ],
  },
  cantilever: {
    specs: [
      ["Load capacity", "1,500 to 9,000 kg per upright", "load"],
      ["Dimensions", "Arms 300 to 1,500 mm long", "size"],
      ["Material / finish", "Steel", "check"],
      ["Design", "Open arms with no front posts, loaded by forklift", "grid"],
    ],
    uses: [
      ["Materials yards", W, "A materials yard keeps pipe, steel bars, tubing and timber on open arms, and forklifts load and take them off without front posts in the way.", pr("p5")],
      ["Furniture stores", R, "A furniture store keeps long and awkward pieces on open arms, so each one is taken without moving the others.", pr("cantilever-2")],
      ["Works stores", G, "A works or maintenance store keeps pipe and steel sections off the floor on open arms, and takes one piece or a full load at a time.", pr("p5")],
    ],
    faqs: [
      { q: "What is cantilever racking for?", a: "Long items such as pipes, bars, tubing, timber and furniture, with no front posts to block loading." },
      { q: "Can I take one piece without moving the rest?", a: "Yes. You can take one piece or a full load." },
      { q: "Can arms be added later?", a: "Yes. Arms, uprights and braces can be added later." },
    ],
  },
  mezzanine: {
    specs: [
      ["Load capacity", "480 to 600 kg/m²", "load"],
      ["Dimensions", "Built around your building", "size"],
      ["Material / finish", "Raised steel floor", "check"],
      ["Adds", "A working or storage level inside a building", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse adds a raised floor for storage or packing above the work area, using building height it already has.", pr("mezzanine")],
      ["Retail", R, "A shop moves stock up to a mezzanine, and the shop floor or counter space below stays in use.", pr("mezzanine")],
      ["Ministries and schools", G, "A tall room in a ministry or school gains a second floor for records, stores or offices, without a new building.", pr("mezzanine")],
    ],
    faqs: [
      { q: "What do I need to send for a quotation?", a: "The clear height, column positions, floor area and the loads you plan to carry." },
      { q: "Does the space below stay in use?", a: "Yes. The room below can still be used for work or storage." },
      { q: "Is it built to suit my building?", a: "Yes. It is designed around your room, so please send us the plan." },
    ],
  },
  "multi-tier": {
    specs: [
      ["Load capacity", "350 to 500 kg/m² on walkways", "load"],
      ["Dimensions", "Walkways 600 to 1800 mm wide", "size"],
      ["Material / finish", "Steel", "check"],
      ["Picking", "By hand on each level", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse picks small items by hand on each level from walkways, so one floor area holds much more stock.", ph("shelving-hall")],
      ["Retail", R, "A retailer keeps many small stock lines in order across two or three levels.", ph("shelving-hall")],
      ["Spare-parts stores", W, "A spare-parts store keeps small items on two or three levels and picks them by hand from walkways.", ph("shelving-hall")],
    ],
    faqs: [
      { q: "How is it different from a mezzanine?", a: "It is racking with walkways at each level, built for picking many small items by hand." },
      { q: "How many levels can it have?", a: "Two or three levels, depending on your room height." },
      { q: "Is it picked by hand or by forklift?", a: "By hand. Walkways at each level let people pick goods on every level." },
    ],
  },
  "pallet-converters": {
    specs: [
      ["Load capacity", "500 kg per unit", "load"],
      ["Dimensions", "Fits 1200 × 1000 mm pallets", "size"],
      ["Material / finish", "Steel", "check"],
      ["Purpose", "Turns the pallet into a stackable unit", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse turns loaded pallets into stackable units, which saves floor and racking space.", pr("pallet-converter")],
      ["Retail", R, "A store holds boxed goods that cannot take weight in the converter frame, so pallets are stacked above them without crushing the boxes.", pr("pallet-converter")],
    ],
    faqs: [
      { q: "What is a pallet converter?", a: "A frame that turns a loaded pallet into a unit that can be stacked." },
      { q: "Does it protect goods?", a: "Yes. It protects goods that cannot bear weight." },
      { q: "Can it be removed?", a: "Yes. It is removed when not needed." },
    ],
  },
  "plastic-pallets": {
    specs: [
      ["Load capacity", "1,000 to 1,500 kg when moved", "load"],
      ["Dimensions", "1200 × 1000 × 150 mm", "size"],
      ["Material / finish", "Plastic", "check"],
      ["Use", "Storing and moving goods", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse stores and moves goods on plastic pallets that have no splinters or nails to snag cartons.", pr("plastic-pallet")],
      ["Retail", R, "A store that receives deliveries uses plastic pallets that are easy to clean between deliveries.", pr("plastic-pallet")],
      ["Healthcare", H, "A hospital store moves supplies on plastic pallets that are easy to clean.", pr("plastic-pallet")],
    ],
    faqs: [
      { q: "Why choose plastic pallets?", a: "They are easy to clean and have no splinters or nails." },
      { q: "Do they fit my racking?", a: "Send us your pallet and racking sizes and we will check the fit." },
      { q: "What load can they carry?", a: "This depends on the pallet type, and we will state it in your quotation." },
    ],
  },
  "plastic-bins": {
    specs: [
      ["Load capacity", "10 to 30 kg per bin", "load"],
      ["Dimensions", "Bin 15 to Bin 100", "size"],
      ["Material / finish", "Plastic", "check"],
      ["Colours", "Red, blue, yellow, grey and green", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse keeps small parts sorted in bins on shelves, and the open front lets pickers see and take them quickly.", pr("plastic-bin")],
      ["Retail", R, "A stock room keeps small stock lines in labelled bins on shelving, and stacks them when not in use.", pr("plastic-bin")],
      ["Healthcare", H, "A hospital store keeps supplies apart in bins that are simple to wipe clean.", pr("plastic-bin")],
    ],
    faqs: [
      { q: "Do the bins fit my shelving?", a: "Tell us the shelving you have or want, and we will match bin sizes." },
      { q: "Can they be stacked?", a: "Yes. They are stackable, with an open front for picking." },
      { q: "Can I order them without shelving?", a: "Yes. Tell us the sizes and quantities you need." },
    ],
  },
  "galvanized-grating": {
    specs: [
      ["Load capacity", "Steel bearing bars carry the load", "load"],
      ["Dimensions", "Bars about 30 mm apart", "size"],
      ["Material / finish", "Zinc-coated steel", "check"],
      ["Fits", "Mezzanine floors, platforms and walkways", "grid"],
    ],
    uses: [
      ["Warehousing", W, "A warehouse builds mezzanine decks and walkways from open grating, so light and air pass to the floor below, and the zinc coating guards the steel against rust.", pr("grating")],
      ["Plants and stores", G, "A plant or stores platform uses galvanized grating for walkways, which lets light and air through and is coated against rust.", pr("grating")],
      ["Retail", R, "A shop mezzanine over a stock room adds a storage level, with a grating floor that lets light through to the space below.", pr("grating")],
    ],
    faqs: [
      { q: "What is it used for?", a: "Decks and walkways, such as mezzanine floors and platforms." },
      { q: "Why is it galvanized?", a: "The zinc coating protects the steel against rust." },
      { q: "Does it let light and air through?", a: "Yes. The open grating lets light and air through, which suits walkways and mezzanine decks." },
    ],
  },
};
