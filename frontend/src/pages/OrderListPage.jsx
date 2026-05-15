import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as orderService from '../services/orderService';
import Loading from '../components/Loading';
import Message from '../components/Message';
import {
  FaShoppingBag, FaEye, FaClock, FaCheckCircle,
  FaTruck, FaTimesCircle, FaSpinner, FaReceipt,
  FaCalendarAlt, FaBoxOpen
} from 'react-icons/fa';

const statusConfig = {
  pending:    { color: '#FFB627', icon: <FaClock />,       label: 'Pending' },
  processing: { color: '#118AB2', icon: <FaSpinner />,     label: 'Processing' },
  shipped:    { color: '#FF6B35', icon: <FaTruck />,       label: 'Shipped' },
  delivered:  { color: '#06D6A0', icon: <FaCheckCircle />, label: 'Delivered' },
  cancelled:  { color: '#EF476F', icon: <FaTimesCircle />, label: 'Cancelled' },
};

const OrderListPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="loading-container"><div className="loading-spinner-lg" /></div>;

  return (
    <div className="order-list-page">
      <div className="container">
        <div className="page-header">
          <h1><FaShoppingBag /> My Orders</h1>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''} found</p>
        </div>

        {error && <Message variant="error">{error}</Message>}

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><FaBoxOpen /></div>
            <h3>No orders yet</h3>
            <p>Looks like you haven't placed any orders.</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => {
              const status = statusConfig[order.status] || statusConfig.pending;
              return (
                <div key={order._id} className="order-card">
                  <div className="order-card-header">
                    <div>
                      <span className="order-card-id"><FaReceipt /> #{order._id?.slice(-8).toUpperCase()}</span>
                      <span className="order-card-date"><FaCalendarAlt /> {new Date(order.createdAt).toLocaleDateString('en-GB')}</span>
                    </div>
                    <span className="order-card-status" style={{ color: status.color, background: `${status.color}15` }}>
                      {status.icon} {status.label}
                    </span>
                  </div>

                  <div className="order-card-items">
                    {order.orderItems?.slice(0, 3).map((item) => (
                      <img key={item._id || item.product} src={item.image} alt={item.name} className="order-thumb" title={item.name} />
                    ))}
                    {order.orderItems?.length > 3 && (
                      <div className="order-thumb-more">+{order.orderItems.length - 3}</div>
                    )}
                  </div>

                  <div className="order-card-footer">
                    <div className="order-card-total">
                      <span>Total</span>
                      <strong>Rs. {order.totalPrice?.toLocaleString()}</strong>
                    </div>
                    <Link to={`/order/${order._id}`} className="btn btn-sm btn-outline-primary">
                      <FaEye /> View
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderListPage;
