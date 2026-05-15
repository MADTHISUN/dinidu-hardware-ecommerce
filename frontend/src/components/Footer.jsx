import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaTools, FaAngleRight,
  FaHome, FaBoxOpen, FaShoppingCart, FaUser,
  FaTruck, FaUndo, FaShieldAlt, FaHeadset, FaClock,
  FaStar, FaCheckCircle, FaHeart,
} from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaXTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa6';

const SOCIAL = [
  { icon: <FaFacebook />,  href: 'https://facebook.com',  color: '#1877f2', label: 'Facebook' },
  { icon: <FaInstagram />, href: 'https://instagram.com', color: '#e1306c', label: 'Instagram' },
  { icon: <FaXTwitter />,  href: 'https://twitter.com',   color: '#e7e9ea', label: 'Twitter' },
  { icon: <FaLinkedin />,  href: 'https://linkedin.com',  color: '#0a66c2', label: 'LinkedIn' },
  { icon: <FaYoutube />,   href: 'https://youtube.com',   color: '#ff0000', label: 'YouTube' },
];

const QUICK = [
  { icon: <FaHome />,         label: 'Home',       to: '/' },
  { icon: <FaBoxOpen />,      label: 'Products',   to: '/products' },
  { icon: <FaShoppingCart />, label: 'Cart',       to: '/cart' },
  { icon: <FaUser />,         label: 'My Account', to: '/profile' },
];

const SUPPORT = [
  { icon: <FaHeadset />, label: 'Help Center',   to: '/contact' },
  { icon: <FaTruck />,   label: 'Shipping Info', to: '/contact' },
  { icon: <FaUndo />,    label: 'Returns',       to: '/contact' },
  { icon: <FaShieldAlt />,label: 'Warranty',     to: '/contact' },
];

const BADGES = [
  { icon: '🚚', title: 'Fast Delivery',      sub: 'Nationwide shipping',   color: '#ff6b35' },
  { icon: '✅', title: 'Authentic Products', sub: '100% genuine items',    color: '#16a34a' },
  { icon: '🤝', title: 'Expert Support',     sub: '24/7 customer service', color: '#6366f1' },
  { icon: '🔒', title: 'Secure Payments',    sub: 'SSL encrypted checkout',color: '#f59e0b' },
];

