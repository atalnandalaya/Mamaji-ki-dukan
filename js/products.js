/* =================================================================
   products.js — Product Catalogue & Sofa Specification Data
   Mamaji Ki Dukan — Agar, Madhya Pradesh
   ================================================================= */

const CATALOGUE_ITEMS = {
  "modern-office-desk": {
    id: "modern-office-desk",
    num: "01 /",
    ref: "REF. 01 / 2026",
    name: "Modern Office Desk",
    category: "OFFICE",
    material: "Wooden · Rich Walnut Finish with Matte Accents",
    dimensions: "Custom desk lengths & pedestal storage configurations available on request.",
    idealFor: "Executive cabins, principals' offices, billing counters & commercial studios",
    image: "images/cat-modern-desk.jpg",
    description: "Clean architectural executive desk crafted with rich walnut wood grain, generous desktop workspace and integrated pedestal storage."
  },
  "classic-walnut-bed": {
    id: "classic-walnut-bed",
    num: "02 /",
    ref: "REF. 02 / 2026",
    name: "Classic Walnut Bed",
    category: "BEDS & SOFAS",
    material: "Wooden · Seasoned Hardwood Frame in Walnut Finish",
    dimensions: "Single, Queen & King sizes available — hydraulic or box storage options on enquiry.",
    idealFor: "Master bedrooms, guest rooms, hotel suites & hostel projects",
    image: "images/cat-walnut-bed.jpg",
    description: "Warm solid walnut-toned bed frame featuring a softly rounded minimalist headboard built for everyday residential and hospitality durability."
  },
  "slate-grey-chair": {
    id: "slate-grey-chair",
    num: "03 /",
    ref: "REF. 03 / 2026",
    name: "Slate Grey Chair",
    category: "OFFICE",
    material: "Matte Metal Base · Upholstered Padded Seat & Back",
    dimensions: "Revolving swivel height adjustment with smooth-rolling dual-wheel casters.",
    idealFor: "Office workstations, coaching classrooms, clinics & study desks",
    image: "images/cat-slate-chair.jpg",
    description: "Ergonomic revolving office chair in slate grey upholstery with curved armrests and sturdy matte grey five-star wheel base."
  },
  "modular-walnut-sofa": {
    id: "modular-walnut-sofa",
    num: "04 /",
    ref: "REF. 04 / 2026",
    name: "Modular Sofa Set",
    category: "BEDS & SOFAS",
    material: "Wooden · Seasoned Walnut Timber Frame & Textured Upholstery",
    dimensions: "2-seater, 3-seater & custom modular lounge arrangements available on request.",
    idealFor: "Living rooms, architectural studios, boutique hotel lobbies & waiting areas",
    image: "images/cat-modular-sofa.jpg",
    sofaDetailId: "modular-walnut-sofa",
    description: "Modern modular lounge sofa pairing a structured walnut wood arm frame and tapered legs with thick taupe woven cushions."
  },
  "minimal-dining-table": {
    id: "minimal-dining-table",
    num: "05 /",
    ref: "REF. 05 / 2026",
    name: "Minimal Dining Table",
    category: "DINING & HOUSEHOLD",
    material: "Wooden · Solid Timber Top & Frame with Coordinated Chairs",
    dimensions: "4-seater, 6-seater & 8-seater dining formats available on request.",
    idealFor: "Family dining rooms, staff pantries, guest houses & restaurant halls",
    image: "images/cat-dining-table.jpg",
    description: "Minimalist solid wood dining table featuring straight joinery and generous legroom, supplied with coordinated seating chairs."
  },
  "walnut-almirah": {
    id: "walnut-almirah",
    num: "06 /",
    ref: "REF. 06 / 2026",
    name: "Walnut Almirah",
    category: "ALMIRAH",
    material: "Wooden · Solid Timber / Engineered Finish with Metallic Knobs",
    dimensions: "Custom shelf layouts, drawer stacks and lockable wardrobe compartments.",
    idealFor: "Bedrooms, school offices, clinic record storage & hotel rooms",
    image: "images/cat-walnut-almirah.jpg",
    description: "Warm walnut-grained storage almirah combining multi-drawer accessibility with full-height wardrobe storage."
  }
};

