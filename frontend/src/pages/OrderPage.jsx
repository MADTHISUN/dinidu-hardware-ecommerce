import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import * as orderService from '../services/orderService';
import Loading from '../components/Loading';
import Message from '../components/Message';
import {
  FaBoxOpen, FaTruck, FaCreditCard, FaMapMarkerAlt,
  FaCheckCircle, FaClock, FaTimesCircle, FaSpinner,
  FaPhoneAlt, FaShoppingBag, FaReceipt, FaBan
} from 'react-icons/fa';

const statusConfig = {
  pending:    { color: '#FFB627', bg: 'rgba(255,182,39,0.1)',   icon: <FaClock />,       label: 'Pending' },
  processing: { color: '#118AB2', bg: 'rgba(17,138,178,0.1)',  icon: <FaSpinner />,     label: 'Processing' },
  shipped:    { color: '#FF6B35', bg: 'rgba(255,107,53,0.1)',  icon: <FaTruck />,       label: 'Shipped' },
  delivered:  { color: '#06D6A0', bg: 'rgba(6,214,160,0.1)',   icon: <FaCheckCircle />, label: 'Delivered' },
  cancelled:  { color: '#EF476F', bg: 'rgba(239,71,111,0.1)',  icon: <FaTimesCircle />, label: 'Cancelled' },
};

const OrderPage = () => {
  const { id } = useParams();
  const { userInfo } = useSelector((state) => state.auth);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const data = await orderService.getOrderById(id);
      setOrder(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load order');
    } finally {
      setLoading(false);
    }
  };

  const cancelHandler = async () => {
    if (!window.confirm('Cancel this order?')) return;
    setCancelling(true);
    try {
      await orderService.cancelOrder(id);
      toast.success('Order cancelled');
      fetchOrder();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not cancel order');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <div className="loading-container"><div className="loading-spinner-lg" /></div>;
  if (error) return <div className="container"><Message variant="error">{error}</Message></div>;
  if (!order) return null;

  const status = statusConfig[order.status] || statusConfig.pending;

  return (
    <div className="order-page">
      <div className="container">
        <div className="order-page-header">
          <div>
            <h1><FaReceipt /> Order Details</h1>
            <p className="order-id-text">Order ID: <code>#{order._id?.slice(-8).toUpperCase()}</code></p>
          </div>
          <div className="order-status-badge" style={{ color: status.color, background: status.bg }}>
            {status.icon} {status.label}
          </div>
        </div>

        <div className="order-page-grid">
          <div className="order-left">
            {/* Items */}
            <div className="order-detail-card">
              <h3><FaBoxOpen /> Items Ordered</h3>
              {order.orderItems?.map((item) => (
                <div key={item._id || item.product} className="order-item-row">
                  <img src={item.image} alt={item.name} className="order-item-img" />
                  <div className="order-item-info">
                    <Link to={`/product/${item.product}`}>{item.name}</Link>
                  </div>
                  <div className="order-item-price">
                    {item.qty} × Rs. {item.price?.toLocaleString()}
                    <strong> = Rs. {(item.qty * item.price)?.toLocaleString()}</strong>
                  </div>
                </div>
              ))}
            </div>

            {/* Shipping */}
            <div className="order-detail-card">
              <h3><FaTruck /> Shipping Address</h3>
              <p><strong>{order.shippingAddress?.fullName}</strong></p>
              <p><FaMapMarkerAlt /> {order.shippingAddress?.address}, {order.shippingAddress?.city} {order.shippingAddress?.postalCode}</p>
              {order.shippingAddress?.phone && <p><FaPhoneAlt /> {order.shippingAddress.phone}</p>}
            </div>

            {/* Payment */}
            <div className="order-detail-card">
              <h3><FaCreditCard /> Payment</h3>
              <p>Method: <strong>{order.paymentMethod}</strong></p>
              <p>
                Status:{' '}
                {order.isPaid ? (
                  <span className="status-pill success"><FaCheckCircle /> Paid on {new Date(order.paidAt).toLocaleDateString()}</span>
                ) : (
                  <span className="status-pill pending"><FaClock /> Awaiting Payment</span>
                )}
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="order-right">
            <div className="order-summary-card">
              <h3><FaShoppingBag /> Order Summary</h3>
              <div className="summary-lines">
                <div className="summary-line">
                  <span>Items</span>
                  <span>Rs. {order.itemsPrice?.toLocaleString()}</span>
                </div>
                <div className="summary-line">
                  <span>Shipping</span>
                  <span style={{ color: order.shippingPrice === 0 ? 'var(--success)' : 'inherit' }}>
                    {order.shippingPrice === 0 ? 'FREE' : `Rs. ${order.shippingPrice?.toLocaleString()}`}
                  </span>
                </div>
                <div className="summary-total-line">
                  <span>Total</span>
                  <span>Rs. {order.totalPrice?.toLocaleString()}</span>
                </div>
              </div>

              <div className="order-date">
                Placed on: {new Date(order.createdAt).toLocaleDateString('en-GB', {
                  year: 'numeric', month: 'long', day: 'numeric'
                })}
              </div>

              {order.status === 'pending' && (
                <button
                  onClick={cancelHandler}
                  className="btn btn-danger btn-full"
                  disabled={cancelling}
                >
                  {cancelling ? <Loading /> : <><FaBan /> Cancel Order</>}
                </button>
              )}

              <Link to="/orders" className="back-to-cart" style={{ marginTop: '1rem' }}>
                ← Back to My Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
