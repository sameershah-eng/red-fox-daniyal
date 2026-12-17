export type ProductCategoryId =
  | 'hardware'
  | 'lighting'
  | 'stone-bath'
  | 'joinery-interiors';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
  priceDelta?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  badge?: 'New' | 'Sale' | 'Best Seller';
  rating: number;
  reviewCount: number;
  shortNote: string;
  description: string;
  images: [string, string, string];
  variants: ProductVariant[];
  specs: ProductSpec[];
  featured?: boolean;
  bestseller?: boolean;
}

export interface CategoryTile {
  id: ProductCategoryId;
  title: string;
  subtitle: string;
  countLabel: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  projectMetric: string;
}

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}

export const FREE_SHIPPING_THRESHOLD = 5000;
export const FLAT_SHIPPING_FEE = 450;

export const CATEGORIES: CategoryTile[] = [
  {
    id: 'hardware',
    title: 'Architectural Hardware',
    subtitle: 'Machined brass levers, mortise sets & knurled pulls',
    countLabel: '4 Signature Pieces',
    image: '/src/assets/images/product_brass_hardware_1797526183045.jpg',
  },
  {
    id: 'lighting',
    title: 'Luminaires & Lighting',
    subtitle: 'Alabaster pendants, steel sconces & courtyard fixtures',
    countLabel: '4 Signature Pieces',
    image: '/src/assets/images/product_lighting_fixture_1797526182388.jpg',
  },
  {
    id: 'stone-bath',
    title: 'Stone & Bath Fixtures',
    subtitle: 'Honed travertine basins & gunmetal architectural mixers',
    countLabel: '4 Signature Pieces',
    image: '/src/assets/images/product_stone_basin_1797526182139.jpg',
  },
  {
    id: 'joinery-interiors',
    title: 'Joinery & Living',
    subtitle: 'Burma teak wall louvers, steel shelving & curated interiors',
    countLabel: '4 Signature Pieces',
    image: '/src/assets/images/product_teak_joinery_1797526185871.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'rf-hw-01',
    slug: 'abdali-mortise-lever-set',
    name: 'Abdali Concealed Rose Lever Set',
    category: 'hardware',
    categoryLabel: 'Architectural Hardware',
    price: 18500,
    oldPrice: 21500,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 42,
    shortNote: 'Solid brass core with obsidian PVD inlay',
    description:
      'Engineered for heavy solid-core Burma teak entrance and suite doors across DHA Phase 8 residences. CNC-milled from solid C36000 brass with dual-sprung magnetic mortise action and concealed 4mm square rosette.',
    images: [
      '/src/assets/images/product_brass_hardware_1797526183045.jpg',
      '/catalog/hardware-lever-detail.jpg',
      '/catalog/hardware-knurled-pulls.jpg',
    ],
    variants: [
      { id: 'aged-bronze-obsidian', label: 'Aged Bronze / Obsidian', swatchHex: '#7A5C3E' },
      { id: 'matte-graphite', label: 'Matte Graphite PVD', swatchHex: '#252424' },
      { id: 'brushed-brass', label: 'Satin Brushed Brass', swatchHex: '#B6914F', priceDelta: 1200 },
    ],
    specs: [
      { label: 'Base Alloy', value: 'Solid C36000 Forged Brass' },
      { label: 'Door Thickness', value: '38mm – 54mm' },
      { label: 'Latch Mechanism', value: 'Silent Magnetic Euro-Mortise' },
      { label: 'Karachi Dispatch', value: '24 – 48 Hours' },
    ],
    featured: true,
    bestseller: true,
  },
  {
    id: 'rf-hw-02',
    slug: 'clifton-knurled-bar-pull',
    name: 'Clifton Diamond-Knurled Cabinet Pull',
    category: 'hardware',
    categoryLabel: 'Architectural Hardware',
    price: 4200,
    badge: 'New',
    rating: 4.8,
    reviewCount: 29,
    shortNote: 'Precision lathe-knurled solid bar pull (160mm)',
    description:
      'Tactile cross-hatched grip turned on a 5-axis lathe for bespoke kitchen cabinetry and wardrobe joinery. Resists coastal Karachi humidity with a sealed micro-wax or PVD barrier.',
    images: [
      '/catalog/hardware-knurled-pulls.jpg',
      '/src/assets/images/product_brass_hardware_1797526183045.jpg',
      '/catalog/hardware-lever-detail.jpg',
    ],
    variants: [
      { id: 'obsidian-black', label: 'Obsidian Matte', swatchHex: '#181717' },
      { id: 'warm-brass', label: 'Unlacquered Brass', swatchHex: '#B08A48' },
    ],
    specs: [
      { label: 'Center-to-Center', value: '160mm (M4 Bolts Included)' },
      { label: 'Bar Diameter', value: '14mm Solid Rod' },
      { label: 'Corrosion Rating', value: 'Coastal Grade 300hr Salt Spray' },
      { label: 'Karachi Dispatch', value: 'Same-Day Courier Available' },
    ],
    featured: true,
  },
  {
    id: 'rf-hw-03',
    slug: 'khayaban-pivot-hinge-kit',
    name: 'Khayaban Heavy-Duty Floor Pivot System',
    category: 'hardware',
    categoryLabel: 'Architectural Hardware',
    price: 34500,
    oldPrice: 39000,
    badge: 'Sale',
    rating: 5.0,
    reviewCount: 18,
    shortNote: '180kg concealed hydraulic door pivot hinge',
    description:
      'Specified by RedFox structural teams for oversized 9-foot main entrance doors. Hydraulic soft-close control with 90-degree hold-open detent and zero visible barrel hardware.',
    images: [
      '/catalog/hardware-lever-detail.jpg',
      '/catalog/joinery-steel-bracket.jpg',
      '/assets/aistudio/625002875_1215632294040436_3550991210791481813_n_0dc40136.jpg',
    ],
    variants: [
      { id: '180kg-std', label: 'Standard 180 kg', swatchHex: '#2F2D2D' },
      { id: '250kg-xl', label: 'Monumental 250 kg', swatchHex: '#901C20', priceDelta: 6500 },
    ],
    specs: [
      { label: 'Load Capacity', value: 'Up to 180 kg (4mm SS316 Housing)' },
      { label: 'Swing Angle', value: 'Dual-Action ±150°' },
      { label: 'Alignment', value: '3-Axis Micro-Adjustable' },
      { label: 'Warranty', value: '10-Year Mechanical Guarantee' },
    ],
  },
  {
    id: 'rf-hw-04',
    slug: 'kda-flush-edge-pull',
    name: 'KDA Recessed Sliding Door Edge Pull',
    category: 'hardware',
    categoryLabel: 'Architectural Hardware',
    price: 6800,
    rating: 4.7,
    reviewCount: 15,
    shortNote: 'Flush-mortised pocket & sliding shutter pull',
    description:
      'Minimalist rectangular recess pull milled to sit dead-flush inside timber sliding partitions and pocket doors. Includes matching end-cap finger pull for smooth withdrawal.',
    images: [
      '/src/assets/images/product_brass_hardware_1797526183045.jpg',
      '/catalog/hardware-knurled-pulls.jpg',
      '/catalog/joinery-fluted-teak.jpg',
    ],
    variants: [
      { id: 'anodized-black', label: 'Anodized Charcoal', swatchHex: '#1F1E1E' },
      { id: 'antique-bronze', label: 'Antique Bronze', swatchHex: '#6F533A' },
    ],
    specs: [
      { label: 'Faceplate Size', value: '150mm × 38mm × 14mm Depth' },
      { label: 'Material', value: 'Machined 6061-T6 & Brass' },
      { label: 'Application', value: 'Pocket & Barn Timber Doors' },
      { label: 'Lead Time', value: 'In Stock — Karachi Studio' },
    ],
  },
  {
    id: 'rf-lt-01',
    slug: 'sindh-alabaster-cage-pendant',
    name: 'Ziarat Alabaster & Steel Cage Pendant',
    category: 'lighting',
    categoryLabel: 'Luminaires & Lighting',
    price: 28900,
    oldPrice: 33500,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 36,
    shortNote: 'Hand-turned translucent stone diffuser in blackened steel',
    description:
      'Carved from natural veined alabaster stone cradled inside a powder-coated architectural steel yoke. Emits a warm 2700K ambient glow ideal over travertine dining tables and bedside consoles.',
    images: [
      '/src/assets/images/product_lighting_fixture_1797526182388.jpg',
      '/catalog/lighting-alabaster-detail.jpg',
      '/catalog/lighting-canopy-detail.jpg',
    ],
    variants: [
      { id: '300mm-pendant', label: '300mm Diameter', swatchHex: '#E8DFCF' },
      { id: '420mm-pendant', label: '420mm Statement', swatchHex: '#901C20', priceDelta: 7500 },
    ],
    specs: [
      { label: 'Light Source', value: 'Integrated 12W 2700K CRI 95+ LED' },
      { label: 'Drop Cord', value: '2.0m Braided Linen (Adjustable)' },
      { label: 'Canopy Finish', value: 'Sandblasted Obsidian Steel' },
      { label: 'Voltage', value: '220–240V (Surge Protected Driver)' },
    ],
    featured: true,
    bestseller: true,
  },
  {
    id: 'rf-lt-02',
    slug: 'makli-monolith-wall-sconce',
    name: 'Makli Honed Stone Up-Down Wall Sconce',
    category: 'lighting',
    categoryLabel: 'Luminaires & Lighting',
    price: 14800,
    badge: 'New',
    rating: 4.8,
    reviewCount: 21,
    shortNote: 'Dual-beam architectural corridor & foyer sconce',
    description:
      'Carved stone-composite sleeve paired with precision optical lenses that wash plastered walls with dramatic upper and lower light cones without visible glare.',
    images: [
      '/catalog/lighting-canopy-detail.jpg',
      '/src/assets/images/product_lighting_fixture_1797526182388.jpg',
      '/catalog/lighting-alabaster-detail.jpg',
    ],
    variants: [
      { id: 'warm-sandstone', label: 'Warm Limestone', swatchHex: '#D8CFC2' },
      { id: 'charcoal-basalt', label: 'Charcoal Basalt', swatchHex: '#282626' },
    ],
    specs: [
      { label: 'Dimensions', value: '280mm H × 110mm W × 85mm D' },
      { label: 'Beam Angle', value: '45° Up / 60° Down' },
      { label: 'IP Rating', value: 'IP54 (Covered Terrace Safe)' },
      { label: 'Dimming', value: 'TRIAC & Lutron Compatible' },
    ],
  },
  {
    id: 'rf-lt-03',
    slug: 'manora-courtyard-bollard',
    name: 'Manora Coastal Grade Step & Garden Bollard',
    category: 'lighting',
    categoryLabel: 'Luminaires & Lighting',
    price: 16200,
    rating: 4.9,
    reviewCount: 27,
    shortNote: 'Marine-grade 316L aluminum pathway luminaire',
    description:
      'Built specifically for sea-breeze exposure in Clifton and DHA Phase 8 courtyards. Louvered down-light shield illuminates concrete stepping stones and landscape beds.',
    images: [
      '/catalog/villa-courtyard-louver.jpg',
      '/src/assets/images/hero_karachi_villa_1797526182689.jpg',
      '/catalog/lighting-canopy-detail.jpg',
    ],
    variants: [
      { id: '600mm-obsidian', label: '600mm Obsidian', swatchHex: '#151414' },
      { id: '900mm-obsidian', label: '900mm Tall', swatchHex: '#333131', priceDelta: 3400 },
    ],
    specs: [
      { label: 'Ingress Protection', value: 'IP66 Monsoon Sealed' },
      { label: 'Finish', value: 'Marine Polyester Powder Coat' },
      { label: 'Color Temp', value: '3000K Warm Architectural' },
      { label: 'Mounting', value: 'Anchor Plate Included' },
    ],
    bestseller: true,
  },
  {
    id: 'rf-lt-04',
    slug: 'artisan-brass-chandelier',
    name: 'Artisan 6-Arm Spoke Brass Chandelier',
    category: 'lighting',
    categoryLabel: 'Luminaires & Lighting',
    price: 64000,
    oldPrice: 72000,
    badge: 'Sale',
    rating: 5.0,
    reviewCount: 14,
    shortNote: 'Geometric brushed brass arms with opal globes',
    description:
      'As seen in our Craftsman Living Room installations: hand-brazed brass tubular spokes balanced by frosted milk-glass diffusers that fill double-height lounges with effortless warmth.',
    images: [
      '/assets/aistudio/625049827_18333544852301211_561411751990443230_n_2488e431.jpg',
      '/catalog/lighting-alabaster-detail.jpg',
      '/src/assets/images/product_lighting_fixture_1797526182388.jpg',
    ],
    variants: [
      { id: 'satin-brass', label: 'Satin Brass', swatchHex: '#C19D56' },
      { id: 'aged-bronze', label: 'Aged Bronze', swatchHex: '#5C4835' },
    ],
    specs: [
      { label: 'Span', value: '1150mm Width × 540mm Drop' },
      { label: 'Bulbs', value: '6 × G9 Warm Dimmable Included' },
      { label: 'Rod Extensions', value: '300mm + 500mm Stems' },
      { label: 'Installation', value: 'Karachi Technician Support' },
    ],
  },
  {
    id: 'rf-sb-01',
    slug: 'tivoli-carved-travertine-basin',
    name: 'Tivoli Split-Face Travertine Vessel Basin',
    category: 'stone-bath',
    categoryLabel: 'Stone & Bath Fixtures',
    price: 46500,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 31,
    shortNote: 'Hand-carved monolithic natural travertine bowl',
    description:
      'Hollowed from a single block of open-vein travertine with a honed silky interior and raw chiseled exterior rim. Includes matching carved stone pop-up waste cap.',
    images: [
      '/src/assets/images/product_stone_basin_1797526182139.jpg',
      '/catalog/stone-travertine-detail.jpg',
      '/catalog/stone-gunmetal-mixer.jpg',
    ],
    variants: [
      { id: 'roman-sand', label: 'Roman Sand Travertine', swatchHex: '#D5C7B2' },
      { id: 'silver-vein', label: 'Silver Vein Travertine', swatchHex: '#A7A198', priceDelta: 4500 },
    ],
    specs: [
      { label: 'Dimensions', value: '520mm × 390mm × 155mm H' },
      { label: 'Weight', value: '24.5 kg Solid Stone' },
      { label: 'Sealer', value: 'Pre-Sealed StainGuard Matt' },
      { label: 'Drain', value: '45mm Euro Standard + Stone Cap' },
    ],
    featured: true,
    bestseller: true,
  },
  {
    id: 'rf-sb-02',
    slug: 'bosphorus-gunmetal-wall-mixer',
    name: 'Bosphorus Concealed Gunmetal Wall Mixer',
    category: 'stone-bath',
    categoryLabel: 'Stone & Bath Fixtures',
    price: 24900,
    oldPrice: 28500,
    badge: 'Sale',
    rating: 4.8,
    reviewCount: 24,
    shortNote: 'Cross-handle precision wall spout in brushed gunmetal',
    description:
      'Machined solid brass concealed valve body with Spanish Sedal ceramic cartridge and cross-knurled architectural control dial. Engineered for high-pressure booster pump homes.',
    images: [
      '/catalog/stone-gunmetal-mixer.jpg',
      '/src/assets/images/product_stone_basin_1797526182139.jpg',
      '/catalog/stone-travertine-detail.jpg',
    ],
    variants: [
      { id: 'brushed-gunmetal', label: 'Brushed Gunmetal PVD', swatchHex: '#4A4948' },
      { id: 'matte-black', label: 'Matte Obsidian', swatchHex: '#171616' },
      { id: 'brushed-brass', label: 'Brushed Brass', swatchHex: '#B6914F', priceDelta: 1800 },
    ],
    specs: [
      { label: 'Spout Projection', value: '210mm Laminar Aerator' },
      { label: 'Cartridge', value: 'Sedal 35mm Ceramic Disc' },
      { label: 'Rough-In Box', value: 'Included in Set' },
      { label: 'Warranty', value: '7-Year Finish & Valve Cover' },
    ],
    featured: true,
  },
  {
    id: 'rf-sb-03',
    slug: 'karakoram-limestone-plinth-vanity',
    name: 'Karakoram Floating Travertine Vanity Slab',
    category: 'stone-bath',
    categoryLabel: 'Stone & Bath Fixtures',
    price: 58000,
    badge: 'New',
    rating: 4.9,
    reviewCount: 11,
    shortNote: 'Mitred 150mm thick stone apron countertop',
    description:
      'Precision water-jet mitred stone vanity shelf delivered with concealed heavy galvanized wall-mount brackets. Ideal for powder rooms in modern DHA townhouses.',
    images: [
      '/catalog/stone-travertine-detail.jpg',
      '/src/assets/images/product_stone_basin_1797526182139.jpg',
      '/catalog/joinery-steel-bracket.jpg',
    ],
    variants: [
      { id: '900mm-slab', label: '900mm Compact', swatchHex: '#C9BEA9' },
      { id: '1200mm-slab', label: '1200mm Master', swatchHex: '#901C20', priceDelta: 12000 },
    ],
    specs: [
      { label: 'Apron Profile', value: '150mm Mitred Seamless Edge' },
      { label: 'Bracket Load', value: '160 kg Concealed Steel Arms' },
      { label: 'Cutouts', value: 'Pre-Cored to Your Basin Spec' },
      { label: 'Karachi Site Fit', value: 'Optional Studio Installation' },
    ],
  },
  {
    id: 'rf-sb-04',
    slug: 'obsidian-thermostatic-rain-column',
    name: 'Obsidian Concealed Thermostatic Shower System',
    category: 'stone-bath',
    categoryLabel: 'Stone & Bath Fixtures',
    price: 52500,
    rating: 4.8,
    reviewCount: 19,
    shortNote: '300mm ceiling rain plate with hand wand',
    description:
      'Anti-scald French Vernet thermostatic valve with push-button diverter and ultra-thin 300mm stainless rain plate engineered to stay crisp against hard water scale.',
    images: [
      '/catalog/stone-gunmetal-mixer.jpg',
      '/catalog/hardware-lever-detail.jpg',
      '/src/assets/images/product_stone_basin_1797526182139.jpg',
    ],
    variants: [
      { id: 'gunmetal', label: 'Brushed Gunmetal', swatchHex: '#464545' },
      { id: 'obsidian', label: 'Matte Obsidian', swatchHex: '#151414' },
    ],
    specs: [
      { label: 'Rain Plate', value: '300mm × 300mm SS304 Silicone Nozzles' },
      { label: 'Flow Rate', value: '12 L/min Pressure Balanced' },
      { label: 'Thermostat', value: '38°C Safety Lock' },
      { label: 'Warranty', value: '5-Year Cartridge Guarantee' },
    ],
  },
  {
    id: 'rf-ji-01',
    slug: 'burma-teak-fluted-wall-louver',
    name: 'Seasoned Burma Teak Fluted Architectural Panel',
    category: 'joinery-interiors',
    categoryLabel: 'Joinery & Living',
    price: 14500,
    badge: 'Best Seller',
    rating: 5.0,
    reviewCount: 47,
    shortNote: 'Kiln-dried Grade-A Burmese teak architectural cladding',
    description:
      'CNC-profiled deep fluted solid Burma teak modules engineered for exterior sun-screen elevations (like Abdali 51 DHA Phase 8) and interior acoustic feature walls.',
    images: [
      '/src/assets/images/product_teak_joinery_1797526185871.jpg',
      '/catalog/joinery-fluted-teak.jpg',
      '/catalog/villa-courtyard-louver.jpg',
    ],
    variants: [
      { id: 'natural-teak-oil', label: 'Natural UV Teak Oil', swatchHex: '#9C6839' },
      { id: 'smoked-walnut', label: 'Smoked Espresso', swatchHex: '#4A3121' },
    ],
    specs: [
      { label: 'Module Size', value: '2400mm H × 300mm W × 38mm T' },
      { label: 'Moisture Content', value: 'Kiln-Dried 9% – 11%' },
      { label: 'Joinery', value: 'Tongue-and-Groove Concealed Clip' },
      { label: 'Coverage', value: '7.75 Sq. Ft. per Module' },
    ],
    featured: true,
    bestseller: true,
  },
  {
    id: 'rf-ji-02',
    slug: 'cantilever-steel-joinery-bracket',
    name: 'Cantilever Structural Steel Shelf & Louver Bracket',
    category: 'joinery-interiors',
    categoryLabel: 'Joinery & Living',
    price: 8900,
    badge: 'New',
    rating: 4.9,
    reviewCount: 22,
    shortNote: 'TIG-welded 8mm plate steel architectural bracket',
    description:
      'Fabricated in RedFox Karachi metalworks from heavy 8mm mild steel plate with precision gussets and matte textured epoxy coating for floating timber shelves and pergola beams.',
    images: [
      '/catalog/joinery-steel-bracket.jpg',
      '/src/assets/images/product_teak_joinery_1797526185871.jpg',
      '/catalog/villa-facade-cantilever.jpg',
    ],
    variants: [
      { id: 'matte-black', label: 'Textured Matte Black', swatchHex: '#181717' },
      { id: 'oxide-crimson', label: 'RedFox Oxide Primer', swatchHex: '#901C20' },
    ],
    specs: [
      { label: 'Plate Gauge', value: '8mm Laser-Cut Structural Steel' },
      { label: 'Pair Load Rating', value: '140 kg on Masonry / RCC' },
      { label: 'Fasteners', value: '4 × M10 Stainless Hex Anchors' },
      { label: 'Fabrication', value: 'Korangi Industrial Workshop' },
    ],
  },
  {
    id: 'rf-ji-03',
    slug: 'craftsman-live-edge-coffee-table',
    name: 'Craftsman Solid Slab Live-Edge Coffee Table',
    category: 'joinery-interiors',
    categoryLabel: 'Joinery & Living',
    price: 78500,
    oldPrice: 88000,
    badge: 'Sale',
    rating: 4.9,
    reviewCount: 16,
    shortNote: 'Single-cross-section timber trunk slab on hairpin steel',
    description:
      'Featured in our RedFox Craftsman Living Room collection. Hand-planed 75mm thick organic hardwood slab stabilized with matte polyurethane and set on powder-coated rod legs.',
    images: [
      '/assets/aistudio/625049827_18333544852301211_561411751990443230_n_2488e431.jpg',
      '/catalog/joinery-fluted-teak.jpg',
      '/catalog/joinery-steel-bracket.jpg',
    ],
    variants: [
      { id: 'bleached-oak', label: 'Washed Natural Grain', swatchHex: '#B9A489' },
      { id: 'warm-sheesham', label: 'Amber Sheesham', swatchHex: '#7A5032' },
    ],
    specs: [
      { label: 'Diameter', value: 'Approx. 950mm × 420mm H' },
      { label: 'Slab Thickness', value: '75mm Solid Kiln-Dried Trunk' },
      { label: 'Base', value: '12mm Forged Black Steel Hairpin' },
      { label: 'Delivery', value: 'White-Glove Karachi Delivery' },
    ],
    bestseller: true,
  },
  {
    id: 'rf-ji-04',
    slug: 'transitional-coastal-sofa-module',
    name: 'Transitional Deep-Linen Modular Sectional',
    category: 'joinery-interiors',
    categoryLabel: 'Joinery & Living',
    price: 245000,
    badge: 'New',
    rating: 5.0,
    reviewCount: 9,
    shortNote: 'Kiln-dried solid ash frame with stain-resistant Belgian linen',
    description:
      'From our signature Transitional Living Room line: generously proportioned feather-wrapped bench cushions upholstered in breathable high-rub Belgian linen on solid teak plinth feet.',
    images: [
      '/assets/aistudio/622592407_18065414954265063_4629993097693203826_n_df0be36d.jpg',
      '/catalog/joinery-fluted-teak.jpg',
      '/src/assets/images/hero_karachi_villa_1797526182689.jpg',
    ],
    variants: [
      { id: 'chalk-linen', label: 'Warm Chalk Linen', swatchHex: '#EDE7DC' },
      { id: 'indigo-slate', label: 'Coastal Slate', swatchHex: '#354860' },
    ],
    specs: [
      { label: 'Configuration', value: '3100mm × 2400mm L-Sectional' },
      { label: 'Frame', value: 'Solid Seasoned Ash & Teak' },
      { label: 'Cushion Core', value: '40-Density HR Foam + Down Wrap' },
      { label: 'Lead Time', value: '3 Weeks Custom Build in Karachi' },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Tariq Mahmood',
    role: 'Homeowner — Abdali 51 Residence',
    location: 'DHA Phase 8, Karachi',
    quote:
      'RedFox handled our entire 100 sq. yd. turnkey elevation and interior joinery. Switching to their solid brass concealed levers and Burma teak louvers cut site snagging down to zero.',
    projectMetric: 'Completed in 11 Months · 100% Turnkey',
  },
  {
    id: 't2',
    name: 'Sana Zuberi',
    role: 'Principal Interior Architect',
    location: 'Clifton Block 4, Karachi',
    quote:
      'Having a Karachi studio that stocks architectural travertine basins, PVD gunmetal mixers, and custom steel brackets under one roof saved our client three weeks of import delays.',
    projectMetric: '18 Custom Fixtures Delivered in 48 Hours',
  },
  {
    id: 't3',
    name: 'Kamran Siddiqui',
    role: 'Managing Director, Horizon Builders',
    location: 'Bahadurabad, Karachi',
    quote:
      'Their structural steel fabrication and hydraulic pivot hinges stand up to coastal humidity far better than off-the-shelf market imports. Consistently crisp detailing.',
    projectMetric: '4 Residential Projects Supplied',
  },
];

export const STUDIO_GALLERY = [
  {
    id: 'g1',
    image: '/assets/aistudio/625002875_1215632294040436_3550991210791481813_n_0dc40136.jpg',
    caption: 'Abdali 51 · DHA Phase 8 Turnkey Elevation',
    tag: 'Architecture & Contracting',
  },
  {
    id: 'g2',
    image: '/assets/aistudio/622592407_18065414954265063_4629993097693203826_n_df0be36d.jpg',
    caption: 'Transitional Living · Open-Plan Timber Ceiling',
    tag: 'Interior Styling',
  },
  {
    id: 'g3',
    image: '/assets/aistudio/625049827_18333544852301211_561411751990443230_n_2488e431.jpg',
    caption: 'Craftsman Lounge · Brass Chandelier & Slab Table',
    tag: 'Bespoke Furniture',
  },
  {
    id: 'g4',
    image: '/src/assets/images/hero_karachi_villa_1797526182689.jpg',
    caption: 'Twilight Courtyard · Travertine & Teak Louvers',
    tag: 'Design-Build Studio',
  },
];