const SOFA_SPEC_VISUALS = [
  {
    id: "materials",
    title: "Materials & Cushioning",
    subtitle: "Hardwood frames, upholstery foam & woven textiles",
    image: "images/spec-materials.jpg",
    alt: "Top-down flatlay of dark walnut wood block, natural oak strip, cushioning foam cube, and sofa fabric swatches"
  },
  {
    id: "configurations",
    title: "Seating Configurations",
    subtitle: "2-Seater, 3+2 Set, L-Corner with Poufs & Office 3-Seater",
    image: "images/spec-configurations.jpg",
    alt: "Architectural plan-view guide illustrating 2-seater, 3+2 set, L-corner with round table and poufs, and office 3-seater layouts"
  },
  {
    id: "finishes",
    title: "Colour & Wood Finishes",
    subtitle: "Navy Blue, Sand Beige, Oatmeal, Terracotta, Walnut & Oak",
    image: "images/spec-finishes.jpg",
    alt: "Fanned sofa fabric and wood swatches including Deep Navy Blue, Sand Beige, Cream Oatmeal, Terracotta Rust, Walnut, and Oak"
  },
  {
    id: "craftsmanship",
    title: "Joinery & Stitching",
    subtitle: "Tailored corner framing & double-needle contrast seams",
    image: "images/spec-craftsmanship.jpg",
    alt: "Macro detail of oiled walnut wood sofa base corner with double-needle contrast stitched quilted navy upholstery"
  }
];

