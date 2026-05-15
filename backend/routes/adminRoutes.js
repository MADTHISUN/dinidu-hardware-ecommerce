import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
router.get('/stats', protect, admin, async (req, res) => {
  try {
    const [orders, products, users] = await Promise.all([
      Order.find({}).populate('user', 'name email'),
      Product.find({}),
      User.find({}),
    ]);

    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled' && o.status !== 'cancelled')
      .reduce((sum, o) => sum + (o.totalPrice || 0), 0);

    const ordersByStatus = orders.reduce((acc, o) => {
      const s = (o.status || 'pending').toLowerCase();
      acc[s] = (acc[s] || 0) + 1;
      return acc;
    }, {});

    const lowStockProducts = products
      .filter((p) => p.stock <= 5)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 8)
      .map((p) => ({ _id: p._id, name: p.name, stock: p.stock, brand: p.brand, price: p.price }));

    // Revenue for last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    const revenueByDay = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayStr = d.toISOString().slice(0, 10);
      const dayRevenue = orders
        .filter((o) => {
          const od = new Date(o.createdAt).toISOString().slice(0, 10);
          return od === dayStr && o.status !== 'Cancelled' && o.status !== 'cancelled';
        })
        .reduce((sum, o) => sum + (o.totalPrice || 0), 0);
      revenueByDay.push({ date: dayStr, revenue: dayRevenue });
    }

    // Category breakdown
    const categoryRevenue = {};
    orders.forEach((o) => {
      if (o.status === 'Cancelled' || o.status === 'cancelled') return;
      (o.orderItems || []).forEach((item) => {
        const cat = item.category || 'Other';
        categoryRevenue[cat] = (categoryRevenue[cat] || 0) + (item.price * (item.quantity || 1));
      });
    });

    res.json({
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalUsers: users.length,
      activeProducts: products.filter((p) => p.isActive).length,
      outOfStock: products.filter((p) => p.stock === 0).length,
      lowStock: products.filter((p) => p.stock > 0 && p.stock <= 5).length,
      adminUsers: users.filter((u) => u.role === 'admin').length,
      ordersByStatus,
      lowStockProducts,
      revenueByDay,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @desc    Get all products (including inactive) for admin
// @route   GET /api/admin/products
// @access  Private/Admin
router.get('/products', protect, admin, async (req, res) => {
  try {
    const { search, category, stock } = req.query;
    const filter = {};
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { sku: { $regex: search, $options: 'i' } },
    ];
    if (category) filter.category = category;
    if (stock === 'out') filter.stock = 0;
    if (stock === 'low') filter.stock = { $gt: 0, $lte: 5 };

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
