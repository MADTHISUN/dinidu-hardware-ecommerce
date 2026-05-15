import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAdminStats } from '../../services/adminService';
import {
  FaMoneyBillWave, FaShoppingBag, FaBox, FaUsers,
  FaExclamationTriangle, FaCheckCircle, FaClock,
  FaTruck, FaTimesCircle, FaSpinner, FaArrowRight,
  FaChartBar, FaEye, FaShieldAlt, FaLayerGroup
} from 'react-icons/fa';

const STATUS_COLOR = {
  pending:    '#FFB627', processing: '#118AB2',
  shipped:    '#FF6B35', delivered:  '#06D6A0', cancelled: '#EF476F',
};
const STATUS_ICON = {
  pending: <FaClock />, processing: <FaSpinner />,
  shipped: <FaTruck />, delivered: <FaCheckCircle />, cancelled: <FaTimesCircle />,
};

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await getAdminStats();
      setStats(data);
    } catch (e) { setError(e.response?.data?.message || 'Failed to load stats'); }
    finally { setLoading(false); }
  };

  if (loading) return (
    <div className="adm-center">
      <div className="loading-spinner-lg" />
      <p style={{ marginTop: '1rem', color: 'var(--gray-500)' }}>Loading analytics…</p>
    </div>
  );
  if (error) return <div className="adm-center" style={{ color: 'var(--danger)' }}>{error}</div>;
  if (!stats) return null;

  const maxRevenue = Math.max(...(stats.revenueByDay || []).map(d => d.revenue), 1);
  const totalByStatus = Object.values(stats.ordersByStatus || {}).reduce((a, b) => a + b, 0) || 1;

  const topStats = [
    { label: 'Total Revenue',   value: `Rs. ${stats.totalRevenue?.toLocaleString()}`, icon: <FaMoneyBillWave />, color: '#06D6A0', bg: 'rgba(6,214,160,.12)',  sub: `${stats.totalOrders} orders` },
    { label: 'Total Orders',    value: stats.totalOrders,  icon: <FaShoppingBag />,  color: '#FF6B35', bg: 'rgba(255,107,53,.12)', sub: `${(stats.ordersByStatus?.pending||0)} pending` },
    { label: 'Products',        value: stats.totalProducts, icon: <FaBox />,          color: '#118AB2', bg: 'rgba(17,138,178,.12)', sub: `${stats.outOfStock} out of stock` },
    { label: 'Customers',       value: stats.totalUsers,   icon: <FaUsers />,         color: '#FFB627', bg: 'rgba(255,182,39,.12)', sub: `${stats.adminUsers} admins` },
    { label: 'Low Stock Items', value: stats.lowStock,     icon: <FaExclamationTriangle />, color: '#EF476F', bg: 'rgba(239,71,111,.12)', sub: 'Need restocking' },
    { label: 'Active Products', value: stats.activeProducts, icon: <FaCheckCircle />, color: '#06D6A0', bg: 'rgba(6,214,160,.12)', sub: 'Listed on site' },
  ];

  return (
    <div className="adm-body">
      {/* Stat cards */}
      <div className="adm-stats-grid">
        {topStats.map((s, i) => (
          <div key={i} className="adm-stat-card">
            <div className="adm-stat-icon" style={{ color: s.color, background: s.bg }}>{s.icon}</div>
            <div className="adm-stat-info">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
              <small>{s.sub}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="adm-grid-2">
        {/* Revenue chart */}
        <div className="adm-card">
          <div className="adm-card-header">
            <h3><FaChartBar /> Revenue — Last 7 Days</h3>
          </div>
          <div className="adm-bar-chart">
            {(stats.revenueByDay || []).map((d, i) => {
              const pct = maxRevenue > 0 ? (d.revenue / maxRevenue) * 100 : 0;
              const day = new Date(d.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' });
              return (
                <div key={i} className="adm-bar-col">
                  <div className="adm-bar-label-top">
                    {d.revenue > 0 && <span>Rs.{(d.revenue/1000).toFixed(1)}k</span>}
                  </div>
                  <div className="adm-bar-track">
                    <div className="adm-bar-fill" style={{ height: `${Math.max(pct, 2)}%` }} />
                  </div>
                  <div className="adm-bar-day">{day}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order status donut */}
        <div className="adm-card">
          <div className="adm-card-header">
            <h3><FaShoppingBag /> Orders by Status</h3>
          </div>
          <div className="adm-status-list">
            {Object.entries(stats.ordersByStatus || {}).map(([status, count]) => {
              const pct = Math.round((count / totalByStatus) * 100);
              const color = STATUS_COLOR[status] || '#94A3B8';
              return (
                <div key={status} className="adm-status-row">
                  <div className="adm-status-label">
                    <span style={{ color }}>{STATUS_ICON[status] || '●'}</span>
                    <span style={{ textTransform: 'capitalize' }}>{status}</span>
                  </div>
                  <div className="adm-status-bar-track">
                    <div className="adm-status-bar-fill" style={{ width: `${pct}%`, background: color }} />
                  </div>
                  <span className="adm-status-count">{count} <small>({pct}%)</small></span>
                </div>
              );
            })}
            {!Object.keys(stats.ordersByStatus || {}).length && (
              <p style={{ color: 'var(--gray-400)', textAlign: 'center', padding: '2rem' }}>No orders yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="adm-grid-2">
        {/* Low stock alert */}
        <div className="adm-card">
          <div className="adm-card-header">
            <h3><FaExclamationTriangle style={{ color: 'var(--danger)' }} /> Low Stock Alert</h3>
            <Link to="/admin/products" className="adm-view-all">View All <FaArrowRight /></Link>
          </div>
          {stats.lowStockProducts?.length === 0 ? (
            <div className="adm-empty"><FaCheckCircle style={{ color: 'var(--success)', fontSize: '2rem' }} /><p>All products well stocked!</p></div>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead><tr><th>Product</th><th>Brand</th><th>Stock</th><th>Price</th></tr></thead>
                <tbody>
                  {(stats.lowStockProducts || []).map(p => (
                    <tr key={p._id}>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.brand}</td>
                      <td>
                        <span className={`adm-badge ${p.stock === 0 ? 'danger' : 'warning'}`}>
                          {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                        </span>
                      </td>
                      <td>Rs. {p.price?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="adm-card">
          <div className="adm-card-header"><h3><FaShieldAlt /> Quick Actions</h3></div>
          <div className="adm-quick-actions">
            <Link to="/admin/products" className="adm-quick-btn" style={{ '--qa-color': '#FF6B35' }}>
              <FaBox /> Add New Product
            </Link>
            <Link to="/admin/orders" className="adm-quick-btn" style={{ '--qa-color': '#118AB2' }}>
              <FaShoppingBag /> View Pending Orders
            </Link>
            <Link to="/admin/users" className="adm-quick-btn" style={{ '--qa-color': '#06D6A0' }}>
              <FaUsers /> Manage Users
            </Link>
            <Link to="/admin/categories" className="adm-quick-btn" style={{ '--qa-color': '#FFB627' }}>
              <FaLayerGroup /> Manage Categories
            </Link>
            <Link to="/" className="adm-quick-btn" style={{ '--qa-color': '#8B5CF6' }}>
              <FaEye /> View Storefront
            </Link>
            <button className="adm-quick-btn" style={{ '--qa-color': '#EF476F', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', width: '100%', textAlign: 'left' }} onClick={fetchStats}>
              <FaSpinner /> Refresh Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
