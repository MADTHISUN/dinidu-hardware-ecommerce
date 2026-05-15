import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';

// Routes
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─── Helpers ────────────────────────────────────────────────────────────────
let passed = 0;
let failed = 0;

function log(label, ok, detail = '') {
  const mark = ok ? '✅' : '❌';
  console.log(`  ${mark} ${label}${detail ? ' — ' + detail : ''}`);
  ok ? passed++ : failed++;
}

async function req(method, path, body, token) {
  const url = `http://localhost:5099/api${path}`;
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  const json = await res.json().catch(() => ({}));
  return { status: res.status, body: json };
}

// ─── App setup (no real DB) ──────────────────────────────────────────────────
function buildApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use('/api/users',      userRoutes);
  app.use('/api/products',   productRoutes);
  app.use('/api/orders',     orderRoutes);
  app.use('/api/categories', categoryRoutes);
  app.get('/api/health', (_req, res) => res.json({ status: 'OK' }));
  app.use((err, _req, res, _next) => res.status(500).json({ message: err.message }));
  return app;
}

// ─── Main ────────────────────────────────────────────────────────────────────
async function run() {
  // 1. Start in-memory MongoDB
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  console.log('\n MongoDB in-memory started\n');

  // 2. Start express
  process.env.JWT_SECRET = 'test_secret';
  process.env.JWT_EXPIRE  = '1d';
  const server = buildApp().listen(5099);

  // ── Health ────────────────────────────────────────────────────────────────
  console.log('[ Health ]');
  {
    const r = await req('GET', '/health');
    log('GET /health → 200', r.status === 200, r.body.status);
  }

  // ── Auth: Register ────────────────────────────────────────────────────────
  console.log('\n[ Auth — Register ]');
  let userToken, adminToken;
  {
    const r = await req('POST', '/users/register', {
      name: 'John User', email: 'john@test.com', password: 'password123', phone: '0771234567'
    });
    log('Register new user → 201', r.status === 201, r.body.email);
    userToken = r.body.token;

    const dup = await req('POST', '/users/register', {
      name: 'John User', email: 'john@test.com', password: 'password123'
    });
    log('Duplicate email → 400', dup.status === 400, dup.body.message);
  }

  // ── Auth: Login ───────────────────────────────────────────────────────────
  console.log('\n[ Auth — Login ]');
  {
    const r = await req('POST', '/users/login', { email: 'john@test.com', password: 'password123' });
    log('Login with correct credentials → 200', r.status === 200, r.body.email);
    userToken = r.body.token;

    const bad = await req('POST', '/users/login', { email: 'john@test.com', password: 'wrong' });
    log('Login with wrong password → 401', bad.status === 401, bad.body.message);

    const noUser = await req('POST', '/users/login', { email: 'noone@test.com', password: 'x' });
    log('Login non-existent user → 401', noUser.status === 401);
  }

  // ── Create admin manually ─────────────────────────────────────────────────
  const User = (await import('./models/User.js')).default;
  const adminUser = await User.create({
    name: 'Admin', email: 'admin@test.com', password: 'admin123', role: 'admin'
  });
  const loginAdmin = await req('POST', '/users/login', { email: 'admin@test.com', password: 'admin123' });
  adminToken = loginAdmin.body.token;
  log('Admin login → 200', loginAdmin.status === 200, loginAdmin.body.role);

  // ── User Profile ──────────────────────────────────────────────────────────
  console.log('\n[ User Profile ]');
  {
    const r = await req('GET', '/users/profile', null, userToken);
    log('GET /profile (auth) → 200', r.status === 200, r.body.email);

    const noAuth = await req('GET', '/users/profile');
    log('GET /profile (no token) → 401', noAuth.status === 401);

    const upd = await req('PUT', '/users/profile', { name: 'John Updated' }, userToken);
    log('PUT /profile update name → 200', upd.status === 200, upd.body.name);
  }

  // ── Admin: Users ──────────────────────────────────────────────────────────
  console.log('\n[ Admin — Users ]');
  {
    const r = await req('GET', '/users', null, adminToken);
    log('GET /users (admin) → 200, returns array', r.status === 200 && Array.isArray(r.body), `count=${r.body.length}`);

    const forbidden = await req('GET', '/users', null, userToken);
    log('GET /users (non-admin) → 403', forbidden.status === 403);
  }

  // ── Categories ────────────────────────────────────────────────────────────
  console.log('\n[ Categories ]');
  let categoryId;
  {
    const create = await req('POST', '/categories', { name: 'Power Tools', description: 'Electric tools' }, adminToken);
    log('POST /categories (admin) → 201', create.status === 201, create.body.name);
    categoryId = create.body._id;

    const noAuth = await req('POST', '/categories', { name: 'Test' });
    log('POST /categories (no auth) → 401', noAuth.status === 401);

    const all = await req('GET', '/categories');
    log('GET /categories → 200, array', all.status === 200 && Array.isArray(all.body), `count=${all.body.length}`);

    const one = await req('GET', `/categories/${categoryId}`);
    log('GET /categories/:id → 200', one.status === 200, one.body.name);

    const slug = await req('GET', `/categories/slug/power-tools`);
    log('GET /categories/slug/:slug → 200', slug.status === 200, slug.body.slug);

    const upd = await req('PUT', `/categories/${categoryId}`, { description: 'Updated desc' }, adminToken);
    log('PUT /categories/:id (admin) → 200', upd.status === 200);

    const notFound = await req('GET', `/categories/000000000000000000000000`);
    log('GET /categories/:id (not found) → 404', notFound.status === 404);
  }

  // ── Products ──────────────────────────────────────────────────────────────
  console.log('\n[ Products ]');
  let productId;
  {
    const create = await req('POST', '/products', {
      name: 'Heavy Duty Drill',
      description: 'Professional cordless drill with 20V motor',
      price: 15000,
      category: 'Power Tools',
      brand: 'Bosch',
      stock: 50,
      sku: 'DRILL-001'
    }, adminToken);
    log('POST /products (admin) → 201', create.status === 201, create.body.name);
    productId = create.body._id;

    const feat = await req('POST', '/products', {
      name: 'Featured Hammer',
      description: 'Strong professional hammer',
      price: 3000,
      category: 'Hand Tools',
      brand: 'Stanley',
      stock: 100,
      isFeatured: true,
      sku: 'HAMMER-001'
    }, adminToken);
    log('POST featured product → 201', feat.status === 201);

    const noAuth = await req('POST', '/products', { name: 'x' });
    log('POST /products (no auth) → 401', noAuth.status === 401);

    const all = await req('GET', '/products');
    log('GET /products → 200, has products array', all.status === 200 && Array.isArray(all.body.products), `count=${all.body.total}`);

    const search = await req('GET', '/products?keyword=drill');
    log('GET /products?keyword=drill → 200', search.status === 200, `found=${search.body.total}`);

    const byCat = await req('GET', '/products?category=Power+Tools');
    log('GET /products?category=Power Tools → 200', byCat.status === 200, `found=${byCat.body.total}`);

    const one = await req('GET', `/products/${productId}`);
    log('GET /products/:id → 200', one.status === 200, one.body.name);

    const featured = await req('GET', '/products/featured');
    log('GET /products/featured → 200', featured.status === 200 && Array.isArray(featured.body), `count=${featured.body.length}`);

    const top = await req('GET', '/products/top');
    log('GET /products/top → 200', top.status === 200 && Array.isArray(top.body));

    const upd = await req('PUT', `/products/${productId}`, { price: 14000, stock: 45 }, adminToken);
    log('PUT /products/:id (admin) → 200', upd.status === 200, `price=${upd.body.price}`);

    const notFound = await req('GET', `/products/000000000000000000000000`);
    log('GET /products/:id (not found) → 404', notFound.status === 404);

    // Review
    const review = await req('POST', `/products/${productId}/reviews`, { rating: 5, comment: 'Excellent!' }, userToken);
    log('POST /products/:id/reviews → 201', review.status === 201, review.body.message);

    const dupReview = await req('POST', `/products/${productId}/reviews`, { rating: 4, comment: 'Good' }, userToken);
    log('Duplicate review → 400', dupReview.status === 400);
  }

  // ── Orders ────────────────────────────────────────────────────────────────
  console.log('\n[ Orders ]');
  let orderId;
  {
    const orderData = {
      orderItems: [{
        product: productId,
        name: 'Heavy Duty Drill',
        quantity: 2,
        image: 'https://example.com/drill.jpg',
        price: 14000
      }],
      shippingAddress: {
        street: '123 Main St',
        city: 'Colombo',
        state: 'Western',
        zipCode: '10001',
        country: 'Sri Lanka',
        phone: '0771234567'
      },
      paymentMethod: 'Cash on Delivery',
      taxPrice: 2800,
      shippingPrice: 500,
      totalPrice: 31300
    };

    const create = await req('POST', '/orders', orderData, userToken);
    log('POST /orders → 201', create.status === 201, `status=${create.body.status}`);
    orderId = create.body._id;

    const noAuth = await req('POST', '/orders', orderData);
    log('POST /orders (no auth) → 401', noAuth.status === 401);

    const empty = await req('POST', '/orders', { ...orderData, orderItems: [] }, userToken);
    log('POST /orders (empty items) → 400', empty.status === 400);

    const myOrders = await req('GET', '/orders/myorders', null, userToken);
    log('GET /orders/myorders → 200', myOrders.status === 200 && Array.isArray(myOrders.body), `count=${myOrders.body.length}`);

    const one = await req('GET', `/orders/${orderId}`, null, userToken);
    log('GET /orders/:id (owner) → 200', one.status === 200, `id=${one.body._id}`);

    const allOrders = await req('GET', '/orders', null, adminToken);
    log('GET /orders (admin) → 200', allOrders.status === 200 && Array.isArray(allOrders.body));

    const adminAccess = await req('GET', `/orders/${orderId}`, null, adminToken);
    log('GET /orders/:id (admin) → 200', adminAccess.status === 200);

    const deliver = await req('PUT', `/orders/${orderId}/deliver`, {}, adminToken);
    log('PUT /orders/:id/deliver (admin) → 200', deliver.status === 200, `isDelivered=${deliver.body.isDelivered}`);

    const statusUpd = await req('PUT', `/orders/${orderId}/status`, { status: 'Shipped' }, adminToken);
    log('PUT /orders/:id/status (admin) → 200', statusUpd.status === 200, `status=${statusUpd.body.status}`);
  }

  // ── Order: cancel flow ────────────────────────────────────────────────────
  console.log('\n[ Orders — Cancel ]');
  {
    const newOrder = await req('POST', '/orders', {
      orderItems: [{
        product: productId,
        name: 'Heavy Duty Drill',
        quantity: 1,
        image: 'https://example.com/drill.jpg',
        price: 14000
      }],
      shippingAddress: {
        street: '1 Test Rd', city: 'Kandy', state: 'Central',
        zipCode: '20000', country: 'Sri Lanka', phone: '0712345678'
      },
      paymentMethod: 'Bank Transfer',
      taxPrice: 1400,
      shippingPrice: 500,
      totalPrice: 15900
    }, userToken);
    const cancelId = newOrder.body._id;

    const cancel = await req('PUT', `/orders/${cancelId}/cancel`, {}, userToken);
    log('PUT /orders/:id/cancel (owner, Pending) → 200', cancel.status === 200, `status=${cancel.body.status}`);

    // Try cancelling already-cancelled order
    const again = await req('PUT', `/orders/${cancelId}/cancel`, {}, userToken);
    log('Cancel already-cancelled order → 400', again.status === 400);
  }

  // ── Delete (cleanup) ──────────────────────────────────────────────────────
  console.log('\n[ Cleanup — Delete ]');
  {
    const delCat = await req('DELETE', `/categories/${categoryId}`, null, adminToken);
    log('DELETE /categories/:id (admin) → 200', delCat.status === 200);

    const userId = (await req('GET', '/users/profile', null, userToken)).body._id;
    const delUser = await req('DELETE', `/users/${userId}`, null, adminToken);
    log('DELETE /users/:id (admin) → 200', delUser.status === 200);
  }

  // ── Summary ───────────────────────────────────────────────────────────────
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`  Total: ${passed + failed}  |  Passed: ${passed}  |  Failed: ${failed}`);
  console.log(`${'─'.repeat(50)}\n`);

  server.close();
  await mongoose.disconnect();
  await mongod.stop();

  process.exit(failed > 0 ? 1 : 0);
}

run().catch(err => { console.error(err); process.exit(1); });
