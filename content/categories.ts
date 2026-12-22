// What each product family's own page says. Drafts for the company to confirm.

export const categories: Record<string, { title: string; heading: string; intro: string; applications: [string, string, string, string][]; faqs: { q: string; a: string }[] }> = {
  "shelving-systems": {
    title: "Shelving systems in Kuwait",
    heading: "Everything within reach of your hands",
    intro: "Shelving is for goods that people load and pick by hand: files, boxes, spare parts and stock. Choose bolted, bolt-free, long-span or mobile shelving to suit the weight and the room.",
    applications: [["Archives", "Files and boxes", "archives-records", "Files, books and archive boxes sit on bolted or mobile shelving, in rows that can be labelled and found by hand. Mobile bases close the aisles you are not using, so a small room holds more."], ["Retail", "Stock rooms", "retail-supermarkets", "Back-of-store and basement stock rooms keep cartons within reach. Shelving is set to the size of the boxes, so staff can restock the shop floor without hunting for items."], ["Healthcare", "Records and supplies", "healthcare", "Hospital stores and record rooms need order. Shelving keeps supplies and patient files in fixed places, with surfaces that are simple to wipe and keep clean."]],
    faqs: [
      { q: "Bolted or bolt-free shelving?", a: "Bolted shelving gives a rigid frame with many fixing positions. Bolt-free shelving is quicker to set up and take apart." },
      { q: "When is mobile shelving worth it?", a: "When floor space is short and not every aisle needs to be open at once." },
      { q: "Can shelving be added later?", a: "Yes. Bays and levels can be added as you need them." },
    ],
  },
  "pallet-racking": {
    title: "Warehouse pallet racking systems in Kuwait",
    heading: "Dense storage built for forklifts",
    intro: "Pallet racking stacks palletised goods up the height of your warehouse. The right type depends on how many product lines you hold and how quickly you need each pallet.",
    applications: [["Warehousing", "Distribution and storage", "warehousing-logistics", "Pallets are stored in tall bays, with aisles planned around your forklifts. Every layer is reached directly, or deeper lanes hold many pallets of one product."], ["Retail", "Bulk stock", "retail-supermarkets", "Supermarkets and retailers hold bulk stock on pallets close to the shop. Racking lifts it off the floor and makes each pallet easy to pick and replace."], ["Public bodies", "Central stores", "government-education", "Ministries, universities and public bodies run central stores for supplies and equipment. Racking organises the hall so items can be counted, found and issued."]],
    faqs: [
      { q: "Which racking system suits my stock?", a: "Many different products usually call for direct access to every pallet. Many pallets of one product can suit drive-in racking." },
      { q: "Can the layout be customised?", a: "Yes. Heights, depths and aisles are planned around your building and equipment." },
      { q: "What load can it carry?", a: "Load capacity is worked out for your pallets and layout and confirmed in your quotation." },
    ],
  },
  "specialised-structures": {
    title: "Cantilever racking and mezzanine floors in Kuwait",
    heading: "For long loads and unused height",
    intro: "Cantilever arms carry pipe, timber and profiles. Mezzanine floors and multi-tier racking add levels inside the building you already have.",
    applications: [["Materials yards", "Pipe, bar and timber", "warehousing-logistics", "Cantilever racking carries pipe, bar and timber on open arms. With no front uprights in the way, long loads are slid in and out by forklift."], ["Warehousing", "An extra floor", "warehousing-logistics", "A mezzanine adds a raised floor over the existing one. The height of the room is used for storage or work space, with no need to move to a bigger building."], ["Stores", "Many small items", "retail-supermarkets", "A raised floor with shelving keeps many small items together in one place. Stock is split by level, so the ground floor stays open for bigger goods."]],
    faqs: [
      { q: "What is cantilever racking for?", a: "Long items such as pipes, timber and profiles, with no front uprights in the way." },
      { q: "What is a mezzanine floor used for?", a: "It adds a raised floor so the height of the room can be used for storage or work space." },
      { q: "What should I check before asking for a mezzanine?", a: "Send the clear height, column positions and what the upper floor will carry. We will confirm what is possible." },
    ],
  },
  accessories: {
    title: "Pallets, bins and storage accessories in Kuwait",
    heading: "What makes a system work every day",
    intro: "Pallet converters, plastic pallets, bins and galvanized grating help you keep goods protected, sorted and easy to move.",
    applications: [["Warehousing", "Pallets and converters", "warehousing-logistics", "Pallets, converters and bins support the racking. They keep loads stable, let goods stack safely, and make daily handling quicker."], ["Retail", "Sorted stock", "retail-supermarkets", "Bins and dividers sort small stock by type and size. Shelves stay tidy, and counting and picking take less time."], ["Healthcare", "Easy-clean storage", "healthcare", "Bins and steel accessories keep supplies separated and off the floor. Smooth surfaces are wiped down quickly between uses."]],
    faqs: [
      { q: "Can I order accessories on their own?", a: "Yes. Tell us the items, sizes and quantities you need." },
      { q: "Do bins fit your shelving?", a: "Tell us the shelving you have or want, and we will match bin sizes to it." },
      { q: "What is a pallet converter?", a: "A frame that turns a loaded pallet into a unit that can be stacked." },
    ],
  },
};
