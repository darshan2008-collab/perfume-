export type BottleSilhouette = "round" | "square" | "tall" | "cylinder" | "flask";
export type CapStyle = "white" | "gold" | "obsidian" | "silver" | "brass" | "rosegold";

export interface Fragrance {
  id: string;
  number: string;
  brand: string;
  name: string;
  family: string;
  familyTa: string;
  tagline: string;
  taglineTa: string;
  story: string;
  storyTa: string;
  storyVerse: string[];
  origin: string;
  concentration: string;
  price: number;
  size: string;
  silhouette: BottleSilhouette;
  capStyle: CapStyle;
  liquidColor: string;
  glassTint: string;
  labelBg: string;
  labelText: string;
  moodBg: string;
  sealColor: string;
  accentColor: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  tunnelWords: string[];
  bottleImage: string;
  backLabel: {
    ingredients: string;
    directions: string;
    caution: string;
    marketedBy: string;
  };
}

export interface CampaignPhoto {
  id: string;
  number: string;
  title: string;
  category: "ATELIER" | "CAMPAIGN" | "NIGHT" | "SKIN";
  image: string;
  aspect: "portrait" | "square" | "tall";
}

export const FRAGRANCES: Fragrance[] = [
  {
    id: "fogg-impressio",
    number: "01",
    brand: "FOGG",
    name: "Impressio",
    family: "WOODY — AMBER",
    familyTa: "மரம் — ஆம்பர்",
    tagline: "No gas, pure presence.",
    taglineTa: "வாயு இல்லை, தூய நறுமணம்.",
    story:
      "Crisp bergamot meets warm cedarwood and golden ambergris—built to linger through monsoon evenings and crowded rooms.",
    storyTa:
      "புத்துணர்ச்சியான பெர்கமாட் மற்றும் வெதுவெதுப்பான சிடார் மரம் இணைந்து மழைக்கால மாலைகளில் நீண்ட நேரம் நிலைத்திருக்கும் நறுமணம்.",
    storyVerse: [
      "PURE",
      "ESSENCE",
      "NO GAS",
      "CEDAR",
      "MONSOON",
      "AMBER",
      "SKIN",
    ],
    origin: "Ahmedabad — India",
    concentration: "EDP — 24%",
    price: 499,
    size: "100 ml",
    silhouette: "square",
    capStyle: "white",
    liquidColor: "#143d8f",
    glassTint: "#1a4db3",
    labelBg: "#12347a",
    labelText: "#ffffff",
    moodBg: "#e8edf5",
    sealColor: "#12347a",
    accentColor: "#b3261e",
    notes: {
      top: ["Bergamot", "Green Apple", "Cardamom"],
      heart: ["Cedarwood", "Lavender", "Geranium"],
      base: ["Golden Amber", "White Musk", "Sandalwood"],
    },
    tunnelWords: ["BERGAMOT", "AMBER", "CEDAR", "MONSOON", "FOGG", "MUSK", "SPICE"],
    bottleImage: "/bottles/fogg-impressio.jpg",
    backLabel: {
      ingredients:
        "Ethyl Alcohol (88% v/v denatured with DEP), Perfume, Aqua, Propylene Glycol, Benzophenone-3, BHT.",
      directions:
        "Hold bottle 10-15 cm away and spray on pulse points or clothes.",
      caution:
        "Flammable. Keep away from heat & direct sunlight. External use only.",
      marketedBy: "Vini Cosmetics Pvt. Ltd., Vastrapur, Ahmedabad. Made in India.",
    },
  },
  {
    id: "denver-hamilton",
    number: "02",
    brand: "DENVER",
    name: "Hamilton",
    family: "AROMATIC — FOUGÈRE",
    familyTa: "நறுமண — மூலிகை",
    tagline: "The scent of quiet command.",
    taglineTa: "அமைதியான ஆளுமையின் அடையாளம்.",
    story:
      "Sun-warmed lavender and crushed mint over earthy vetiver and oakmoss—an unmistakable classic worn by generations.",
    storyTa:
      "லாவெண்டர், புதினா மற்றும் வெட்டிவேர் இணைந்த தலைமுறைகள் போற்றும் உன்னதமான இந்திய ஆடவர் நறுமணம்.",
    storyVerse: [
      "QUIET",
      "COMMAND",
      "LAVENDER",
      "VETIVER",
      "OAKMOSS",
      "HERITAGE",
      "GOLD",
    ],
    origin: "Gurugram — India",
    concentration: "EDP — 22%",
    price: 549,
    size: "100 ml",
    silhouette: "cylinder",
    capStyle: "gold",
    liquidColor: "#1c5e3a",
    glassTint: "#287a4d",
    labelBg: "#184d30",
    labelText: "#f2d680",
    moodBg: "#e6efe8",
    sealColor: "#184d30",
    accentColor: "#c9a04e",
    notes: {
      top: ["Lavender", "Crushed Mint", "Mandarin"],
      heart: ["Cinnamon", "Clary Sage", "Nutmeg"],
      base: ["Vetiver", "Oakmoss", "Tonka Bean"],
    },
    tunnelWords: ["LAVENDER", "VETIVER", "OAKMOSS", "HAMILTON", "MINT", "TONKA", "GOLD"],
    bottleImage: "/bottles/denver-hamilton.jpg",
    backLabel: {
      ingredients:
        "Ethyl Alcohol (Denatured), Fragrance (Parfum), Aqua, Propylene Glycol, Diethyl Phthalate (1% w/w).",
      directions: "Hold 15 cm away and spray on body or clothes.",
      caution: "Flammable. Do not spray near eyes or open flame.",
      marketedBy: "Vanesa Care Pvt. Ltd., New Delhi / Gurugram. Made in India.",
    },
  },
  {
    id: "ks-spark",
    number: "03",
    brand: "KS",
    name: "Spark",
    family: "SPICY — SENSUAL",
    familyTa: "மசாலா — கவர்ச்சி",
    tagline: "Late nights, electric air.",
    taglineTa: "இரவு நேரங்களின் மின்னல் நறுமணம்.",
    story:
      "Fiery black pepper and red cardamom ignited by dark patchouli and smoky leather—made for after-hours.",
    storyTa:
      "கருமிளகு, ஏலக்காய் மற்றும் அடர் பச்சௌலி இணைந்து இரவு நேரங்களுக்கு உயிரூட்டும் துடிப்பான நறுமணம்.",
    storyVerse: [
      "ELECTRIC",
      "AFTER",
      "HOURS",
      "PEPPER",
      "PATCHOULI",
      "LEATHER",
      "SPARK",
    ],
    origin: "Mumbai — India",
    concentration: "EXTRAIT — 28%",
    price: 425,
    size: "150 ml",
    silhouette: "tall",
    capStyle: "obsidian",
    liquidColor: "#181415",
    glassTint: "#221a1c",
    labelBg: "#161213",
    labelText: "#ffffff",
    moodBg: "#f2e2e2",
    sealColor: "#8f141b",
    accentColor: "#b3261e",
    notes: {
      top: ["Black Pepper", "Red Cardamom", "Grapefruit"],
      heart: ["Cinnamon Bark", "Clove", "Rosewood"],
      base: ["Dark Patchouli", "Smoked Leather", "Amber"],
    },
    tunnelWords: ["PEPPER", "PATCHOULI", "SPARK", "LEATHER", "CLOVE", "CRIMSON", "NIGHT"],
    bottleImage: "/bottles/ks-spark.jpg",
    backLabel: {
      ingredients:
        "Propellant (Butane/Propane), Ethyl Alcohol, Perfume, Propylene Glycol, Phenoxyethanol, Linalool, Limonene.",
      directions: "Shake well. Hold can 15 cm away and spray.",
      caution: "Pressurized container. Protect from sunlight (>50°C).",
      marketedBy: "Raymond Consumer Care Ltd., Thane. Made in India.",
    },
  },
  {
    id: "wild-stone-edge",
    number: "04",
    brand: "WILD STONE",
    name: "Edge",
    family: "MARINE — WOODY",
    familyTa: "கடல் — மரம்",
    tagline: "Coastal wind on warm skin.",
    taglineTa: "சூடான சருமத்தில் கடல் காற்று.",
    story:
      "Salted sea spray and zesty lemon crashing into warm cedar and ambergris—sharp, effortless, and magnetic.",
    storyTa:
      "கடல் அலைகளின் குளிர்ச்சியும் எலுமிச்சை புத்துணர்ச்சியும் சிடார் மரத்துடன் இணையும் காந்த ஈர்ப்பு.",
    storyVerse: [
      "COASTAL",
      "WIND",
      "SEA SPRAY",
      "GINGER",
      "CEDAR",
      "AMBERGRIS",
      "EDGE",
    ],
    origin: "Kolkata — India",
    concentration: "EDP — 20%",
    price: 599,
    size: "100 ml",
    silhouette: "square",
    capStyle: "white",
    liquidColor: "#1e88a8",
    glassTint: "#dff4fa",
    labelBg: "#165c75",
    labelText: "#ffffff",
    moodBg: "#e2eff4",
    sealColor: "#165c75",
    accentColor: "#b3261e",
    notes: {
      top: ["Sea Spray", "Amalfi Lemon", "Green Leaf"],
      heart: ["Ginger", "Coriander", "Geranium"],
      base: ["Atlas Cedar", "Ambergris", "Musk"],
    },
    tunnelWords: ["OCEAN", "CEDAR", "GINGER", "EDGE", "SALT", "LEMON", "BREEZE"],
    bottleImage: "/bottles/wild-stone-edge.jpg",
    backLabel: {
      ingredients:
        "Ethyl Alcohol (95% v/v, 85% w/w with 1% w/w Diethyl Phthalate), Perfume (Fragrance), Aqua.",
      directions: "Hold upright 15 cm away and spray.",
      caution: "Flammable. Keep away from heat and naked flame.",
      marketedBy: "McNROE Consumer Products Pvt. Ltd., Kolkata. Made in India.",
    },
  },
  {
    id: "park-avenue-voyage",
    number: "05",
    brand: "PARK AVENUE",
    name: "Voyage",
    family: "CITRUS — SPICY",
    familyTa: "சிட்ரஸ் — மசாலா",
    tagline: "Sharp collars, open highways.",
    taglineTa: "நேர்த்தியான நடை, நீண்ட பயணம்.",
    story:
      "Crisp mandarin and nutmeg folded into Mysore sandalwood and warm amber—timeless tailoring in a bottle.",
    storyTa:
      "மாண்டரின் ஆரஞ்சு மற்றும் ஜாதிக்காய் மைசூர் சந்தனத்துடன் இணைந்து தரும் நேர்த்தியான பயண நறுமணம்.",
    storyVerse: [
      "SHARP",
      "TAILORING",
      "MANDARIN",
      "NUTMEG",
      "MYSORE",
      "SANDAL",
      "VOYAGE",
    ],
    origin: "Thane — India",
    concentration: "EDP — 22%",
    price: 475,
    size: "120 ml",
    silhouette: "flask",
    capStyle: "silver",
    liquidColor: "#3e464d",
    glassTint: "#dce2e6",
    labelBg: "#2e343a",
    labelText: "#f0e6d2",
    moodBg: "#eaecef",
    sealColor: "#2e343a",
    accentColor: "#b3261e",
    notes: {
      top: ["Mandarin", "Pink Pepper", "Juniper"],
      heart: ["Nutmeg", "Violet Leaf", "Sage"],
      base: ["Mysore Sandalwood", "Amber", "Vetiver"],
    },
    tunnelWords: ["MANDARIN", "SANDALWOOD", "VOYAGE", "NUTMEG", "SAGE", "AMBER", "DAWN"],
    bottleImage: "/bottles/park-avenue-voyage.jpg",
    backLabel: {
      ingredients:
        "Ethyl Alcohol (Denatured), Perfume, Aqua, Isopropyl Myristate, Diethyl Phthalate (DEP).",
      directions: "Hold 15 cm away from body or clothes and spray.",
      caution: "Flammable. Avoid contact with eyes or broken skin.",
      marketedBy: "Raymond Consumer Care Ltd., Jekegram, Thane. Made in India.",
    },
  },
  {
    id: "engage-lamante",
    number: "06",
    brand: "ENGAGE",
    name: "L'Amante",
    family: "FLORAL — OUD",
    familyTa: "மலர் — ஊத்",
    tagline: "Velvet saffron, lingering skin.",
    taglineTa: "பட்டுப் போன்ற குங்குமப்பூ, நீங்கும் மணம்.",
    story:
      "Kashmiri saffron and wild jasmine draped over smoky oud and roasted vanilla—intimate, rich, and unforgettable.",
    storyTa:
      "காஷ்மீர் குங்குமப்பூவும் மல்லிகையும் ஊத் மற்றும் வெண்ணிலாவுடன் இணையும் மறக்க முடியாத நறுமணம்.",
    storyVerse: [
      "VELVET",
      "SAFFRON",
      "JASMINE",
      "KASHMIR",
      "SMOKY",
      "OUD",
      "VANILLA",
    ],
    origin: "Bengaluru — India",
    concentration: "EXTRAIT — 26%",
    price: 699,
    size: "100 ml",
    silhouette: "round",
    capStyle: "rosegold",
    liquidColor: "#d98899",
    glassTint: "#fcf0f3",
    labelBg: "#f6e5e9",
    labelText: "#4a162c",
    moodBg: "#f5e8ec",
    sealColor: "#6e1a3a",
    accentColor: "#b3261e",
    notes: {
      top: ["Saffron", "Blood Orange", "Pear"],
      heart: ["Wild Jasmine", "Damask Rose", "Orris"],
      base: ["Smoky Oud", "Roasted Vanilla", "Benzoin"],
    },
    tunnelWords: ["SAFFRON", "JASMINE", "OUD", "ENGAGE", "VANILLA", "VELVET", "ROSE"],
    bottleImage: "/bottles/engage-lamante.webp",
    backLabel: {
      ingredients:
        "Ethyl Alcohol (95% v/v) Denatured, Fragrance (Parfum), Propylene Glycol, Aqua, BHT, Linalool, Coumarin.",
      directions: "Hold 15 cm away and spray for fine continuous mist.",
      caution: "Flammable. Keep out of reach of children.",
      marketedBy: "ITC Limited, 37 J.L. Nehru Rd, Kolkata. Made in India.",
    },
  },
];

