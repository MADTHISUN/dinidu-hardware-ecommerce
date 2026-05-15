import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Category from '../models/Category.js';
import connectDB from '../config/db.js';

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@dinidu.com',
    password: 'admin123',
    role: 'admin',
    phone: '+94 77 123 4567',
    address: {
      street: '123 Main Street',
      city: 'Colombo',
      state: 'Western',
      zipCode: '00100',
      country: 'Sri Lanka'
    }
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '+94 77 987 6543',
    address: {
      street: '456 Park Avenue',
      city: 'Kandy',
      state: 'Central',
      zipCode: '20000',
      country: 'Sri Lanka'
    }
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    phone: '+94 77 555 1234'
  },
  {
    name: 'Kamal Perera',
    email: 'kamal@example.com',
    password: 'password123',
    phone: '+94 71 234 5678'
  }
];

const categories = [
  {
    name: 'Power Tools',
    description: 'Electric and battery-powered tools for construction and DIY projects',
    icon: '🔧',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Hand Tools',
    description: 'Manual tools for various applications',
    icon: '🔨',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Electrical',
    description: 'Electrical supplies and equipment',
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1581092916357-01f5a8a7c81e?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Plumbing',
    description: 'Plumbing tools and supplies',
    icon: '🚿',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Paint & Supplies',
    description: 'Paint, brushes, and painting accessories',
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Safety Equipment',
    description: 'Personal protective equipment and safety gear',
    icon: '🦺',
    image: 'https://images.unsplash.com/photo-1578874691223-64558a3ca096?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Garden & Outdoor',
    description: 'Garden tools and outdoor equipment',
    icon: '🌿',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Hardware & Fasteners',
    description: 'Screws, bolts, nuts, and general hardware',
    icon: '🔩',
    image: 'https://images.unsplash.com/photo-1609429019995-8c40f49535a5?auto=format&fit=crop&w=600&q=80'
  }
];

