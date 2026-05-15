import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as orderService from '../../services/orderService';
import {
  FaShoppingBag, FaEye, FaClock, FaCheckCircle,
  FaTruck, FaTimesCircle, FaSpinner, FaSearch,
  FaSync, FaTimes, FaMoneyBillWave, FaCalendarAlt,
  FaFilter,
} from 'react-icons/fa';

const STATUS_OPTIONS = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const STATUS_CFG = {
  pending:    { color: '#FFB627', icon: <FaClock />,       label: 'Pending'    },
  processing: { color: '#118AB2', icon: <FaSpinner />,     label: 'Processing' },
  shipped:    { color: '#FF6B35', icon: <FaTruck />,       label: 'Shipped'    },
  delivered:  { color: '#06D6A0', icon: <FaCheckCircle />, label: 'Delivered'  },
  cancelled:  { color: '#EF476F', icon: <FaTimesCircle />, label: 'Cancelled'  },
};

export default function AdminOrders() {
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [statusTab, setStatusTab] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.getAllOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  const changeStatus = async (id, newStatus) => {
    setUpdatingId(id);
    const titleCaseStatus = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
    try {
      await orderService.updateOrderStatus(id, titleCaseStatus);
      toast.success(`Status updated to ${newStatus}`);
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status: newStatus } : o));
    } catch (e) { toast.error(e.response?.data?.message || 'Update failed'); }
    finally { setUpdatingId(null); }
  };

  const filtered = orders.filter(o => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      o._id?.toLowerCase().includes(q) ||
      o.user?.name?.toLowerCase().includes(q) ||
      o.user?.email?.toLowerCase().includes(q);
    const matchStatus = statusTab === 'all' || (o.status || 'pending').toLowerCase() === statusTab;
    return matchSearch && matchStatus;
  });

  return (
    <div className="adm-body">
      {/* Toolbar */}
      <div className="adm-toolbar">
        <div className="adm-search-box">
          <FaSearch />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by order ID or customer…"
            className="adm-search-input"
          />
          {search && <button onClick={() => setSearch('')} className="adm-clear-btn"><FaTimes /></button>}
        </div>
        <button onClick={fetchOrders} className="adm-icon-btn" title="Refresh"><FaSync /></button>
      </div>

      {/* Status tabs */}
      <div className="adm-tabs">
        {STATUS_OPTIONS.map(s => (
          <button
            key={s}
            className={`adm-tab ${statusTab === s ? 'active' : ''}`}
            onClick={() => setStatusTab(s)}
            style={statusTab === s && s !== 'all' ? { borderBottomColor: STATUS_CFG[s]?.color } : {}}
          >
            {s === 'all' ? <FaFilter /> : STATUS_CFG[s]?.icon}
            {s.charAt(0).toUpperCase() + s.slice(1)}
            <span className="adm-tab-count">
              {s === 'all' ? orders.length : orders.filter(o => (o.status||'pending').toLowerCase() === s).length}
            </span>
          </button>
        ))}
      </div>

      <p className="adm-count">{filtered.length} order{filtered.length !== 1 ? 's' : ''}</p>

      <div className="adm-card" style={{ padding: 0 }}>
        <div className="adm-table-wrap">
          {loading ? (
            <div className="adm-center"><div className="loading-spinner-lg" /></div>
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th><FaCalendarAlt /> Date</th>
                  <th>Customer</th>
                  <th><FaMoneyBillWave /> Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} className="adm-empty-cell">No orders found</td></tr>
                ) : filtered.map(order => {
                  const st = STATUS_CFG[(order.status || 'pending').toLowerCase()] || STATUS_CFG.pending;
                  return (
                    <tr key={order._id}>
                      <td><code className="adm-order-id">#{order._id?.slice(-8).toUpperCase()}</code></td>
                      <td>{new Date(order.createdAt).toLocaleDateString('en-GB')}</td>
                      <td>
                        <div>
                          <strong>{order.user?.name || 'Guest'}</strong>
                          <small style={{ display: 'block', color: 'var(--gray-400)' }}>{order.user?.email}</small>
                        </div>
                      </td>
                      <td><strong>Rs. {order.totalPrice?.toLocaleString()}</strong></td>
                      <td>
                        <span className={`adm-badge ${order.isPaid ? 'success' : 'warning'}`}>
                          {order.isPaid ? <><FaCheckCircle /> Paid</> : <><FaClock /> Unpaid</>}
                        </span>
                      </td>
                      <td>
                        <select
                          value={(order.status || 'pending').toLowerCase()}
                          onChange={e => changeStatus(order._id, e.target.value)}
                          className="adm-status-select"
                          style={{ color: st.color, borderColor: st.color + '44' }}
                          disabled={updatingId === order._id}
                        >
                          {Object.entries(STATUS_CFG).map(([k, v]) => (
                            <option key={k} value={k}>{v.label}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <Link to={`/order/${order._id}`} className="adm-btn edit" title="View order">
                          <FaEye />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
