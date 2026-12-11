/*
  GLOW 3D — product data
  ----------------------------------------------------------------
  Everything on the website comes from this file.

  Sources (Google Drive):
  - Lamp photos:   AGAP_3D > 02_INTERNAL > Product_catalog > images > AGLMP001…017
  - Lamp names:    Glow 3D Pamphlet.pdf
  - Other items:   AGAP_3D > 01_PUBLIC_CATALOGUE > 000__All_Products (posters)
  - Prices/sizes:  read off those posters

  To edit:
  - price: a number in rupees, or null to show "Price on request".
    Use priceNote for size options (e.g. "Medium ₹550 · Large ₹900").
  - images: first one is shown on the card; the rest appear in the product popup.
  - confirmName: true means the lamp had no name in your pamphlet.
    The name shown is a placeholder: change it, then set confirmName to false.
*/
window.GLOW_DATA = {
  showPrices: true,

  brand: {
    name: "GLOW 3D",
    tagline: "Light, given form.",
    intro: "Lamps built from simple architectural forms and lit from within. 3D printed, finished by hand in Indore and delivered across India."
  },

  categories: [
    { id: "lamps", label: "Lamps" },
    { id: "kids",  label: "Kids & Toys" },
    { id: "desk",  label: "Desk & Office" },
    { id: "gifts", label: "Personalised Gifts" },
    { id: "home",  label: "Home" }
  ],

  lampTypes: ["Pendant", "Table lamp", "Floor lamp"],

  products: [
    /* ---------------- LAMPS ---------------- */
    { code: "AGLMP010", category: "lamps", type: "Floor lamp", name: "Fire Place",
      description: "Twisting ribbed column on a dark base.",
      price: null, images: ["images/lamps/aglmp010.jpg"] },

    { code: "AGLMP014", category: "lamps", type: "Table lamp", name: "Vortex",
      description: "Frosted twisting vase on a black base.",
      size: "11 × 7 in (H × D)", price: 1699,
      images: ["images/lamps/aglmp014.jpg", "images/lamps/vortex-poster.jpg"] },

    { code: "AGLMP002", category: "lamps", type: "Table lamp", name: "Lotus",
      description: "Layered petals on a slim black stand. Rechargeable, with a button control. Washable (keep the LED part dry).",
      size: "9 × 12 in", price: 1199,
      images: ["images/lamps/aglmp002.jpg", "images/lamps/lotus-poster.jpg"] },

    { code: "AGLMP003", category: "lamps", type: "Table lamp", name: "Weave",
      description: "Textured cylinder on a black base.",
      size: "9 × 6 in (H × D)", price: 1399,
      images: ["images/lamps/aglmp003.jpg", "images/lamps/weave-poster.jpg"] },

    { code: "AGLMP007", category: "lamps", type: "Pendant", name: "Drift",
      description: "Square shade with ribs that twist under a dark top.",
      price: 1499,
      images: ["images/lamps/aglmp007.jpg", "images/lamps/drift-poster.jpg"] },

    { code: "AGLMP017", category: "lamps", type: "Pendant", name: "Shades",
      description: "Three tiered drums held by one dark band.",
      price: null, images: ["images/lamps/aglmp017.jpg"] },

    { code: "AGLMP001", category: "lamps", type: "Pendant", name: "Spiral",
      description: "A bulb form wrapped in spiralling ribs.",
      price: null, images: ["images/lamps/aglmp001-a.jpg", "images/lamps/aglmp001-b.jpg"] },

    { code: "AGLMP008", category: "lamps", type: "Pendant", name: "Wave",
      description: "Tall, softly waved column.",
      size: "10 in high", price: null, images: ["images/lamps/aglmp008.jpg"] },

    { code: "AGLMP015", category: "lamps", type: "Pendant", name: "Petal", confirmName: true,
      description: "Overlapping printed petals around a hanging bulb.",
      price: null, images: ["images/lamps/aglmp015.jpg"] },

    { code: "AGLMP016", category: "lamps", type: "Pendant", name: "Cocoon", confirmName: true,
      description: "Rounded shade with flowing ribbed texture.",
      price: null, images: ["images/lamps/aglmp016.jpg"] },

    { code: "AGLMP009", category: "lamps", type: "Pendant", name: "Bell", confirmName: true,
      description: "Bell-shaped shade with fine vertical ribs.",
      price: null, images: ["images/lamps/aglmp009.jpg"] },

    { code: "AGLMP011", category: "lamps", type: "Pendant", name: "Cone", confirmName: true,
      description: "Textured cone shade with a red top.",
      price: null, images: ["images/lamps/aglmp011.jpg"] },

    { code: "AGLMP006", category: "lamps", type: "Pendant", name: "Honeycomb", confirmName: true,
      description: "Stacked rings with an open, woven texture under a dark top.",
      price: null, images: ["images/lamps/aglmp006.jpg"] },

    { code: "AGLMP012", category: "lamps", type: "Table lamp", name: "Swirl", confirmName: true,
      description: "Wavy white shade on a slim red stand.",
      price: null, images: ["images/lamps/aglmp012.jpg"] },

    { code: "AGLMP013", category: "lamps", type: "Table lamp", name: "Helix", confirmName: true,
      description: "Translucent twisting ribbons lit from the base.",
      price: null, images: ["images/lamps/aglmp013.jpg"] },

    { code: "AGLMP005", category: "lamps", type: "Table lamp", name: "Frame", confirmName: true,
      description: "Fluted cylinder held in an angled black frame.",
      price: null, images: ["images/lamps/aglmp005.jpg"] },

    { code: "AGLMP004", category: "lamps", type: "Table lamp", name: "Pixel", confirmName: true,
      description: "Square lantern with pixel-pattern panels in a black frame.",
      price: null, images: ["images/lamps/aglmp004.jpg"] },

    /* ---------------- KIDS & TOYS ---------------- */
    { category: "kids", type: "Toy", name: "Flexible Robot",
      description: "Poseable robot with movable joints, flexible fingers and stable feet. Builds balance and focus.",
      price: 1199, images: ["images/kids/flexible-robot.jpg"] },
    { category: "kids", type: "Toy", name: "Flexi Robot",
      description: "Small, fully poseable robot. Bend, pose, play.",
      price: 450, images: ["images/kids/flexi-robot.jpg"] },
    { category: "kids", type: "Fidget", name: "Cube Fidget",
      description: "Flip-and-fold fidget cube.",
      colors: "Gold, Blue, Pink, Orange, Green, Black", price: 150, images: ["images/kids/cube-fidget.jpg"] },
    { category: "kids", type: "Fidget", name: "Bunny Clicker",
      description: "Tiny bunny clicker with a satisfying click.",
      price: 120, priceNote: "₹120 · with keychain ₹125", images: ["images/kids/bunny-clicker.jpg"] },
    { category: "kids", type: "Study table", name: "Pegboard",
      description: "Flower-and-cactus pegboard for a kid's study table, with accessories.",
      price: 1999, images: ["images/kids/pegboard.jpg"] },
    { category: "kids", type: "Personalised", name: "Personalised Piggy Bank",
      description: "Piggy bank with the child's name. Twist to open and reuse.",
      price: 499, images: ["images/kids/piggy-bank.jpg"] },
    { category: "kids", type: "Personalised", name: "Name Pencil Topper",
      description: "Pencil topper with any name. For school, office and gifting.",
      price: 55, images: ["images/kids/pencil-topper.jpg"] },

    /* ---------------- DESK & OFFICE ---------------- */
    { category: "desk", type: "Personalised", name: "Doctor Pen Holder",
      description: "Doctor's coat pen holder with a custom name badge. Silk finish.",
      price: 550, priceNote: "Medium ₹550 · Large ₹900", images: ["images/desk/doctor-pen-holder.jpg"] },
    { category: "desk", type: "Personalised", name: "Sneaker Pen Holder",
      description: "Sneaker-shaped pen holder with your name on the side.",
      price: 450, images: ["images/desk/sneaker-pen-holder.jpg"] },
    { category: "desk", type: "Holder", name: "Eyeglass Holder",
      description: "Face-profile stand that keeps glasses safe. 82 × 116 × 14 mm.",
      colors: "Black, White, Blue, Purple, Orange", price: 159, images: ["images/desk/eyeglass-holder.jpg"] },
    { category: "desk", type: "Holder", name: "Cat Eyeglass Holder",
      description: "Cat-shaped glasses stand. 124 × 109 × 155 mm.",
      colors: "Black, White, Blue, Purple, Orange", price: 499, images: ["images/desk/cat-eyeglass-holder.jpg"] },
    { category: "desk", type: "Decor", name: "Studious Companion",
      description: "Reading dog figure for a desk or shelf. 15 cm tall.",
      price: 650, images: ["images/desk/studious-companion.jpg"] },
    { category: "desk", type: "Organiser", name: "Remote Organiser",
      description: "Multi-compartment holder for TV and AC remotes, pens and keys. Non-slip base.",
      price: 999, images: ["images/desk/remote-organizer.jpg"] },
    { category: "desk", type: "Personalised", name: "Cable Tag",
      description: "Name tag for mobile and laptop charger cables.",
      colors: "Multiple colours", price: 49, images: ["images/desk/cable-tag.jpg"] },

    /* ---------------- PERSONALISED GIFTS ---------------- */
    { category: "gifts", type: "Keychain", name: "Name Keychain",
      description: "Keychain with any name, in your favourite colour.",
      price: 65, images: ["images/gifts/name-keychain.jpg"] },
    { category: "gifts", type: "Keychain", name: "Flexi Cat Keychain",
      description: "Flexible, articulated cat keychain.",
      price: 149, priceNote: "Small ₹149 · Large ₹199", images: ["images/gifts/flexi-cat-keychain.jpg"] },
    { category: "gifts", type: "Personalised", name: "Name Initial Frame",
      description: "Large initial letter with the full name across it.",
      price: 649, images: ["images/gifts/name-initial-frame.jpg"] },
    { category: "gifts", type: "Festival", name: "MOM Frame",
      description: "Layered floral MOM letters. A gift for mothers on festivals.",
      price: 699, images: ["images/gifts/mom-frame.jpg"] },
    { category: "gifts", type: "Personalised", name: "Name Earring Holder",
      description: "Initial-letter earring holder with the name on the side and many earring holes.",
      price: 599, images: ["images/gifts/name-earring-holder.jpg"] },
    { category: "gifts", type: "Personalised", name: "Makeup Organiser",
      description: "Bow-shaped makeup organiser with a custom name.",
      colors: "Orange, Pink, Blue, Purple, Black", price: 599, images: ["images/gifts/makeup-organizer.jpg"] },

    /* ---------------- HOME ---------------- */
    { category: "home", type: "Bathroom", name: "Leaf Soap Case",
      description: "Leaf-shaped soap case that keeps soap dry.",
      colors: "Gold, White, Black, Pink, Sky Blue, Navy Blue", price: 200, images: ["images/home/soap-case.jpg"] },
    { category: "home", type: "Kitchen", name: "Tea Packet Dispenser",
      description: "Dispenses one tea packet at a time and keeps the rest dust-free.",
      price: 430, images: ["images/home/tea-packet-dispenser.jpg"] },
    { category: "home", type: "Kitchen", name: "Cake Stand",
      description: "Scalloped cake stand for a ½ kg cake or cupcakes.",
      price: 600, images: ["images/home/cake-stand.jpg"] },
    { category: "home", type: "Dressing table", name: "Makeup Brush Holder",
      description: "Ballet-shoe brush holder.",
      price: 380, images: ["images/home/makeup-brush-holder.jpg"] }
  ],

  contact: {
    city: "Indore, India",
    delivery: "Delivery across India",
    whatsapp: "+91 78289 68429",
    email: "akshat.architect@gmail.com",
    instagram: "https://www.instagram.com/agap.3d/",
    instagramHandle: "@agap.3d"
  }
};
