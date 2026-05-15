import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { orderCreateStart, orderCreateSuccess, orderCreateFail } from '../store/slices/orderSlice';
import { clearCart } from '../store/slices/cartSlice';
import * as orderService from '../services/orderService';
import Loading from '../components/Loading';
import {
  FaCheckCircle, FaTruck, FaCreditCard, FaClipboardList,
  FaMapMarkerAlt, FaMoneyBillWave, FaShoppingCart, FaTag,
  FaChevronRight, FaArrowLeft, FaBoxOpen
} from 'react-icons/fa';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cartItems, shippingAddress, paymentMethod } = useSelector((state) => state.cart);
  const { loading, order, success } = useSelector((state) => state.order);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingPrice = itemsPrice >= 5000 ? 0 : 350;
  const taxPrice = Math.round(itemsPrice * 0.0);
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  useEffect(() => {
    if (success && order) {
      navigate(`/order/${order._id}`);
    }
  }, [success, order, navigate]);

  const placeOrderHandler = async () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    try {
      dispatch(orderCreateStart());
      const data = await orderService.createOrder({
        orderItems: cartItems.map((item) => ({
          product: item.product,
          name: item.name,
          quantity: item.quantity,
          image: item.image,
          price: item.price,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      });
      dispatch(orderCreateSuccess(data));
      dispatch(clearCart());
      toast.success('Order placed successfully!');
    } catch (err) {
      dispatch(orderCreateFail(err.response?.data?.message || err.message));
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
  };

  if (!shippingAddress?.fullName) {
    navigate('/shipping');
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Steps */}
        <div className="checkout-steps">
          <div className="checkout-step done">
            <div className="step-icon"><FaCheckCircle /></div>
            <span>Shipping</span>
          </div>
          <div className="step-divider active" />
          <div className="checkout-step done">
            <div className="step-icon"><FaCheckCircle /></div>
            <span>Payment</span>
          </div>
          <div className="step-divider active" />
          <div className="checkout-step active">
            <div className="step-icon"><FaClipboardList /></div>
            <span>Place Order</span>
          </div>
        </div>

        <div className="place-order-grid">
          {/* Left - Details */}
          <div className="place-order-details">
            {/* Shipping */}
            <div className="order-section-card">
              <div className="order-section-header">
                <FaTruck className="section-icon" />
                <h3>Shipping Address</h3>
                <Link to="/shipping" className="edit-link"><FaChevronRight /> Edit</Link>
              </div>
              <div className="order-section-body">
                <p><strong>{shippingAddress.fullName}</strong></p>
                <p><FaMapMarkerAlt /> {shippingAddress.address}, {shippingAddress.city} {shippingAddress.postalCode}</p>
                {shippingAddress.phone && <p><span>📞</span> {shippingAddress.phone}</p>}
                {shippingAddress.notes && <p className="notes-text">📝 {shippingAddress.notes}</p>}
              </div>
            </div>

            {/* Payment */}
            <div className="order-section-card">
              <div className="order-section-header">
                <FaCreditCard className="section-icon" />
                <h3>Payment Method</h3>
                <Link to="/payment" className="edit-link"><FaChevronRight /> Edit</Link>
              </div>
              <div className="order-section-body">
                <p><FaMoneyBillWave /> {paymentMethod}</p>
              </div>
            </div>

            {/* Order Items */}
            <div className="order-section-card">
              <div className="order-section-header">
                <FaBoxOpen className="section-icon" />
                <h3>Order Items ({cartItems.length})</h3>
              </div>
              <div className="order-items-list">
                {cartItems.map((item) => (
                  <div key={item.product} className="order-item-row">
                    <img src={item.image} alt={item.name} className="order-item-img" />
                    <div className="order-item-info">
                      <Link to={`/product/${item.product}`}>{item.name}</Link>
                      <span className="order-item-brand">{item.brand}</span>
                    </div>
                    <div className="order-item-price">
                      {item.quantity} × Rs. {item.price.toLocaleString()}
                      <strong> = Rs. {(item.quantity * item.price).toLocaleString()}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Summary */}
          <div className="order-summary-card">
            <h3><FaTag /> Order Summary</h3>
            <div className="summary-lines">
              <div className="summary-line">
                <span><FaShoppingCart /> Items</span>
                <span>Rs. {itemsPrice.toLocaleString()}</span>
              </div>
              <div className="summary-line">
                <span><FaTruck /> Shipping</span>
                <span style={{ color: shippingPrice === 0 ? 'var(--success)' : 'inherit' }}>
                  {shippingPrice === 0 ? 'FREE' : `Rs. ${shippingPrice.toLocaleString()}`}
                </span>
              </div>
              {shippingPrice === 0 && (
                <div className="free-shipping-note">🎉 You qualify for free shipping!</div>
              )}
              <div className="summary-total-line">
                <span>Total</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={placeOrderHandler}
              className="btn btn-primary btn-full"
              disabled={loading || cartItems.length === 0}
            >
              {loading ? <Loading /> : <><FaCheckCircle /> Place Order</>}
            </button>
            <Link to="/cart" className="back-to-cart">
              <FaArrowLeft /> Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
