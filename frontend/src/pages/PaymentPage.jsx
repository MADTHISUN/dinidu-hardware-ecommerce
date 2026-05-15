import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePaymentMethod } from '../store/slices/cartSlice';
import {
  FaTruck, FaCreditCard, FaClipboardList, FaLock,
  FaShieldAlt, FaCheckCircle, FaMoneyBillWave, FaUniversity,
  FaMobileAlt, FaEye, FaEyeSlash,
} from 'react-icons/fa';

const STEPS = [
  { label: 'Shipping',    icon: <FaTruck />,        done: true  },
  { label: 'Payment',     icon: <FaCreditCard />,   active: true },
  { label: 'Place Order', icon: <FaClipboardList />, done: false },
];

const CARD_LOGOS = {
  visa:   { label: 'VISA',  bg: '#1a1f71', color: '#fff',   text: 'VISA' },
  mc:     { label: 'MC',    bg: '#eb001b', color: '#fff',   text: 'MC'   },
  amex:   { label: 'AMEX', bg: '#007bc1', color: '#fff',   text: 'AMEX' },
};

const CardLogo = ({ type }) => {
  const l = CARD_LOGOS[type];
  return (
    <span style={{ padding: '0.15rem 0.45rem', borderRadius: '4px', background: l.bg, color: l.color, fontSize: '0.6rem', fontWeight: 900, letterSpacing: '0.04em' }}>{l.text}</span>
  );
};

const PAYMENT_OPTIONS = [
  {
    id: 'Card',
    label: 'Credit / Debit Card',
    logos: ['visa', 'mc', 'amex'],
    extra: '+2',
    available: true,
    icon: <FaCreditCard />,
  },
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery',
    sub: 'Pay when your order arrives',
    logos: [],
    cashIcon: '💵',
    available: true,
    icon: <FaMoneyBillWave />,
  },
  {
    id: 'Bank Transfer',
    label: 'Bank Transfer — PayHere',
    logos: ['visa', 'mc'],
    extra: '+2',
    available: true,
    icon: <FaUniversity />,
  },
  {
    id: 'Mobile',
    label: 'Mobile Payment (eZ Cash / mCash)',
    logos: [],
    mobileIcon: '📱',
    available: true,
    icon: <FaMobileAlt />,
  },
];

const inputStyle = (focused) => ({
  width: '100%', padding: '0.85rem 1rem',
  border: `1.5px solid ${focused ? '#ff6b35' : '#e2e8f0'}`,
  borderRadius: '10px', fontSize: '0.9rem', color: '#0f172a',
  background: '#fff', outline: 'none', boxSizing: 'border-box',
  transition: 'border-color 0.2s',
  boxShadow: focused ? '0 0 0 3px rgba(255,107,53,0.12)' : 'none',
});

const PaymentPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { paymentMethod } = useSelector((s) => s.cart);

  const [selected, setSelected]   = useState(paymentMethod || 'Cash on Delivery');
  const [cardNum, setCardNum]     = useState('');
  const [expiry, setExpiry]       = useState('');
  const [cvv, setCvv]             = useState('');
  const [cardName, setCardName]   = useState('');
  const [billSame, setBillSame]   = useState(true);
  const [showCvv, setShowCvv]     = useState(false);
  const [focused, setFocused]     = useState('');

  const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExp  = (v) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0,2) + ' / ' + d.slice(2) : d; };

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(selected));
    navigate('/placeorder');
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <style>{`
        .pp-radio:hover { border-color: #ff6b35 !important; background: #fff7f5 !important; }
        .pp-radio.active { border-color: #ff6b35 !important; background: #fff7f5 !important; }
        .pp-paybtn:hover { opacity: 0.92; transform: translateY(-1px); }
        @keyframes expandIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Gradient header */}
      <div style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)', padding: '2rem 2rem 3.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,53,0.2) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Steps */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '1.5rem' }}>
            {STEPS.map((step, i) => (
              <div key={step.label} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%',
                    background: step.done ? 'linear-gradient(135deg,#16a34a,#22c55e)' : step.active ? 'linear-gradient(135deg,#ff6b35,#f59e0b)' : 'rgba(255,255,255,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '0.9rem',
                    boxShadow: step.active ? '0 4px 14px rgba(255,107,53,0.5)' : step.done ? '0 4px 14px rgba(22,163,74,0.4)' : 'none',
                  }}>
                    {step.done ? <FaCheckCircle /> : step.icon}
                  </div>
                  <span style={{ color: step.active ? '#fff' : step.done ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.4)', fontSize: '0.72rem', fontWeight: 700, whiteSpace: 'nowrap' }}>{step.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{ width: '80px', height: '2px', background: STEPS[i+1].done || STEPS[i+1].active ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.15)', margin: '0 0.5rem', marginBottom: '1.4rem' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '-1.5rem auto 2rem', padding: '0 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>

          {/* ── Left: Payment form ── */}
          <form onSubmit={submitHandler}>
            <div style={{ background: '#fff', borderRadius: '20px', border: '1.5px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              {/* Header */}
              <div style={{ padding: '1.5rem 1.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <h2 style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.2rem', margin: '0 0 0.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <FaLock style={{ color: '#ff6b35', fontSize: '1rem' }} /> Payment
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: 0 }}>All transactions are secure and encrypted.</p>
              </div>

              {/* Options */}
              <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0' }}>
                {PAYMENT_OPTIONS.map((opt, idx) => {
                  const isSelected = selected === opt.id;
                  const isFirst = idx === 0;
                  const isLast = idx === PAYMENT_OPTIONS.length - 1;
                  return (
                    <div key={opt.id}>
                      <div
                        className={`pp-radio${isSelected ? ' active' : ''}`}
                        onClick={() => setSelected(opt.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.85rem',
                          padding: '0.9rem 1rem', cursor: 'pointer',
                          border: `1.5px solid ${isSelected ? '#ff6b35' : '#e2e8f0'}`,
                          background: isSelected ? '#fff7f5' : '#fff',
                          borderRadius: isFirst ? '12px 12px 0 0' : isLast && !isSelected ? '0 0 12px 12px' : '0',
                          borderTopWidth: idx === 0 ? '1.5px' : '0',
                          transition: 'all 0.15s',
                        }}
                      >
                        {/* Radio circle */}
                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${isSelected ? '#ff6b35' : '#cbd5e1'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.15s' }}>
                          {isSelected && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff6b35' }} />}
                        </div>

                        {/* Label */}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{opt.label}</div>
                          {opt.sub && <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{opt.sub}</div>}
                        </div>

                        {/* Logos */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          {opt.logos.map(l => <CardLogo key={l} type={l} />)}
                          {opt.extra && <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>{opt.extra}</span>}
                          {opt.cashIcon && <span style={{ fontSize: '1.2rem' }}>{opt.cashIcon}</span>}
                          {opt.mobileIcon && <span style={{ fontSize: '1.2rem' }}>{opt.mobileIcon}</span>}
                        </div>
                      </div>

                      {/* Expanded card form */}
                      {isSelected && opt.id === 'Card' && (
                        <div style={{ border: '1.5px solid #ff6b35', borderTop: 'none', borderRadius: '0 0 12px 12px', padding: '1.25rem', background: '#fff', animation: 'expandIn 0.2s ease', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {/* Card number */}
                          <div style={{ position: 'relative' }}>
                            <input
                              value={cardNum}
                              onChange={e => setCardNum(formatCard(e.target.value))}
                              onFocus={() => setFocused('num')}
                              onBlur={() => setFocused('')}
                              placeholder="Card number"
                              style={{ ...inputStyle(focused === 'num'), paddingRight: '2.5rem' }}
                            />
                            <FaLock style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#cbd5e1', fontSize: '0.85rem' }} />
                          </div>

                          {/* Expiry + CVV */}
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            <input
                              value={expiry}
                              onChange={e => setExpiry(formatExp(e.target.value))}
                              onFocus={() => setFocused('exp')}
                              onBlur={() => setFocused('')}
                              placeholder="Expiration date (MM / YY)"
                              style={inputStyle(focused === 'exp')}
                            />
                            <div style={{ position: 'relative' }}>
                              <input
                                type={showCvv ? 'text' : 'password'}
                                value={cvv}
                                onChange={e => setCvv(e.target.value.replace(/\D/g,'').slice(0,4))}
                                onFocus={() => setFocused('cvv')}
                                onBlur={() => setFocused('')}
                                placeholder="Security code"
                                style={{ ...inputStyle(focused === 'cvv'), paddingRight: '2.5rem' }}
                              />
                              <button type="button" onClick={() => setShowCvv(!showCvv)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.85rem', padding: 0 }}>
                                {showCvv ? <FaEye /> : <FaEyeSlash />}
                              </button>
                            </div>
                          </div>

                          {/* Name on card */}
                          <input
                            value={cardName}
                            onChange={e => setCardName(e.target.value)}
                            onFocus={() => setFocused('name')}
                            onBlur={() => setFocused('')}
                            placeholder="Name on card"
                            style={inputStyle(focused === 'name')}
                          />

                          {/* Billing checkbox */}
                          <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', padding: '0.6rem 0.85rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            <input type="checkbox" checked={billSame} onChange={e => setBillSame(e.target.checked)} style={{ width: '16px', height: '16px', accentColor: '#ff6b35', cursor: 'pointer' }} />
                            <span style={{ fontSize: '0.85rem', color: '#374151', fontWeight: 600 }}>Use shipping address as billing address</span>
                          </label>
                        </div>
                      )}

                      {/* Expanded info for other methods */}
                      {isSelected && opt.id === 'Cash on Delivery' && (
                        <div style={{ border: '1.5px solid #ff6b35', borderTop: 'none', borderRadius: '0 0 12px 12px', padding: '1rem 1.25rem', background: '#f0fdf4', animation: 'expandIn 0.2s ease' }}>
                          <p style={{ margin: 0, color: '#166534', fontSize: '0.85rem', fontWeight: 600 }}>💵 Pay with cash when your order is delivered. Our delivery agent will collect the payment.</p>
                        </div>
                      )}
                      {isSelected && opt.id === 'Bank Transfer' && (
                        <div style={{ border: '1.5px solid #ff6b35', borderTop: 'none', borderRadius: '0 0 12px 12px', padding: '1rem 1.25rem', background: '#eff6ff', animation: 'expandIn 0.2s ease' }}>
                          <p style={{ margin: '0 0 0.5rem', color: '#1e40af', fontSize: '0.85rem', fontWeight: 700 }}>🏦 Bank Details:</p>
                          <div style={{ fontSize: '0.82rem', color: '#1d4ed8', lineHeight: 1.8 }}>
                            Bank: <strong>Commercial Bank of Ceylon</strong><br />
                            Account: <strong>1234567890</strong><br />
                            Name: <strong>Dinidu Hardware Pvt Ltd</strong>
                          </div>
                        </div>
                      )}
                      {isSelected && opt.id === 'Mobile' && (
                        <div style={{ border: '1.5px solid #ff6b35', borderTop: 'none', borderRadius: '0 0 12px 12px', padding: '1rem 1.25rem', background: '#fdf4ff', animation: 'expandIn 0.2s ease' }}>
                          <p style={{ margin: 0, color: '#7e22ce', fontSize: '0.85rem', fontWeight: 600 }}>📱 Send payment to <strong>+94 77 123 4567</strong> via eZ Cash or mCash. Include your order ID as the reference.</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pay now button */}
              <div style={{ padding: '1.25rem 1.75rem', borderTop: '1px solid #f1f5f9' }}>
                <button type="submit" className="pp-paybtn" style={{
                  width: '100%', padding: '1rem',
                  background: 'linear-gradient(135deg,#0f172a,#1e293b)',
                  border: 'none', borderRadius: '12px', color: '#fff',
                  fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  transition: 'all 0.2s', boxShadow: '0 4px 16px rgba(15,23,42,0.3)',
                }}>
                  <FaLock style={{ fontSize: '0.85rem' }} /> Pay now
                </button>

                {/* Footer links */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                  {['Refund & Exchange', 'Shipping Policy', 'Privacy Policy', 'Terms of Service'].map(l => (
                    <span key={l} style={{ color: '#94a3b8', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'transparent' }}
                      onMouseEnter={e => e.target.style.color = '#ff6b35'}
                      onMouseLeave={e => e.target.style.color = '#94a3b8'}
                    >{l}</span>
                  ))}
                </div>
              </div>
            </div>
          </form>

          {/* ── Right: Security info ── */}
          <div style={{ position: 'sticky', top: '80px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: '#fff', borderRadius: '16px', border: '1.5px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.05)' }}>
              <div style={{ background: 'linear-gradient(135deg,#0f0c29,#302b63)', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <FaShieldAlt style={{ color: '#f59e0b', fontSize: '1rem' }} />
                <span style={{ color: '#fff', fontWeight: 800, fontSize: '0.9rem' }}>Secure Checkout</span>
              </div>
              <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[
                  { icon: <FaLock />, title: '256-bit SSL', sub: 'Your data is fully encrypted', color: '#16a34a' },
                  { icon: <FaShieldAlt />, title: 'Buyer Protection', sub: 'Full refund if item not received', color: '#6366f1' },
                  { icon: <FaCreditCard />, title: 'No Card Stored', sub: 'We never store card details', color: '#f59e0b' },
                ].map(({ icon, title, sub, color }) => (
                  <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontSize: '0.85rem', flexShrink: 0 }}>{icon}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: '#0f172a' }}>{title}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Accepted payments */}
            <div style={{ background: '#fff', borderRadius: '14px', border: '1.5px solid #e2e8f0', padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em', marginBottom: '0.6rem' }}>ACCEPTED PAYMENTS</div>
              <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  { label: 'VISA',  bg: '#1a1f71' },
                  { label: 'MC',    bg: '#eb001b' },
                  { label: 'AMEX',  bg: '#007bc1' },
                  { label: 'PayHere', bg: '#ff6b35' },
                  { label: 'Cash',  bg: '#16a34a' },
                ].map(({ label, bg }) => (
                  <span key={label} style={{ padding: '0.25rem 0.65rem', borderRadius: '6px', background: bg, color: '#fff', fontSize: '0.68rem', fontWeight: 800 }}>{label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