const SOFA_CATALOGUE = [
  {
    id: "liv-modular-sofa",
    ref: "MKD-S01",
    num: "01 /",
    name: "Liv Modular Sofa",
    subtitle: "Home & Office Furniture",
    category: "Modular Seating",
    configuration: "Modular 2-Seater / 3-Seater / Sectional Units",
    frameBuild: "Exposed walnut wood plinth base with wide slab wooden armrests",
    upholstery: "Textured oatmeal woven fabric with deep supportive block cushions",
    coloursText: "Oatmeal Cream upholstery · Rich Walnut wood trim (Blue & Beige looks available on request)",
    colourSwatches: [
      { name: "Oatmeal Cream", hex: "#E5DFD3" },
      { name: "Walnut Wood", hex: "#6E4A2E" }
    ],
    dimensions: "Customizable sizes available to fit any space. Standard dimensions provided for bulk institutional orders.",
    idealFor: "Homes, boutique lounges, executive offices & reception areas",
    overview: "Architectural low-profile sofa featuring thick tailored cushions seated within an exposed hardwood walnut frame.",
    images: ["images/liv-modular-sofa.jpg"],
    altImage: "images/liv-modular-sofa.jpg",
    shortRelatedDesc: "Architectural oatmeal linen cushions cradled inside an exposed walnut timber frame.",
    specOverrides: {
      material: "Handcrafted using premium walnut wood and sustainable hardwoods for superior durability and artisanal finish.",
      dimensions: "Customizable sizes available to fit any space. Standard dimensions are provided for bulk institutional orders.",
      colours: "Choose from rich blue and warm beige looks to match your room and personal style.",
      whyMamaji: "Since 2021, we have built a reputation for fair pricing, on-time delivery, and quality products across Agar."
    }
  },
  {
    id: "milano-blue-3plus2",
    ref: "MKD-S02",
    num: "02 /",
    name: "Milano Blue Sofa Set (3+2)",
    subtitle: "Home & Office Furniture · 5-Seat Family Set",
    category: "3+2 Sofa Sets",
    configuration: "Complete 3-Seater + 2-Seater Set (5 Seats)",
    frameBuild: "Seasoned internal hardwood frame with continuous natural light-wood base & side trim accents",
    upholstery: "Deep navy blue soft quilted fabric with contrast white stitching, channel-tufted backrest & padded scroll arms",
    coloursText: "Deep Milano Navy Blue · Contrast White Stitch · Natural Light Wood trim",
    colourSwatches: [
      { name: "Deep Milano Blue", hex: "#1F3A5F" },
      { name: "Natural Wood Trim", hex: "#C8A06E" }
    ],
    dimensions: "Standard 3+2 layout; custom seating lengths and proportions available on request.",
    idealFor: "Family living rooms, large reception halls, offices, hotels & clinics",
    overview: "Contemporary 3-seater and 2-seater matching combination featuring channel-tufted backrests, contrast stitching, and signature wood trim.",
    images: ["images/blue-sofa-set-1.jpg", "images/blue-sofa-set-2.jpg"],
    altImage: "images/blue-sofa-set-2.jpg",
    shortRelatedDesc: "Soft blue upholstery with generous seating for relaxed family evenings and everyday comfort.",
    specOverrides: {
      material: "Quilted soft-touch upholstery in deep navy blue over a sturdy wood frame finished with natural timber runner accents.",
      dimensions: "Full 3-seater plus 2-seater 5-seat configuration. Custom dimensions and corner spacing guidance available on request.",
      colours: "Shown in Deep Milano Blue with light wood trim; alternate upholstery colours can be requested for bulk orders.",
      whyMamaji: "Supplied across Agar & India since 2021 with honest pricing, strict inspection and timely doorstep delivery."
    }
  },
  {
    id: "elegance-beige-2seater",
    ref: "MKD-S03",
    num: "03 /",
    name: "Elegance 2-Seater Beige Sofa",
    subtitle: "Living Room & Executive Office",
    category: "2-Seater Sofas",
    configuration: "Compact 2-Seater Lounge Sofa",
    frameBuild: "Sturdy solid wood structure highlighted by glossy sculpted walnut trim along armrests, base rail & centre spine",
    upholstery: "Warm sand-beige suede-finish upholstery with horizontal split back cushions & wide curved armrests",
    coloursText: "Warm Sand Beige · Polished Dark Walnut curved wood accent strip",
    colourSwatches: [
      { name: "Warm Sand Beige", hex: "#D6C7B2" },
      { name: "Polished Walnut", hex: "#7A481E" }
    ],
    dimensions: "Compact 2-seater footprint tailored for easy placement; custom sizing available on request.",
    idealFor: "Apartments, executive offices, clinic cabins, hotel rooms & sitting areas",
    overview: "Neutral sand-beige two-seater distinguished by continuous U-curved glossy wood trim wrapping the armrests and centre back.",
    images: ["images/beige-sofa-1.jpg", "images/beige-sofa-2.jpg"],
    altImage: "images/beige-sofa-2.jpg",
    shortRelatedDesc: "A warm beige finish that blends easily with modern living rooms and welcoming spaces.",
    specOverrides: {
      material: "Smooth suede-touch upholstery paired with a durable internal frame and high-gloss contoured wood arm & base detailing.",
      dimensions: "Space-conscious 2-seater layout fitting compact cabins and apartments cleanly; custom sizing available on request.",
      colours: "Warm Sand Beige with rich polished walnut wood accents designed to blend effortlessly with neutral interiors.",
      whyMamaji: "Trusted since 2021 for reliable finish quality, transparent pricing and scheduled delivery within ~60 km & pan India."
    }
  },
  {
    id: "milano-blue-2seater",
    ref: "MKD-S04",
    num: "04 /",
    name: "Milano Blue 2-Seater Sofa",
    subtitle: "Home, Clinics & Waiting Areas",
    category: "2-Seater Sofas",
    configuration: "Standalone Compact 2-Seater Sofa",
    frameBuild: "Solid frame featuring diamond-quilted side panels inlaid with a sculpted natural wood arm badge & base bar",
    upholstery: "Plush deep blue fabric with contrast stitching, horizontal pillowed backrest and generous rounded arms",
    coloursText: "Deep Milano Navy Blue · Contrast White Stitch · Light Natural Wood accent",
    colourSwatches: [
      { name: "Milano Navy Blue", hex: "#1F3A5F" },
      { name: "Natural Wood Accent", hex: "#C8A06E" }
    ],
    dimensions: "Standalone 2-seater size; pair two units or add matching 3-seaters on request.",
    idealFor: "Clinics, reception corners, coaching offices & smaller living rooms",
    overview: "Compact 2-seater companion from the Milano Blue series, highlighting signature quilted side stitching and natural wood inlays.",
    images: ["images/blue-sofa-2seater.jpg"],
    altImage: "images/blue-sofa-2seater.jpg",
    shortRelatedDesc: "Compact quilted blue 2-seater accented with diamond side stitching and natural timber trim.",
    specOverrides: {
      material: "Quilted navy fabric with reinforced contrast stitching, supportive high-comfort cushions and natural wood trim accents.",
      dimensions: "Designed for tighter floor plans where plush full-depth seating is desired; custom proportions available on request.",
      colours: "Deep Milano Blue upholstery with light wood side inlays; alternate finish requests welcomed.",
      whyMamaji: "Directly tailored for institutional and family buyers with dependable build quality and punctual delivery."
    }
  },
  {
    id: "royal-corner-sofa",
    ref: "MKD-S05",
    num: "05 /",
    name: "Royal Corner Sofa Set",
    subtitle: "Living Rooms & Hospitality Lounges",
    category: "Corner L-Shape Sets",
    configuration: "L-Shaped Corner Sofa + Tufted Round Glass-Top Coffee Table + 2 Matching Pouf Stools (Includes 7 Cushions)",
    frameBuild: "Multi-section L-shaped frame with sculpted scroll armrests, front decorative arm plates & matching fluted cylindrical bases",
    upholstery: "Rich terracotta / rust velvet-touch upholstery with vertical channel-tufted back, patterned & striped accent pillows",
    coloursText: "Warm Terracotta Rust-Brown · Matching Fluted Poufs · Clear Glass Table Top",
    colourSwatches: [
      { name: "Terracotta Rust", hex: "#9E533E" },
      { name: "Dark Accent Plate", hex: "#5A4E3C" }
    ],
    dimensions: "Generous L-shaped layout; left/right corner orientation and custom section lengths available on request.",
    idealFor: "Spacious family halls, guest lounges, hotel suites & resort lobbies",
    overview: "Complete statement corner lounge featuring vertical channel tufting, 7 patterned cushions, a matching fluted glass-top table and 2 poufs.",
    images: ["images/corner-sofa-set.jpg", "images/corner-sofa-detail.jpg"],
    altImage: "images/corner-sofa-detail.jpg",
    shortRelatedDesc: "A spacious corner layout made for hosting guests, movie nights, and comfortable daily use.",
    specOverrides: {
      material: "Soft terracotta velvet-touch fabric finished with channel tufting, cushioned seat blocks, matching poufs and a glass-topped centre table.",
      dimensions: "Expansive L-corner footprint engineered for group hosting; custom left-hand or right-hand corner sizing available.",
      colours: "Warm terracotta rust hue accented with patterned botanical & striped cushions plus metallic/dark arm details.",
      whyMamaji: "Complete coordinated sets supplied safely with reliable Agar & pan-India transport since 2021."
    }
  },
  {
    id: "modular-walnut-sofa",
    ref: "MKD-S06",
    num: "06 /",
    name: "Walnut Modular Sofa Set",
    subtitle: "Catalogue 04 / · Beds & Sofas",
    category: "Modular Seating",
    configuration: "Linear 2-Seater / 3-Seater / Modular Lounge Format",
    frameBuild: "Clean architectural walnut timber perimeter frame with solid panel armrests and tapered solid wooden legs",
    upholstery: "Warm earthy taupe woven fabric cushions with tailored piping and full-width supportive backrest",
    coloursText: "Earthy Taupe Fabric · Seasoned Walnut Timber Frame",
    colourSwatches: [
      { name: "Earthy Taupe", hex: "#8F7D6E" },
      { name: "Walnut Frame", hex: "#684326" }
    ],
    dimensions: "Modular proportions adaptable for homes and commercial lounges; custom sizes available.",
    idealFor: "Modern living spaces, architects' studios, boutique hotels & executive lounges",
    overview: "Clean-lined modern sofa set featuring exposed walnut side panels, tapered legs, and warm taupe tailored cushions.",
    images: ["images/cat-modular-sofa.jpg"],
    altImage: "images/cat-modular-sofa.jpg",
    shortRelatedDesc: "Tapered solid walnut side panels and earthy taupe woven seating for clean modern rooms.",
    specOverrides: {
      material: "Seasoned walnut wood frame and tapered legs paired with resilient taupe woven upholstery cushions.",
      dimensions: "Available in modular configurations tailored to room dimensions; exact specs confirmed on enquiry.",
      colours: "Earthy taupe fabric matched with natural oiled walnut finish; custom palette options available.",
      whyMamaji: "Architectural quality built for everyday durability with fair pricing since 2021."
    }
  },
  {
    id: "executive-office-sofa",
    ref: "MKD-S07",
    num: "07 /",
    name: "Executive Office 3-Seater Sofa",
    subtitle: "Commercial, Clinic & Reception Seating",
    category: "Office & Reception Sofas",
    configuration: "Linear 3-Seater Office & Waiting Room Sofa",
    frameBuild: "Continuous solid walnut plinth base elevated on sturdy matte-black metal legs for easy commercial cleaning",
    upholstery: "Structured charcoal-slate commercial fabric with three firm tailored seat & back cushions and straight padded arms",
    coloursText: "Charcoal Slate Fabric · Natural Walnut Plinth · Matte Black Legs",
    colourSwatches: [
      { name: "Charcoal Slate", hex: "#44494E" },
      { name: "Walnut Plinth", hex: "#7A4E28" },
      { name: "Matte Metal", hex: "#1A1A1A" }
    ],
    dimensions: "3-Seater commercial reception profile; also configurable as 1+2+3 office suites on bulk enquiry.",
    idealFor: "Offices, schools, medical clinics, coaching institutes, banks & hotel lobbies",
    overview: "Structured 3-seater reception sofa combining heavy-use charcoal fabric with a walnut base frame and matte-black legs.",
    images: ["images/reception-office-sofa.jpg"],
    altImage: "images/reception-office-sofa.jpg",
    shortRelatedDesc: "Tailored charcoal 3-seater reception seating raised on a walnut plinth and black metal legs.",
    specOverrides: {
      material: "Commercial-grade structured woven upholstery seated atop a walnut perimeter plinth and durable matte-black metal legs.",
      dimensions: "Tailored upright posture engineered for reception and waiting spaces; custom bulk configurations on request.",
      colours: "Charcoal slate textile with walnut trim and black metal legs (navy & beige fabric options available for institutional orders).",
      whyMamaji: "Purpose-ready for schools, clinics, coaching centres and offices across Agar & India with on-time bulk delivery."
    }
  }
];