export const CAMPAIGN_PHOTOS: CampaignPhoto[] = [
  {
    id: "p1",
    number: "N° 01",
    title: "Monsoon terrace",
    category: "CAMPAIGN",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80",
    aspect: "portrait",
  },
  {
    id: "p2",
    number: "N° 02",
    title: "Gilded hour",
    category: "CAMPAIGN",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
    aspect: "square",
  },
  {
    id: "p3",
    number: "N° 03",
    title: "After hours",
    category: "NIGHT",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80",
    aspect: "tall",
  },
  {
    id: "p4",
    number: "N° 04",
    title: "Velvet dark",
    category: "NIGHT",
    image:
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80",
    aspect: "portrait",
  },
  {
    id: "p5",
    number: "N° 05",
    title: "Mysore wood",
    category: "ATELIER",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80",
    aspect: "square",
  },
  {
    id: "p6",
    number: "N° 06",
    title: "Morning linen",
    category: "SKIN",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=700&q=80",
    aspect: "portrait",
  },
  {
    id: "p7",
    number: "N° 07",
    title: "Copper still",
    category: "ATELIER",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80",
    aspect: "tall",
  },
  {
    id: "p8",
    number: "N° 08",
    title: "Warm pulse",
    category: "SKIN",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=700&q=80",
    aspect: "square",
  },
];