const products = [
  // ─── POWER TOOLS ───────────────────────────────────────────────
  {
    name: 'Bosch Professional 18V Cordless Drill GSB 18V-55',
    description: 'High-performance 18V cordless combi drill with 2 × 2.0Ah batteries and fast charger. Features 2-speed gearbox, 13mm keyless chuck, LED work light, and electronic motor protection. Ideal for drilling in wood, metal, and masonry.',
    price: 18500,
    category: 'Power Tools',
    subcategory: 'Drills',
    brand: 'Bosch',
    stock: 22,
    images: [{ url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80', alt: 'Bosch 18V Cordless Drill' }],
    specifications: { 'Voltage': '18V', 'Chuck Size': '13mm', 'Max Torque': '55Nm', 'Battery Capacity': '2.0Ah', 'No-load Speed': '0–1900 RPM', 'Weight': '1.7kg' },
    weight: 1.7,
    warranty: '2 years manufacturer warranty',
    isFeatured: true,
    discount: 10,
    sku: 'BOSCH-GSB-18V-55'
  },
  {
    name: 'Makita 9" Angle Grinder 2000W GA9060',
    description: 'Heavy-duty 9-inch angle grinder with a powerful 2000W motor for demanding grinding and cutting tasks. Features a labyrinth construction to seal the motor from dust and debris. Includes side handle and wheel guard.',
    price: 24900,
    category: 'Power Tools',
    subcategory: 'Grinders',
    brand: 'Makita',
    stock: 14,
    images: [{ url: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=600&q=80', alt: 'Makita Angle Grinder' }],
    specifications: { 'Power': '2000W', 'Disc Size': '230mm', 'No-load Speed': '6600 RPM', 'Weight': '5.2kg', 'Voltage': '240V' },
    weight: 5.2,
    warranty: '1 year warranty',
    isFeatured: true,
    discount: 5,
    sku: 'MAKITA-GA9060'
  },
  {
    name: 'DeWalt 185mm Circular Saw DWE575',
    description: 'Lightweight circular saw with a powerful 1600W motor. 57° bevel capacity for angled cuts. Electric brake stops the blade quickly after trigger release. Magnesium shoe for maximum durability with minimum weight.',
    price: 22000,
    category: 'Power Tools',
    subcategory: 'Saws',
    brand: 'DeWalt',
    stock: 18,
    images: [{ url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80', alt: 'DeWalt Circular Saw' }],
    specifications: { 'Power': '1600W', 'Blade Size': '185mm', 'Max Depth (90°)': '65mm', 'Max Depth (45°)': '47mm', 'Weight': '3.8kg' },
    weight: 3.8,
    warranty: '3 years warranty',
    isFeatured: true,
    sku: 'DEWALT-DWE575'
  },
  {
    name: 'Bosch Jigsaw PST 900 PEL 620W',
    description: 'Variable-speed jigsaw with pendulum action for faster, more efficient cutting. Compatible with all T-shank blades. Integrated dust blower keeps cut line clear. Laser guide for precise cutting.',
    price: 13500,
    category: 'Power Tools',
    subcategory: 'Saws',
    brand: 'Bosch',
    stock: 20,
    images: [{ url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80', alt: 'Bosch Jigsaw' }],
    specifications: { 'Power': '620W', 'Max Stroke Rate': '3100 spm', 'Max Depth (Wood)': '90mm', 'Max Depth (Metal)': '8mm', 'Weight': '1.8kg' },
    weight: 1.8,
    warranty: '2 years warranty',
    isFeatured: false,
    sku: 'BOSCH-PST900PEL'
  },
  {
    name: 'Milwaukee M18 Fuel Impact Driver 18V',
    description: 'The most compact, powerful Milwaukee impact driver. POWERSTATE brushless motor delivers 200Nm of torque. REDLINK PLUS intelligence prevents damage from overloading. 4-Mode DRIVE CONTROL for enhanced performance.',
    price: 28000,
    category: 'Power Tools',
    subcategory: 'Impact Drivers',
    brand: 'Milwaukee',
    stock: 10,
    images: [{ url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80', alt: 'Milwaukee Impact Driver' }],
    specifications: { 'Voltage': '18V', 'Max Torque': '200Nm', 'Speed': '0–3400 RPM', 'Impacts/min': '0–3900', 'Weight': '1.1kg' },
    weight: 1.1,
    warranty: '5 years warranty',
    isFeatured: true,
    discount: 8,
    sku: 'MILW-M18FID2'
  },
  {
    name: 'Makita Random Orbit Sander BO5041',
    description: 'Professional 5-inch random orbit sander with a 300W motor. Variable speed control from 4000–12000 OPM. Ergonomic rubber grip for comfort. Large dust bag captures fine dust efficiently.',
    price: 9800,
    category: 'Power Tools',
    subcategory: 'Sanders',
    brand: 'Makita',
    stock: 25,
    images: [{ url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80', alt: 'Makita Random Orbit Sander' }],
    specifications: { 'Power': '300W', 'Orbit Diameter': '3mm', 'Pad Size': '125mm', 'Speed': '4000–12000 OPM', 'Weight': '1.5kg' },
    weight: 1.5,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'MAKITA-BO5041'
  },
  {
    name: 'Bosch Heat Gun GHG 20-63 2000W',
    description: 'Professional heat gun with 2000W output and LCD temperature display. Two airflow settings. Ideal for paint stripping, shrink-wrapping, bending plastic pipes, and thawing frozen pipes. Temperature range: 50°C–630°C.',
    price: 7500,
    category: 'Power Tools',
    subcategory: 'Heat Guns',
    brand: 'Bosch',
    stock: 30,
    images: [{ url: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=600&q=80', alt: 'Bosch Heat Gun' }],
    specifications: { 'Power': '2000W', 'Temp Range': '50–630°C', 'Airflow': '300/500 L/min', 'Weight': '0.7kg' },
    weight: 0.7,
    warranty: '2 years warranty',
    isFeatured: false,
    sku: 'BOSCH-GHG2063'
  },

  // ─── HAND TOOLS ────────────────────────────────────────────────
  {
    name: 'Stanley 200-Piece Mechanics Tool Set',
    description: 'Comprehensive mechanics tool set including 1/4", 3/8", and 1/2" drive sockets, combination wrenches, hex keys, screwdrivers, and pliers. All stored in a durable blow-moulded case.',
    price: 14500,
    category: 'Hand Tools',
    subcategory: 'Tool Sets',
    brand: 'Stanley',
    stock: 12,
    images: [{ url: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=600&q=80', alt: 'Stanley Tool Set' }],
    specifications: { 'Pieces': '200', 'Drive Sizes': '1/4", 3/8", 1/2"', 'Case Type': 'Blow-moulded', 'Material': 'Chrome Vanadium Steel' },
    weight: 9.5,
    warranty: 'Lifetime warranty',
    isFeatured: true,
    sku: 'STAN-MECH-200PC'
  },
  {
    name: 'Estwing 20oz Curved Claw Hammer',
    description: 'America\'s favourite hammer, made in the USA since 1923. One-piece steel construction eliminates loose or broken handles. Patented Shock Reduction Grip absorbs strikes for maximum comfort.',
    price: 4200,
    category: 'Hand Tools',
    subcategory: 'Hammers',
    brand: 'Estwing',
    stock: 40,
    images: [{ url: 'https://images.unsplash.com/photo-1540708572532-35ac4e18b699?auto=format&fit=crop&w=600&q=80', alt: 'Estwing Claw Hammer' }],
    specifications: { 'Weight': '20oz (566g)', 'Handle': 'Shock Reduction Grip', 'Head': 'Polished Steel', 'Total Length': '33cm' },
    weight: 0.6,
    warranty: 'Lifetime warranty',
    isFeatured: false,
    sku: 'ESTWING-E3-20C'
  },
  {
    name: 'Wera Screwdriver Set 15-Piece Kraftform',
    description: 'Premium German-made screwdriver set with Kraftform handles for comfort and torque. Includes slotted, Phillips, Pozidriv, and Torx variants. Black Point tip treatment for better grip in screws.',
    price: 6800,
    category: 'Hand Tools',
    subcategory: 'Screwdrivers',
    brand: 'Wera',
    stock: 28,
    images: [{ url: 'https://images.unsplash.com/photo-1609429019995-8c40f49535a5?auto=format&fit=crop&w=600&q=80', alt: 'Wera Screwdriver Set' }],
    specifications: { 'Pieces': '15', 'Types': 'Slotted, Phillips, PZ, Torx', 'Handle': 'Kraftform', 'Blade': 'Chrome Molybdenum Steel' },
    weight: 1.2,
    warranty: '2 years warranty',
    isFeatured: false,
    sku: 'WERA-KF-15PC'
  },
  {
    name: 'Knipex Pliers Set 3-Piece (180mm)',
    description: 'Professional German-made pliers set including combination pliers, long nose pliers, and diagonal cutter. Induction-hardened cutting edges stay sharp longer. Double-dipped plastic grips for insulation.',
    price: 8900,
    category: 'Hand Tools',
    subcategory: 'Pliers',
    brand: 'Knipex',
    stock: 18,
    images: [{ url: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80', alt: 'Knipex Pliers Set' }],
    specifications: { 'Pieces': '3', 'Sizes': '180mm each', 'Material': 'Special Tool Steel', 'Insulation': 'Double-dipped' },
    weight: 0.9,
    warranty: '2 years warranty',
    isFeatured: false,
    sku: 'KNIPEX-3PC-180'
  },
  {
    name: 'Stanley 8m FatMax Tape Measure',
    description: 'Industry-leading FatMax tape measure with BladeArmor coating for maximum blade life. Magnetic end hook for solo measuring. 3.5m standout — longest in its class. Metric/Imperial markings.',
    price: 2200,
    category: 'Hand Tools',
    subcategory: 'Measuring',
    brand: 'Stanley',
    stock: 60,
    images: [{ url: 'https://images.unsplash.com/photo-1526040652367-28756ef8be44?auto=format&fit=crop&w=600&q=80', alt: 'Stanley Tape Measure' }],
    specifications: { 'Length': '8m / 26ft', 'Width': '32mm', 'Standout': '3.5m', 'Coating': 'BladeArmor' },
    weight: 0.4,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'STAN-FATMAX-8M'
  },
  {
    name: 'Stanley 24" Spirit Level FATMAX',
    description: 'Professional aluminum spirit level with 3 vials (plumb, level, 45°). Milled edges for accuracy to ±0.5mm/m. Shock-resistant vial blocks. Dual reading vials for easy use at any position.',
    price: 3400,
    category: 'Hand Tools',
    subcategory: 'Levels',
    brand: 'Stanley',
    stock: 35,
    images: [{ url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80', alt: 'Stanley Spirit Level' }],
    specifications: { 'Length': '600mm (24")', 'Vials': '3', 'Accuracy': '±0.5mm/m', 'Material': 'Aluminium' },
    weight: 0.7,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'STAN-LEVEL-24IN'
  },
  {
    name: 'Bahco 12" Hacksaw with 5 Blades',
    description: 'Professional hacksaw with a die-cast aluminum frame and pistol-grip handle. Adjustable blade tension via wingnut. Comes with 5 bi-metal blades (24 TPI). Suitable for metal, plastic, and wood cutting.',
    price: 1800,
    category: 'Hand Tools',
    subcategory: 'Saws',
    brand: 'Bahco',
    stock: 45,
    images: [{ url: 'https://images.unsplash.com/photo-1586023492125-27272f1a9f49?auto=format&fit=crop&w=600&q=80', alt: 'Bahco Hacksaw' }],
    specifications: { 'Blade Length': '300mm (12")', 'Included Blades': '5 bi-metal', 'TPI': '24', 'Frame': 'Die-cast Aluminium' },
    weight: 0.5,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'BAHCO-HACK-300'
  },

  // ─── ELECTRICAL ────────────────────────────────────────────────
  {
    name: 'Fluke 117 True-RMS Multimeter',
    description: 'The Fluke 117 is designed for commercial building and electrician use. True-RMS for accurate measurements on non-linear loads. AutoVolt automatically selects AC/DC voltage. Large white LED backlight for use in dimly lit areas.',
    price: 32000,
    category: 'Electrical',
    subcategory: 'Measuring Instruments',
    brand: 'Fluke',
    stock: 8,
    images: [{ url: 'https://images.unsplash.com/photo-1563203369-26f3e09b6b0c?auto=format&fit=crop&w=600&q=80', alt: 'Fluke Multimeter' }],
    specifications: { 'Type': 'True-RMS', 'AC Voltage': '600V max', 'DC Voltage': '600V max', 'Current': '10A', 'Display': '6000 count' },
    weight: 0.4,
    warranty: '3 years warranty',
    isFeatured: true,
    sku: 'FLUKE-117'
  },
  {
    name: 'LED Work Light 100W Tripod Stand',
    description: 'High-intensity 100W LED work light with adjustable tripod stand (up to 2m). IP65 waterproof and dustproof rated. 9000 lumens — perfect for construction sites, workshops, and outdoor events. 360° rotation head.',
    price: 5800,
    category: 'Electrical',
    subcategory: 'Lighting',
    brand: 'Generic',
    stock: 35,
    images: [{ url: 'https://images.unsplash.com/photo-1581092916357-01f5a8a7c81e?auto=format&fit=crop&w=600&q=80', alt: 'LED Work Light Tripod' }],
    specifications: { 'Power': '100W', 'Lumens': '9000lm', 'IP Rating': 'IP65', 'Stand Height': 'up to 2m', 'Color Temp': '6500K' },
    weight: 4.5,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'LED-WORK-100W-T'
  },
  {
    name: 'Legrand 10m Heavy Duty Extension Cord 4-Socket',
    description: 'Heavy-duty extension cord with a 10-metre cable and 4 earthed sockets. 3-core 1.5mm² copper conductor for safe high-current use. Individual surge-protected switches on each socket.',
    price: 3900,
    category: 'Electrical',
    subcategory: 'Extension Cords',
    brand: 'Legrand',
    stock: 50,
    images: [{ url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80', alt: 'Extension Cord' }],
    specifications: { 'Length': '10m', 'Sockets': '4', 'Cable': '1.5mm² 3-core', 'Rating': '13A / 3120W', 'Protection': 'Surge' },
    weight: 1.8,
    warranty: '2 years warranty',
    isFeatured: false,
    sku: 'LEGR-EXT-10M-4S'
  },
  {
    name: 'Klein Tools Wire Stripper / Cutter 11-Gauge',
    description: 'Self-adjusting wire stripper for stripping 10–20 AWG solid and 12–22 AWG stranded wire. Precision-ground loop-stripping holes. Spring-loaded mechanism opens automatically after stripping.',
    price: 2600,
    category: 'Electrical',
    subcategory: 'Hand Tools',
    brand: 'Klein Tools',
    stock: 42,
    images: [{ url: 'https://images.unsplash.com/photo-1609429019995-8c40f49535a5?auto=format&fit=crop&w=600&q=80', alt: 'Wire Stripper' }],
    specifications: { 'Wire Range': '10–22 AWG', 'Type': 'Self-adjusting', 'Length': '19cm', 'Material': 'Steel' },
    weight: 0.2,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'KLEIN-11047'
  },

  // ─── PLUMBING ──────────────────────────────────────────────────
  {
    name: 'Ridgid 14" Heavy-Duty Pipe Wrench',
    description: 'The professional\'s choice for pipe work. Aluminium body is lighter than cast iron but equally tough. Self-cleaning threads never jam with pipe-fitting residue. I-beam handle provides maximum strength with minimum weight.',
    price: 4500,
    category: 'Plumbing',
    subcategory: 'Wrenches',
    brand: 'Ridgid',
    stock: 28,
    images: [{ url: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80', alt: 'Ridgid Pipe Wrench' }],
    specifications: { 'Length': '355mm (14")', 'Capacity': 'Up to 50mm pipe', 'Body': 'Aluminium', 'Jaw': 'Ductile Iron' },
    weight: 1.1,
    warranty: 'Lifetime warranty',
    isFeatured: false,
    sku: 'RIDGID-814'
  },
  {
    name: 'PVC Pipe Cutter 42mm (with Spare Blade)',
    description: 'Ratchet-action pipe cutter for clean, square cuts on PVC and CPVC pipes up to 42mm diameter. Ergonomic soft-grip handle. Includes one spare blade. Safety lock for storage.',
    price: 1200,
    category: 'Plumbing',
    subcategory: 'Cutting Tools',
    brand: 'Generic',
    stock: 55,
    images: [{ url: 'https://images.unsplash.com/photo-1586023492125-27272f1a9f49?auto=format&fit=crop&w=600&q=80', alt: 'PVC Pipe Cutter' }],
    specifications: { 'Max Diameter': '42mm', 'Action': 'Ratchet', 'Blade': 'Stainless Steel', 'Handle': 'Soft-grip' },
    weight: 0.3,
    warranty: '6 months warranty',
    isFeatured: false,
    sku: 'PVC-CUT-42-R'
  },
  {
    name: 'PTFE Thread Seal Tape 10-Pack (12mm)',
    description: 'Premium PTFE thread seal tape (plumber\'s tape) for leak-free pipe connections. Pack of 10 rolls, each 12mm × 12m. Compatible with water, gas, and chemical lines. Temperature rated –200°C to +260°C.',
    price: 650,
    category: 'Plumbing',
    subcategory: 'Sealing',
    brand: 'Generic',
    stock: 200,
    images: [{ url: 'https://images.unsplash.com/photo-1526040652367-28756ef8be44?auto=format&fit=crop&w=600&q=80', alt: 'PTFE Tape Pack' }],
    specifications: { 'Width': '12mm', 'Length': '12m per roll', 'Rolls': '10', 'Material': 'PTFE', 'Temp Range': '-200°C to +260°C' },
    weight: 0.2,
    warranty: 'No warranty',
    isFeatured: false,
    sku: 'PTFE-12MM-10PK'
  },

  // ─── PAINT & SUPPLIES ──────────────────────────────────────────
  {
    name: 'Nippon WeatherBond Exterior Paint 5L — Brilliant White',
    description: 'Premium weather-resistant exterior emulsion paint. Provides excellent coverage (35–40 sqm per can), alkali resistance, and protection against UV rays, rain, and fungal growth. Low-VOC, low odour formula.',
    price: 5200,
    category: 'Paint & Supplies',
    subcategory: 'Exterior Paint',
    brand: 'Nippon Paint',
    stock: 48,
    images: [{ url: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=600&q=80', alt: 'Nippon Exterior Paint' }],
    specifications: { 'Volume': '5L', 'Coverage': '35–40 sqm', 'Finish': 'Matt', 'Drying Time': '30 min', 'Coats Required': '2' },
    weight: 6.2,
    warranty: '5 years paint warranty',
    isFeatured: true,
    discount: 5,
    sku: 'NIPPON-WB-5L-WHT'
  },
  {
    name: '9" Paint Roller Set with Frame, Tray & 3 Sleeves',
    description: 'Professional 9-inch roller kit including aluminium frame, plastic tray with ribbed well, and 3 medium-pile polyester sleeves. Suitable for emulsion and gloss paints on walls and ceilings.',
    price: 1650,
    category: 'Paint & Supplies',
    subcategory: 'Rollers & Accessories',
    brand: 'Generic',
    stock: 70,
    images: [{ url: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=600&q=80', alt: 'Paint Roller Set' }],
    specifications: { 'Width': '9" (230mm)', 'Sleeves': '3 included', 'Pile': 'Medium (12mm)', 'Frame': 'Aluminium', 'Tray': 'Plastic' },
    weight: 0.5,
    warranty: 'No warranty',
    isFeatured: false,
    sku: 'ROLLER-SET-9IN'
  },
  {
    name: 'Purdy 10-Piece Paintbrush Set (Soft Bristle)',
    description: 'Professional-quality brush set with 10 sizes from ½" to 4". Nylon/polyester bristles hold more paint and release it evenly. Ergonomic short-handled stain-resistant handles. Suitable for oil and water-based paints.',
    price: 2900,
    category: 'Paint & Supplies',
    subcategory: 'Brushes',
    brand: 'Purdy',
    stock: 40,
    images: [{ url: 'https://images.unsplash.com/photo-1578874691223-64558a3ca096?auto=format&fit=crop&w=600&q=80', alt: 'Purdy Paintbrush Set' }],
    specifications: { 'Pieces': '10', 'Sizes': '½" to 4"', 'Bristle': 'Nylon/Polyester', 'Handle': 'Stain-resistant wood' },
    weight: 0.4,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'PURDY-BRUSH-10PC'
  },

  // ─── SAFETY EQUIPMENT ──────────────────────────────────────────
  {
    name: '3M SecureFit Safety Helmet (Vented)',
    description: 'Lightweight vented hard hat with 3M SecureFit pressure-diffusion technology for a comfortable, secure fit without manual adjustment. ABS shell meets ANSI/ISEA Z89.1 and EN 397 standards. Integrated ratchet suspension.',
    price: 1850,
    category: 'Safety Equipment',
    subcategory: 'Head Protection',
    brand: '3M',
    stock: 60,
    images: [{ url: 'https://images.unsplash.com/photo-1578874691223-64558a3ca096?auto=format&fit=crop&w=600&q=80', alt: '3M Safety Helmet' }],
    specifications: { 'Shell': 'ABS Plastic', 'Suspension': '6-point ratchet', 'Ventilation': 'Yes', 'Standards': 'ANSI Z89.1 / EN 397' },
    weight: 0.38,
    warranty: '2 years warranty',
    isFeatured: false,
    sku: '3M-HELMET-SF'
  },
  {
    name: 'Mechanix Wear M-Pact Cut-Resistant Gloves (L)',
    description: 'Level-D cut-resistant work gloves with thermoplastic rubber knuckle guard. Synthetic leather palm for durability. Anatomical design reduces fatigue during extended use. Machine washable.',
    price: 1400,
    category: 'Safety Equipment',
    subcategory: 'Hand Protection',
    brand: 'Mechanix Wear',
    stock: 80,
    images: [{ url: 'https://images.unsplash.com/photo-1606760227872-4d65be4d3702?auto=format&fit=crop&w=600&q=80', alt: 'Cut-Resistant Work Gloves' }],
    specifications: { 'Cut Level': 'ANSI Level D', 'Palm': 'Synthetic Leather', 'Knuckle': 'TPR Guard', 'Sizes': 'S / M / L / XL' },
    weight: 0.15,
    warranty: '6 months warranty',
    isFeatured: false,
    sku: 'MECH-MPACT-CUT-L'
  },
  {
    name: 'Bolle Tracker II Safety Goggles Anti-Fog',
    description: 'Wide-vision safety goggles with anti-scratch and Platinum anti-fog coating. Provides 99.9% UVA/B/C protection. Flexible PVC frame fits over prescription glasses. Meets EN166 and ANSI Z87.1 standards.',
    price: 980,
    category: 'Safety Equipment',
    subcategory: 'Eye Protection',
    brand: 'Bollé Safety',
    stock: 75,
    images: [{ url: 'https://images.unsplash.com/photo-1578874691223-64558a3ca096?auto=format&fit=crop&w=600&q=80', alt: 'Safety Goggles' }],
    specifications: { 'Lens': 'Polycarbonate', 'Coating': 'Anti-scratch + Anti-fog', 'UV Protection': '99.9%', 'Standard': 'EN166 / ANSI Z87.1' },
    weight: 0.1,
    warranty: '1 year warranty',
    isFeatured: false,
    sku: 'BOLLE-TRACK2-AF'
  },
  {
    name: 'HiViz Class-2 Reflective Safety Vest (XL)',
    description: 'High-visibility safety vest with two horizontal and two diagonal reflective strips meeting EN 20471 Class 2 standard. Bright orange mesh fabric for maximum breathability. Zip closure front, adjustable side panels.',
    price: 750,
    category: 'Safety Equipment',
    subcategory: 'High-Visibility',
    brand: 'Generic',
    stock: 100,
    images: [{ url: 'https://images.unsplash.com/photo-1606760227872-4d65be4d3702?auto=format&fit=crop&w=600&q=80', alt: 'High-Vis Safety Vest' }],
    specifications: { 'Class': 'EN 20471 Class 2', 'Color': 'Orange', 'Closure': 'Zip', 'Fabric': 'Mesh Polyester', 'Sizes': 'S–3XL' },
    weight: 0.2,
    warranty: 'No warranty',
    isFeatured: false,
    sku: 'HIVIZ-VEST-CL2-XL'
  },

  // ─── GARDEN & OUTDOOR ──────────────────────────────────────────
  {
    name: 'Felco No.2 Classic Pruning Shears',
    description: 'The world\'s most popular pruning shears. Swiss-made with a forged aluminium alloy handle and hardened steel blade. Sap groove prevents blade from sticking. All parts replaceable. Cuts branches up to 25mm diameter.',
    price: 5600,
    category: 'Garden & Outdoor',
    subcategory: 'Pruning',
    brand: 'Felco',
    stock: 20,
    images: [{ url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80', alt: 'Felco Pruning Shears' }],
    specifications: { 'Max Cut': '25mm', 'Blade': 'Hardened Steel', 'Handle': 'Forged Aluminium', 'Weight': '220g', 'Made In': 'Switzerland' },
    weight: 0.22,
    warranty: 'Lifetime warranty',
    isFeatured: false,
    discount: 5,
    sku: 'FELCO-2'
  },

  // ─── HARDWARE & FASTENERS ──────────────────────────────────────
  {
    name: '700-Piece Screw Assortment Kit (Wood Screws)',
    description: 'Comprehensive wood screw assortment in a compartmentalized organizer box. Includes countersunk, pan-head, and drywall screws in sizes M3–M6 from 10mm to 80mm length. All zinc-plated for corrosion resistance.',
    price: 3200,
    category: 'Hardware & Fasteners',
    subcategory: 'Screws',
    brand: 'Generic',
    stock: 65,
    images: [{ url: 'https://images.unsplash.com/photo-1609429019995-8c40f49535a5?auto=format&fit=crop&w=600&q=80', alt: 'Screw Assortment Kit' }],
    specifications: { 'Pieces': '700', 'Sizes': 'M3–M6, 10–80mm', 'Types': 'Countersunk, Pan, Drywall', 'Finish': 'Zinc-plated', 'Box': 'Compartmentalized organizer' },
    weight: 1.8,
    warranty: 'No warranty',
    isFeatured: false,
    sku: 'SCREW-AST-700'
  },
  {
    name: '400-Piece Bolt, Nut & Washer Assortment (Stainless)',
    description: 'Stainless steel A2 fastener assortment with hex bolts, hex nuts, flat washers, and spring washers. Sizes M4–M10. Stored in a heavy-duty divided organizer case. Ideal for automotive, marine, and general mechanical work.',
    price: 4800,
    category: 'Hardware & Fasteners',
    subcategory: 'Bolts & Nuts',
    brand: 'Generic',
    stock: 45,
    images: [{ url: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=600&q=80', alt: 'Bolt Nut Washer Assortment' }],
    specifications: { 'Pieces': '400', 'Sizes': 'M4–M10', 'Material': 'Stainless Steel A2', 'Includes': 'Bolts, Nuts, Flat & Spring Washers', 'Case': 'Divided organizer' },
    weight: 2.4,
    warranty: 'No warranty',
    isFeatured: false,
    sku: 'BOLT-AST-400-SS'
  },
  {
    name: 'Building Materials: 40kg Grey Portland Cement',
    description: 'General Purpose Portland Cement (OPC 42.5N) suitable for concrete, mortar, plaster, and render. Conforms to SLS 107 / BS EN 197-1. Packaged in a moisture-resistant 40kg paper bag.',
    price: 1950,
    category: 'Building Materials',
    subcategory: 'Cement',
    brand: 'Lanka Cement',
    stock: 120,
    images: [{ url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80', alt: 'Portland Cement Bag' }],
    specifications: { 'Weight': '40kg', 'Grade': 'OPC 42.5N', 'Standard': 'SLS 107 / BS EN 197-1', 'Color': 'Grey', 'Setting Time': '45 min initial' },
    weight: 40,
    warranty: 'No warranty',
    isFeatured: false,
    sku: 'CEMENT-OPC-40KG'
  }
];

const importData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!'.red.inverse);

    const createdUsers = [];
    for (const u of users) {
      createdUsers.push(await new User(u).save());
    }
    console.log('Users Seeded!'.green.inverse);

    const createdCategories = [];
    for (const c of categories) {
      createdCategories.push(await new Category(c).save());
    }
    console.log('Categories Seeded!'.green.inverse);

    const createdProducts = [];
    for (const p of products) {
      createdProducts.push(await new Product(p).save());
    }
    console.log(`Products Seeded! (${createdProducts.length} products)`.green.inverse);

    console.log('Data Imported Successfully!'.green.inverse);
    console.log('\nAdmin Credentials:'.cyan.bold);
    console.log('Email: admin@dinidu.com'.cyan);
    console.log('Password: admin123'.cyan);

    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