const FooterLink = ({ icon, label, to }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <li style={{ listStyle: 'none' }}>
      <Link
        to={to}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex', alignItems: 'center', gap: '0.6rem',
          color: hovered ? '#ff6b35' : 'rgba(255,255,255,0.55)',
          textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500,
          transition: 'all 0.2s', padding: '0.3rem 0',
          transform: hovered ? 'translateX(4px)' : 'none',
        }}
      >
        <span style={{ color: hovered ? '#ff6b35' : 'rgba(255,255,255,0.3)', fontSize: '0.8rem', transition: 'color 0.2s' }}>
          <FaAngleRight />
        </span>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>{icon}</span>
        {label}
      </Link>
    </li>
  );
};

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer style={{ background: 'linear-gradient(180deg, #0f0c29 0%, #1a1740 50%, #0d0b24 100%)', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        .ft-social-btn:hover { transform: translateY(-4px) scale(1.1) !important; }
        .ft-sub-btn:hover { transform: translateY(-2px) !important; box-shadow: 0 6px 20px rgba(255,107,53,0.5) !important; }
        .ft-badge:hover { transform: translateY(-4px) !important; background: rgba(255,255,255,0.08) !important; }
        @keyframes ftPulse { 0%,100%{opacity:0.4;transform:scale(1);} 50%{opacity:0.6;transform:scale(1.05);} }
        @keyframes ftShimmer { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
      `}</style>

      {/* Background glows */}
      <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)', animation: 'ftPulse 8s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-80px', right: '-80px', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)', animation: 'ftPulse 10s ease-in-out infinite reverse', pointerEvents: 'none' }} />

      {/* Badges strip */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '2rem 2rem 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', paddingBottom: '2rem' }}>
          {BADGES.map(({ icon, title, sub, color }) => (
            <div key={title} className="ft-badge" style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px', padding: '1rem 1.25rem', transition: 'all 0.25s', cursor: 'default',
            }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${color}20`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                {icon}
              </div>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>{title}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem' }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem 2rem', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.4fr', gap: '3rem' }}>

        {/* Brand column */}
        <div>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{
              width: '46px', height: '46px', borderRadius: '14px',
              background: 'linear-gradient(135deg, #ff6b35, #f59e0b)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.3rem', color: '#fff',
              boxShadow: '0 4px 16px rgba(255,107,53,0.4)',
            }}>
              <FaTools />
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.1 }}>Dinidu Hardware</div>
              <div style={{ color: '#ff6b35', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Pro Tools & Supplies</div>
            </div>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.5rem', maxWidth: '280px' }}>
            Your trusted partner for professional tools and equipment. Serving contractors, DIY enthusiasts, and professionals across Sri Lanka since 1998.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.75rem' }}>
            {[['25+', 'Years'], ['10K+', 'Products'], ['50K+', 'Customers']].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ color: '#ff6b35', fontWeight: 800, fontSize: '1.1rem' }}>{n}</div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem', fontWeight: 600 }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Social */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {SOCIAL.map(({ icon, href, color, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" title={label} className="ft-social-btn"
                style={{
                  width: '38px', height: '38px', borderRadius: '10px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem',
                  transition: 'all 0.25s', textDecoration: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = color; e.currentTarget.style.borderColor = color + '60'; e.currentTarget.style.background = color + '15'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '3px', height: '16px', borderRadius: '2px', background: 'linear-gradient(180deg,#ff6b35,#f59e0b)' }} />
            Quick Links
          </h4>
          <ul style={{ margin: 0, padding: 0 }}>
            {QUICK.map(item => <FooterLink key={item.label} {...item} />)}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '3px', height: '16px', borderRadius: '2px', background: 'linear-gradient(180deg,#6366f1,#8b5cf6)' }} />
            Support
          </h4>
          <ul style={{ margin: 0, padding: 0 }}>
            {SUPPORT.map(item => <FooterLink key={item.label} {...item} />)}
          </ul>
        </div>

        {/* Contact + Newsletter */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '3px', height: '16px', borderRadius: '2px', background: 'linear-gradient(180deg,#f59e0b,#fbbf24)' }} />
            Contact Us
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.75rem' }}>
            {[
              { icon: <FaMapMarkerAlt />, text: 'No. 45, Main Street, Colombo 03', color: '#ff6b35' },
              { icon: <FaPhoneAlt />,     text: '0771068145',                      color: '#16a34a', href: 'tel:+940771068145' },
              { icon: <FaEnvelope />,     text: 'diniduhardware30@gmail.com',       color: '#6366f1', href: 'mailto:diniduhardware30@gmail.com' },
              { icon: <FaClock />,        text: 'Mon–Sat: 8AM – 7PM',             color: '#f59e0b' },
            ].map(({ icon, text, color, href }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontSize: '0.75rem', flexShrink: 0 }}>
                  {icon}
                </div>
                {href ? (
                  <a href={href} style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', textDecoration: 'none', lineHeight: 1.5, paddingTop: '0.35rem' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#ff6b35'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                  >{text}</a>
                ) : (
                  <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', lineHeight: 1.5, paddingTop: '0.35rem' }}>{text}</span>
                )}
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div style={{ background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.2)', borderRadius: '14px', padding: '1.1rem' }}>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.82rem', marginBottom: '0.3rem' }}>📬 Stay in the loop</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginBottom: '0.75rem' }}>Get deals and new arrivals</div>
            {subscribed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#16a34a', fontSize: '0.82rem', fontWeight: 700 }}>
                <FaCheckCircle /> Subscribed! Thanks.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.4rem' }}>
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com" required
                  style={{
                    flex: 1, padding: '0.55rem 0.75rem',
                    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px', color: '#fff', fontSize: '0.8rem',
                    outline: 'none', minWidth: 0,
                  }}
                  onFocus={e => e.target.style.borderColor = '#ff6b35'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                />
                <button type="submit" className="ft-sub-btn" style={{
                  padding: '0.55rem 0.85rem',
                  background: 'linear-gradient(135deg, #ff6b35, #f59e0b)',
                  border: 'none', borderRadius: '8px', color: '#fff',
                  fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer',
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                }}>
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Shimmer divider */}
      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,107,53,0.4), rgba(99,102,241,0.4), transparent)', margin: '0 2rem' }} />

      {/* Bottom bar */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.25rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Dinidu Hardware. All rights reserved.
        </div>

        {/* Payment badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {['VISA', 'MC', 'PayHere', 'Cash'].map(p => (
            <span key={p} style={{
              padding: '0.25rem 0.6rem', borderRadius: '6px',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.35)', fontSize: '0.68rem', fontWeight: 700,
            }}>{p}</span>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.25)', fontSize: '0.78rem' }}>
          Made with <FaHeart style={{ color: '#ff6b35', fontSize: '0.7rem' }} /> in Sri Lanka
        </div>
      </div>
    </footer>
  );
};

export default Footer;
