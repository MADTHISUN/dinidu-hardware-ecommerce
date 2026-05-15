import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../store/slices/cartSlice';
import {
  FaTrash, FaShoppingCart, FaArrowLeft, FaLock,
  FaTruck, FaShieldAlt, FaUndo, FaTag, FaMinus, FaPlus,
} from 'react-icons/fa';

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);

  const removeFromCartHandler = (id) => dispatch(removeFromCart(id));

  const updateQty = (item, delta) => {
    const newQty = item.quantity + delta;
    if (newQty < 1 || newQty > Math.min(item.stock, 10)) return;
    dispatch(addToCart({ ...item, quantity: newQty }));
  };

  const total     = cartItems.reduce((a, i) => a + i.price * i.quantity, 0);
  const totalItems = cartItems.reduce((a, i) => a + i.quantity, 0);
  const shipping  = total >= 5000 ? 0 : 350;

  const checkoutHandler = () => navigate('/login?redirect=/shipping');

  /* ── Empty state ── */
  if (cartItems.length === 0) {
    return (
      <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
        <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}`}</style>

        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)', padding: '3rem 2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', animation: 'bounce 2s ease infinite', marginBottom: '1rem' }}>🛒</div>
          <h1 style={{ color: '#fff', fontSize: '2rem', fontWeight: 900, margin: '0 0 0.5rem' }}>Your Cart is Empty</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0 }}>Looks like you haven't added anything yet</p>
        </div>

        <div style={{ maxWidth: '480px', margin: '3rem auto', padding: '0 1.5rem', textAlign: 'center' }}>
          <Link to="/products" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            padding: '0.9rem 2rem', borderRadius: '14px',
            background: 'linear-gradient(135deg,#ff6b35,#f59e0b)',
            color: '#fff', fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
            boxShadow: '0 6px 20px rgba(255,107,53,0.35)',
          }}>
            <FaShoppingCart /> Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <style>{`
        .cp-item:hover { box-shadow: 0 6px 24px rgba(0,0,0,0.09) !important; }
        .cp-remove:hover { background: #fee2e2 !important; color: #ef4444 !important; }
        .cp-qty-btn:hover { background: #ff6b35 !important; color: #fff !important; border-color: #ff6b35 !important; }
        .cp-checkout:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(255,107,53,0.45) !important; }
        .cp-continue:hover { color: #ff6b35 !important; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)',
        padding: '2.5rem 2rem 3rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,53,0.2) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Link to="/products" className="cp-continue" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', fontWeight: 600,
            textDecoration: 'none', marginBottom: '1rem', transition: 'color 0.2s',
          }}>
            <FaArrowLeft /> Continue Shopping
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'linear-gradient(135deg,#ff6b35,#f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', color: '#fff', boxShadow: '0 6px 20px rgba(255,107,53,0.4)', flexShrink: 0 }}>
              <FaShoppingCart />
            </div>
            <div>
              <h1 style={{ color: '#fff', fontSize: 'clamp(1.6rem,4vw,2.25rem)', fontWeight: 900, margin: '0 0 0.2rem', letterSpacing: '-0.02em' }}>
                Shopping Cart
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.45)', margin: 0, fontSize: '0.9rem' }}>
                {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.75rem', alignItems: 'start' }}>

        {/* ── Cart Items ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Header row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: '1rem', padding: '0 1.25rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <span>Product</span>
            <span style={{ textAlign: 'center', minWidth: '100px' }}>Quantity</span>
            <span style={{ textAlign: 'right', minWidth: '90px' }}>Subtotal</span>
            <span style={{ minWidth: '36px' }} />
          </div>

          {cartItems.map((item, i) => (
            <div key={item.product} className="cp-item" style={{
              background: '#fff', borderRadius: '18px', border: '1.5px solid #e2e8f0',
              padding: '1.25rem', display: 'grid', gridTemplateColumns: '88px 1fr auto auto auto',
              gap: '1rem', alignItems: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              transition: 'box-shadow 0.2s',
              animation: `fadeUp 0.3s ease ${i * 0.06}s both`,
            }}>
              {/* Image */}
              <Link to={`/product/${item.product}`}>
                <img src={item.image} alt={item.name} style={{ width: '88px', height: '88px', objectFit: 'cover', borderRadius: '12px', display: 'block', background: '#f1f5f9' }} />
              </Link>

              {/* Details */}
              <div>
                <Link to={`/product/${item.product}`} style={{ textDecoration: 'none' }}>
                  <div style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.35rem', lineHeight: 1.4 }}>{item.name}</div>
                </Link>
                <div style={{ color: '#ff6b35', fontWeight: 800, fontSize: '0.9rem' }}>Rs. {item.price.toLocaleString()}</div>
                {item.stock <= 5 && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.4rem', padding: '0.2rem 0.6rem', borderRadius: '999px', background: '#fff7ed', border: '1px solid #fed7aa', color: '#ea580c', fontSize: '0.7rem', fontWeight: 700 }}>
                    Only {item.stock} left
                  </div>
                )}
              </div>

              {/* Quantity */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '10px', padding: '0.25rem' }}>
                <button className="cp-qty-btn" onClick={() => updateQty(item, -1)} style={{ width: '30px', height: '30px', border: '1.5px solid #e2e8f0', borderRadius: '8px', background: '#fff', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', fontSize: '0.75rem' }}>
                  <FaMinus />
                </button>
                <span style={{ minWidth: '28px', textAlign: 'center', fontWeight: 800, fontSize: '0.95rem', color: '#0f172a' }}>{item.quantity}</span>
                <button className="cp-qty-btn" onClick={() => updateQty(item, 1)} style={{ width: '30px', height: '30px', border: '1.5px solid #e2e8f0', borderRadius: '8px', background: '#fff', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', fontSize: '0.75rem' }}>
                  <FaPlus />
                </button>
              </div>

              {/* Subtotal */}
              <div style={{ textAlign: 'right', minWidth: '90px' }}>
                <div style={{ color: '#0f172a', fontWeight: 800, fontSize: '1rem' }}>Rs. {(item.price * item.quantity).toLocaleString()}</div>
              </div>

              {/* Remove */}
              <button className="cp-remove" onClick={() => removeFromCartHandler(item.product)} style={{
                width: '36px', height: '36px', borderRadius: '10px',
                border: '1.5px solid #e2e8f0', background: '#f8fafc',
                color: '#94a3b8', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '0.85rem', transition: 'all 0.2s', flexShrink: 0,
              }}>
                <FaTrash />
              </button>
            </div>
          ))}

          {/* Trust badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem', marginTop: '0.5rem' }}>
            {[
              { icon: <FaTruck />, label: 'Free Shipping', sub: 'On orders over Rs. 5,000', color: '#16a34a' },
              { icon: <FaShieldAlt />, label: 'Secure Checkout', sub: 'SSL encrypted payment', color: '#6366f1' },
              { icon: <FaUndo />, label: 'Easy Returns', sub: '30-day return policy', color: '#f59e0b' },
            ].map(({ icon, label, sub, color }) => (
              <div key={label} style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '14px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontSize: '0.9rem', flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#0f172a' }}>{label}</div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Order Summary ── */}
        <div style={{ position: 'sticky', top: '80px' }}>
          <div style={{ background: '#fff', borderRadius: '20px', border: '1.5px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg,#0f0c29,#302b63)', padding: '1.25rem 1.5rem' }}>
              <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '1.05rem', margin: 0 }}>Order Summary</h2>
            </div>

            <div style={{ padding: '1.5rem' }}>
              {/* Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#64748b' }}>
                  <span>Subtotal ({totalItems} items)</span>
                  <span style={{ fontWeight: 700, color: '#0f172a' }}>Rs. {total.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#64748b' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><FaTruck style={{ color: '#16a34a' }} /> Shipping</span>
                  {shipping === 0
                    ? <span style={{ fontWeight: 700, color: '#16a34a' }}>Free</span>
                    : <span style={{ fontWeight: 700, color: '#0f172a' }}>Rs. {shipping.toLocaleString()}</span>
                  }
                </div>
                {shipping > 0 && (
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.6rem 0.85rem', fontSize: '0.75rem', color: '#16a34a', fontWeight: 600 }}>
                    Add Rs. {(5000 - total).toLocaleString()} more for free shipping!
                  </div>
                )}
              </div>

              {/* Divider */}
              <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,#e2e8f0,transparent)', marginBottom: '1.25rem' }} />

              {/* Total */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>Total</span>
                <span style={{ fontWeight: 900, fontSize: '1.35rem', color: '#ff6b35' }}>Rs. {(total + shipping).toLocaleString()}</span>
              </div>

              {/* Coupon */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 0.85rem', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '10px' }}>
                  <FaTag style={{ color: '#94a3b8', fontSize: '0.8rem' }} />
                  <input placeholder="Coupon code" style={{ border: 'none', background: 'none', outline: 'none', fontSize: '0.85rem', color: '#0f172a', width: '100%' }} />
                </div>
                <button style={{ padding: '0.6rem 1rem', borderRadius: '10px', background: '#f1f5f9', border: '1.5px solid #e2e8f0', fontWeight: 700, fontSize: '0.82rem', color: '#64748b', cursor: 'pointer' }}>Apply</button>
              </div>

              {/* Checkout button */}
              <button onClick={checkoutHandler} className="cp-checkout" style={{
                width: '100%', padding: '1rem',
                background: 'linear-gradient(135deg,#ff6b35,#f59e0b)',
                border: 'none', borderRadius: '14px', color: '#fff',
                fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                boxShadow: '0 4px 16px rgba(255,107,53,0.35)',
                transition: 'all 0.2s',
              }}>
                <FaLock /> Proceed to Checkout
              </button>

              <div style={{ textAlign: 'center', marginTop: '0.85rem', color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                <FaShieldAlt /> Secured by SSL encryption
              </div>
            </div>
          </div>

          {/* Payment icons */}
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <div style={{ color: '#94a3b8', fontSize: '0.72rem', marginBottom: '0.5rem', fontWeight: 600 }}>ACCEPTED PAYMENTS</div>
            <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
              {['VISA', 'MC', 'PayHere', 'Cash'].map(p => (
                <span key={p} style={{ padding: '0.25rem 0.65rem', borderRadius: '6px', background: '#fff', border: '1.5px solid #e2e8f0', color: '#475569', fontSize: '0.7rem', fontWeight: 700 }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
