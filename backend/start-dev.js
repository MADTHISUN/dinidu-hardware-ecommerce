/**
 * Dev start: replaces the Atlas URI with an in-memory MongoDB instance,
 * then seeds minimal data so the UI has something to show.
 */
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// ── Start in-memory Mongo ────────────────────────────────────────────────────
const mongod = await MongoMemoryServer.create();
await mongoose.connect(mongod.getUri());
console.log('✅ MongoDB in-memory connected');

// ── Seed data ────────────────────────────────────────────────────────────────
const User     = (await import('./models/User.js')).default;
const Product  = (await import('./models/Product.js')).default;
const Category = (await import('./models/Category.js')).default;

// Admin user
await User.create({
  name: 'Admin User',
  email: 'admin@dinidu.com',
  password: 'admin123',
  role: 'admin',
  phone: '0771234567'
});

// Regular user
await User.create({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  phone: '0712345678'
});

// Categories — use .save() so the pre-save slug hook fires
for (const c of [
  { name: 'Power Tools',        description: 'Electric and battery-powered tools' },
  { name: 'Hand Tools',         description: 'Manual hand tools' },
  { name: 'Safety Equipment',   description: 'Personal protective equipment' },
  { name: 'Building Materials', description: 'Construction materials' },
]) {
  await new Category(c).save();
}

// Products
const products = [
  {
    name: 'Bosch Professional Drill',
    description: 'Powerful 20V cordless drill with hammer function. Ideal for drilling through concrete, wood and metal. Includes 2 batteries and charger.',
    price: 18500,
    category: 'Power Tools',
    brand: 'Bosch',
    stock: 25,
    isFeatured: true,
    discount: 10,
    warranty: '2 years',
    sku: 'BOSCH-DRILL-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/3659/3659899.png', alt: 'Bosch Drill' }],
  },
  {
    name: 'Stanley Claw Hammer',
    description: 'Heavy-duty claw hammer with fibreglass handle. Perfect for framing and general construction work.',
    price: 2800,
    category: 'Hand Tools',
    brand: 'Stanley',
    stock: 80,
    isFeatured: true,
    warranty: '1 year',
    sku: 'STAN-HAMMER-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/2965/2965567.png', alt: 'Hammer' }],
  },
  {
    name: 'DeWalt Circular Saw',
    description: '7-1/4 in. 60V MAX circular saw with FLEXVOLT advantage. Delivers power and runtime of a corded saw.',
    price: 32000,
    category: 'Power Tools',
    brand: 'DeWalt',
    stock: 15,
    isFeatured: true,
    discount: 5,
    warranty: '3 years',
    sku: 'DEWALT-SAW-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/1791/1791961.png', alt: 'Circular Saw' }],
  },
  {
    name: 'Safety Helmet – Hard Hat',
    description: 'ANSI Z89.1 certified safety helmet. Adjustable ratchet suspension, lightweight and durable.',
    price: 1200,
    category: 'Safety Equipment',
    brand: 'MSA',
    stock: 120,
    isFeatured: false,
    warranty: '1 year',
    sku: 'MSA-HELMET-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/2965/2965503.png', alt: 'Hard Hat' }],
  },
  {
    name: 'Makita Angle Grinder',
    description: '4-1/2 in. 7.5A AC/DC variable speed angle grinder. Compact and lightweight for extended use.',
    price: 8900,
    category: 'Power Tools',
    brand: 'Makita',
    stock: 30,
    isFeatured: true,
    discount: 15,
    warranty: '1 year',
    sku: 'MAKI-GRIND-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/3659/3659935.png', alt: 'Angle Grinder' }],
  },
  {
    name: 'Tape Measure 5m',
    description: 'Magnetic tip 5-metre tape measure with hi-vis blade and belt clip. Easy to read metric and imperial.',
    price: 650,
    category: 'Hand Tools',
    brand: 'Stanley',
    stock: 200,
    isFeatured: false,
    warranty: '6 months',
    sku: 'STAN-TAPE-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/2965/2965521.png', alt: 'Tape Measure' }],
  },
  {
    name: 'Cement (50kg bag)',
    description: 'General purpose Portland cement OPC 53 grade. Suitable for all concrete and masonry work.',
    price: 1800,
    category: 'Building Materials',
    brand: 'Holcim',
    stock: 500,
    isFeatured: false,
    warranty: 'No warranty',
    sku: 'HOLCIM-CEM-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/2965/2965537.png', alt: 'Cement Bag' }],
  },
  {
    name: 'Safety Gloves (Pair)',
    description: 'Cut-resistant Level 5 safety gloves. Touchscreen compatible fingertips. One size fits most.',
    price: 450,
    category: 'Safety Equipment',
    brand: 'Honeywell',
    stock: 300,
    isFeatured: false,
    warranty: 'No warranty',
    sku: 'HON-GLOVES-001',
    images: [{ url: 'https://cdn-icons-png.flaticon.com/512/2965/2965512.png', alt: 'Safety Gloves' }],
  },
];

for (const p of products) {
  await new Product(p).save();
}

console.log(`✅ Seeded ${await User.countDocuments()} users, ${await Category.countDocuments()} categories, ${await Product.countDocuments()} products`);
console.log('   Demo accounts:  admin@dinidu.com / admin123   |   john@example.com / password123');

// ── Express app ──────────────────────────────────────────────────────────────
import userRoutes     from './routes/userRoutes.js';
import productRoutes  from './routes/productRoutes.js';
import orderRoutes    from './routes/orderRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import uploadRoutes   from './routes/uploadRoutes.js';

const app = express();

app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 1000 }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5175', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

app.use('/api/users',      userRoutes);
app.use('/api/products',   productRoutes);
app.use('/api/orders',     orderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/upload',     uploadRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'OK', message: 'Server is running' }));

app.use((err, _req, res, _next) => {
  res.status(res.statusCode === 200 ? 500 : res.statusCode).json({ message: err.message });
});
app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
});
