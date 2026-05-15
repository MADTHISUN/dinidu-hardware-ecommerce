import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useState, useEffect, useRef } from 'react';
import { logout } from '../store/slices/authSlice';
import {
  FaShoppingCart, FaUser, FaSignOutAlt, FaSearch, FaTools,
  FaHome, FaBoxOpen, FaLayerGroup, FaHeadset, FaShieldAlt,
  FaClipboardList, FaTimes, FaBars, FaChevronDown,
  FaUserCircle, FaHeart, FaTachometerAlt
} from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaXTwitter, FaLinkedin } from 'react-icons/fa6';

const NAV_LINKS = [
  { label: 'Home',     icon: <FaHome />,      to: '/' },
  { label: 'Products', icon: <FaBoxOpen />,   to: '/products' },
  { label: 'Contact',  icon: <FaHeadset />,   to: '/contact' },
];

const Header = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const location   = useLocation();
  const { userInfo }  = useSelector((s) => s.auth);
  const { cartItems } = useSelector((s) => s.cart);

  const [searchQuery, setSearchQuery]   = useState('');
  const [searchOpen, setSearchOpen]     = useState(false);
  const [menuOpen, setMenuOpen]         = useState(false);
  const [userOpen, setUserOpen]         = useState(false);
  const [scrolled, setScrolled]         = useState(false);

  const searchRef  = useRef(null);
  const userRef    = useRef(null);

  const cartCount  = cartItems.reduce((a, i) => a + i.quantity, 0);
  const isActive   = (path) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (location.state?.scrollTo) {
      const id = location.state.scrollTo;
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) { navigate(`/products?search=${encodeURIComponent(searchQuery)}`); setSearchOpen(false); }
  };

  const handleCategoriesClick = () => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: 'categories' } });
    }
    // ensure scroll even if already on home
    setTimeout(() => {
      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      <style>{`
        /* ─── Top bar ─── */
        .hdr-topbar { background:linear-gradient(90deg,#0f0c29,#302b63); padding:0.45rem 0; font-size:0.78rem; }
        .hdr-topbar-inner { max-width:1400px; margin:0 auto; padding:0 2rem; display:flex; justify-content:space-between; align-items:center; gap:1rem; }
        .hdr-topbar-contact { display:flex; gap:1.75rem; }
        .hdr-topbar-item { display:flex; align-items:center; gap:0.45rem; color:rgba(255,255,255,0.65); font-weight:500; text-decoration:none; transition:color 0.2s; }
        .hdr-topbar-item span { color:#f59e0b; }
        .hdr-topbar-item:hover { color:#fff; }
        .hdr-social { display:flex; gap:1rem; }
        .hdr-social a { color:rgba(255,255,255,0.5); transition:all 0.2s; font-size:0.9rem; }
        .hdr-social a:hover { color:#ff6b35; transform:translateY(-2px); }

        /* ─── Navbar ─── */
        .hdr-nav { position:sticky; top:0; z-index:1000; transition:all 0.3s; background:#fff; }
        .hdr-nav.scrolled { box-shadow:0 4px 24px rgba(0,0,0,0.1); }
        .hdr-nav-inner { max-width:1400px; margin:0 auto; padding:0 2rem; display:flex; align-items:center; gap:1.5rem; height:68px; }

        /* Brand */
        .hdr-brand { display:flex; align-items:center; gap:0.65rem; text-decoration:none; flex-shrink:0; }
        .hdr-brand-icon { width:42px; height:42px; background:linear-gradient(135deg,#ff6b35,#f59e0b); border-radius:12px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:1.1rem; box-shadow:0 4px 12px rgba(255,107,53,0.35); transition:transform 0.2s; }
        .hdr-brand:hover .hdr-brand-icon { transform:rotate(-8deg) scale(1.05); }
        .hdr-brand-text { display:flex; flex-direction:column; line-height:1.1; }
        .hdr-brand-name { font-size:1.05rem; font-weight:900; color:#0f172a; letter-spacing:-0.02em; }
        .hdr-brand-sub { font-size:0.65rem; font-weight:700; color:#ff6b35; text-transform:uppercase; letter-spacing:0.08em; }

        /* Nav links */
        .hdr-links { display:flex; align-items:center; gap:0.25rem; flex:1; justify-content:center; list-style:none; margin:0; padding:0; }
        .hdr-link-item { position:relative; }
        .hdr-link { display:flex; align-items:center; gap:0.4rem; padding:0.5rem 0.9rem; border-radius:10px; font-weight:600; font-size:0.875rem; color:#475569; text-decoration:none; transition:all 0.2s; white-space:nowrap; }
        .hdr-link:hover, .hdr-link.active { color:#ff6b35; background:rgba(255,107,53,0.08); }
        .hdr-link.active { color:#ff6b35; }
        .hdr-link svg { font-size:0.85rem; }
        .hdr-categories-btn { display:flex; align-items:center; gap:0.4rem; padding:0.5rem 0.9rem; border-radius:10px; font-weight:600; font-size:0.875rem; color:#475569; background:none; border:none; cursor:pointer; transition:all 0.2s; white-space:nowrap; }
        .hdr-categories-btn:hover { color:#ff6b35; background:rgba(255,107,53,0.08); }
        .hdr-categories-btn svg { font-size:0.85rem; }

        /* Search */
        .hdr-search-wrap { position:relative; }
        .hdr-search-trigger { width:38px; height:38px; border-radius:10px; border:1.5px solid #e2e8f0; background:#f8fafc; color:#64748b; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:0.95rem; transition:all 0.2s; }
        .hdr-search-trigger:hover { border-color:#ff6b35; color:#ff6b35; background:#fff7f5; }
        .hdr-search-box { position:absolute; top:calc(100% + 10px); right:0; width:300px; background:#fff; border-radius:14px; box-shadow:0 8px 30px rgba(0,0,0,0.15); border:1.5px solid #f1f5f9; padding:0.75rem; z-index:100; animation:dropIn 0.15s ease; }
        .hdr-search-input { width:100%; padding:0.65rem 1rem 0.65rem 2.5rem; border:1.5px solid #e2e8f0; border-radius:10px; font-size:0.875rem; color:#0f172a; background:#f8fafc; box-sizing:border-box; }
        .hdr-search-input:focus { outline:none; border-color:#ff6b35; box-shadow:0 0 0 3px rgba(255,107,53,0.12); }
        .hdr-search-icon { position:absolute; left:1.6rem; top:50%; transform:translateY(-50%); color:#94a3b8; font-size:0.8rem; pointer-events:none; }

        /* Cart */
        .hdr-cart { position:relative; width:38px; height:38px; border-radius:10px; border:1.5px solid #e2e8f0; background:#f8fafc; color:#64748b; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:1rem; transition:all 0.2s; text-decoration:none; }
        .hdr-cart:hover { border-color:#ff6b35; color:#ff6b35; background:#fff7f5; }
        .hdr-cart-badge { position:absolute; top:-6px; right:-6px; background:linear-gradient(135deg,#ff6b35,#f59e0b); color:#fff; border-radius:999px; padding:0.1rem 0.4rem; font-size:0.65rem; font-weight:800; min-width:18px; text-align:center; border:2px solid #fff; animation:pop 0.2s ease; }

        /* User dropdown */
        .hdr-user-wrap { position:relative; }
        .hdr-user-btn { display:flex; align-items:center; gap:0.5rem; padding:0.4rem 0.85rem; border-radius:10px; border:1.5px solid #e2e8f0; background:#f8fafc; color:#374151; cursor:pointer; font-size:0.875rem; font-weight:600; transition:all 0.2s; }
        .hdr-user-btn:hover { border-color:#ff6b35; color:#ff6b35; background:#fff7f5; }
        .hdr-user-avatar { width:26px; height:26px; border-radius:8px; background:linear-gradient(135deg,#ff6b35,#f59e0b); display:flex; align-items:center; justify-content:center; color:#fff; font-size:0.75rem; }
        .hdr-dropdown { position:absolute; top:calc(100% + 10px); right:0; width:220px; background:#fff; border-radius:16px; box-shadow:0 12px 40px rgba(0,0,0,0.14); border:1.5px solid #f1f5f9; overflow:hidden; z-index:200; animation:dropIn 0.15s ease; }
        .hdr-dropdown-header { padding:1rem 1.25rem; background:linear-gradient(135deg,#0f0c29,#302b63); }
        .hdr-dropdown-name { color:#fff; font-weight:800; font-size:0.9rem; }
        .hdr-dropdown-email { color:rgba(255,255,255,0.5); font-size:0.75rem; margin-top:0.1rem; }
        .hdr-dropdown-divider { height:1px; background:#f1f5f9; }
        .hdr-dropdown-item { display:flex; align-items:center; gap:0.65rem; padding:0.7rem 1.25rem; color:#374151; text-decoration:none; font-size:0.875rem; font-weight:600; transition:all 0.15s; cursor:pointer; border:none; background:none; width:100%; text-align:left; }
        .hdr-dropdown-item:hover { background:#f8fafc; color:#ff6b35; }
        .hdr-dropdown-item.danger:hover { background:#fff5f5; color:#ef4444; }
        .hdr-dropdown-item svg { font-size:0.9rem; color:inherit; }

        /* Login btn */
        .hdr-login-btn { display:flex; align-items:center; gap:0.5rem; padding:0.5rem 1.1rem; border-radius:10px; background:linear-gradient(135deg,#ff6b35,#f59e0b); color:#fff; font-weight:700; font-size:0.875rem; text-decoration:none; transition:all 0.2s; box-shadow:0 3px 10px rgba(255,107,53,0.3); white-space:nowrap; }
        .hdr-login-btn:hover { transform:translateY(-1px); box-shadow:0 6px 18px rgba(255,107,53,0.4); }

        /* Mobile */
        .hdr-hamburger { display:none; width:38px; height:38px; border-radius:10px; border:1.5px solid #e2e8f0; background:#f8fafc; color:#64748b; cursor:pointer; align-items:center; justify-content:center; font-size:1rem; flex-shrink:0; }
        .hdr-mobile-menu { display:none; position:fixed; top:0; left:0; right:0; bottom:0; z-index:999; }
        .hdr-mobile-overlay { position:absolute; inset:0; background:rgba(0,0,0,0.5); backdrop-filter:blur(4px); }
        .hdr-mobile-panel { position:absolute; top:0; right:0; width:280px; height:100%; background:#fff; box-shadow:-8px 0 40px rgba(0,0,0,0.15); display:flex; flex-direction:column; animation:slideIn 0.25s ease; }
        .hdr-mobile-top { background:linear-gradient(135deg,#0f0c29,#302b63); padding:1.5rem; display:flex; justify-content:space-between; align-items:center; }
        .hdr-mobile-links { padding:1rem; flex:1; overflow-y:auto; }
        .hdr-mobile-link { display:flex; align-items:center; gap:0.75rem; padding:0.9rem 1rem; border-radius:12px; color:#374151; text-decoration:none; font-weight:600; font-size:0.9rem; transition:all 0.15s; margin-bottom:0.25rem; border:none; background:none; cursor:pointer; width:100%; text-align:left; }
        .hdr-mobile-link:hover { background:#fff7f5; color:#ff6b35; }
        .hdr-mobile-link svg { color:#ff6b35; font-size:1rem; }

        @keyframes dropIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{transform:translateX(100%)} to{transform:translateX(0)} }
        @keyframes pop { 0%{transform:scale(0.5)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }

        @media(max-width:900px) {
          .hdr-links { display:none; }
          .hdr-hamburger { display:flex; }
          .hdr-mobile-menu.open { display:block; }
          .hdr-topbar-contact { gap:1rem; }
          .hdr-brand-sub { display:none; }
        }
        @media(max-width:600px) {
          .hdr-topbar { display:none; }
          .hdr-nav-inner { padding:0 1rem; }
        }
      `}</style>

      {/* ── Top bar ── */}
      <div className="hdr-topbar">
        <div className="hdr-topbar-inner">
          <div className="hdr-topbar-contact">
            <a href="tel:+940771068145" className="hdr-topbar-item">
              <span>📞</span> 0771068145
            </a>
            <a href="mailto:diniduhardware30@gmail.com" className="hdr-topbar-item">
              <span>✉️</span> diniduhardware30@gmail.com
            </a>
          </div>
          <div className="hdr-social">
            {[['https://facebook.com',<FaFacebook/>],['https://instagram.com',<FaInstagram/>],['https://twitter.com',<FaXTwitter/>],['https://linkedin.com',<FaLinkedin/>]].map(([href, icon], i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer">{icon}</a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav className={`hdr-nav${scrolled ? ' scrolled' : ''}`}>
        {/* Bottom accent line */}
        <div style={{ height:'2px', background:'linear-gradient(90deg,#ff6b35,#f59e0b,#6366f1)', opacity: scrolled ? 1 : 0.5, transition:'opacity 0.3s' }} />

        <div className="hdr-nav-inner">
          {/* Brand */}
          <Link to="/" className="hdr-brand">
            <div className="hdr-brand-icon"><FaTools /></div>
            <div className="hdr-brand-text">
              <span className="hdr-brand-name">Dinidu Hardware</span>
              <span className="hdr-brand-sub">Pro Tools & Supplies</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hdr-links">
            {NAV_LINKS.map(({ label, icon, to }) => (
              <li key={to} className="hdr-link-item">
                <Link to={to} className={`hdr-link${isActive(to) ? ' active' : ''}`}>
                  {icon} {label}
                  {isActive(to) && (
                    <span style={{ position:'absolute', bottom:'-2px', left:'50%', transform:'translateX(-50%)', width:'20px', height:'3px', background:'linear-gradient(90deg,#ff6b35,#f59e0b)', borderRadius:'999px' }} />
                  )}
                </Link>
              </li>
            ))}
            <li className="hdr-link-item">
              <button className="hdr-categories-btn" onClick={handleCategoriesClick}>
                <FaLayerGroup /> Categories
              </button>
            </li>
          </ul>

          {/* Actions */}
          <div style={{ display:'flex', alignItems:'center', gap:'0.6rem', flexShrink:0 }}>

            {/* Search */}
            <div className="hdr-search-wrap" ref={searchRef}>
              <button className="hdr-search-trigger" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
                {searchOpen ? <FaTimes /> : <FaSearch />}
              </button>
              {searchOpen && (
                <div className="hdr-search-box">
                  <form onSubmit={handleSearch} style={{ position:'relative' }}>
                    <FaSearch className="hdr-search-icon" />
                    <input
                      className="hdr-search-input"
                      type="text"
                      placeholder="Search tools, brands…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                    />
                  </form>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="hdr-cart" aria-label="Cart">
              <FaShoppingCart />
              {cartCount > 0 && <span className="hdr-cart-badge">{cartCount}</span>}
            </Link>

            {/* User */}
            {userInfo ? (
              <div className="hdr-user-wrap" ref={userRef}>
                <button className="hdr-user-btn" onClick={() => setUserOpen(!userOpen)}>
                  <div className="hdr-user-avatar"><FaUser /></div>
                  <span style={{ maxWidth:'90px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{userInfo.name?.split(' ')[0]}</span>
                  <FaChevronDown style={{ fontSize:'0.7rem', transition:'transform 0.2s', transform: userOpen ? 'rotate(180deg)' : 'none', opacity:0.5 }} />
                </button>

                {userOpen && (
                  <div className="hdr-dropdown">
                    <div className="hdr-dropdown-header">
                      <div className="hdr-dropdown-name">{userInfo.name}</div>
                      <div className="hdr-dropdown-email">{userInfo.email}</div>
                    </div>
                    <div style={{ padding:'0.4rem 0' }}>
                      <Link to="/profile" className="hdr-dropdown-item" onClick={() => setUserOpen(false)}>
                        <FaUserCircle /> My Profile
                      </Link>
                      <Link to="/orders" className="hdr-dropdown-item" onClick={() => setUserOpen(false)}>
                        <FaClipboardList /> My Orders
                      </Link>
                      {userInfo.role === 'admin' && (
                        <>
                          <div className="hdr-dropdown-divider" />
                          <Link to="/admin/dashboard" className="hdr-dropdown-item" onClick={() => setUserOpen(false)}>
                            <FaTachometerAlt /> Admin Panel
                          </Link>
                        </>
                      )}
                      <div className="hdr-dropdown-divider" />
                      <button className="hdr-dropdown-item danger" onClick={() => { dispatch(logout()); setUserOpen(false); }}>
                        <FaSignOutAlt /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hdr-login-btn">
                <FaUser /> Login
              </Link>
            )}

            {/* Hamburger */}
            <button className="hdr-hamburger" onClick={() => setMenuOpen(true)} aria-label="Menu">
              <FaBars />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      <div className={`hdr-mobile-menu${menuOpen ? ' open' : ''}`}>
        <div className="hdr-mobile-overlay" onClick={() => setMenuOpen(false)} />
        <div className="hdr-mobile-panel">
          <div className="hdr-mobile-top">
            <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
              <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:'rgba(255,107,53,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#ff6b35' }}><FaTools /></div>
              <span style={{ color:'#fff', fontWeight:800, fontSize:'1rem' }}>Dinidu Hardware</span>
            </div>
            <button onClick={() => setMenuOpen(false)} style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'#fff', width:'32px', height:'32px', borderRadius:'8px', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <FaTimes />
            </button>
          </div>

          {/* Mobile search */}
          <div style={{ padding:'0.75rem 1rem 0' }}>
            <form onSubmit={handleSearch} style={{ position:'relative' }}>
              <FaSearch style={{ position:'absolute', left:'0.9rem', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:'0.8rem' }} />
              <input
                style={{ width:'100%', padding:'0.7rem 1rem 0.7rem 2.5rem', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', boxSizing:'border-box', background:'#f8fafc' }}
                placeholder="Search products…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          <div className="hdr-mobile-links">
            {NAV_LINKS.map(({ label, icon, to }) => (
              <Link key={to} to={to} className="hdr-mobile-link" onClick={() => setMenuOpen(false)}>
                {icon} {label}
              </Link>
            ))}
            <button className="hdr-mobile-link" onClick={handleCategoriesClick}>
              <FaLayerGroup /> Categories
            </button>
            <div style={{ height:'1px', background:'#f1f5f9', margin:'0.5rem 0' }} />
            <Link to="/cart" className="hdr-mobile-link" onClick={() => setMenuOpen(false)}>
              <FaShoppingCart /> Cart {cartCount > 0 && <span style={{ marginLeft:'auto', background:'#ff6b35', color:'#fff', borderRadius:'999px', padding:'0.1rem 0.5rem', fontSize:'0.72rem', fontWeight:800 }}>{cartCount}</span>}
            </Link>
            {userInfo ? (
              <>
                <Link to="/profile" className="hdr-mobile-link" onClick={() => setMenuOpen(false)}><FaUserCircle /> Profile</Link>
                <Link to="/orders" className="hdr-mobile-link" onClick={() => setMenuOpen(false)}><FaClipboardList /> My Orders</Link>
                {userInfo.role === 'admin' && <Link to="/admin/dashboard" className="hdr-mobile-link" onClick={() => setMenuOpen(false)}><FaShieldAlt /> Admin Panel</Link>}
                <button className="hdr-mobile-link" style={{ color:'#ef4444' }} onClick={() => { dispatch(logout()); setMenuOpen(false); }}>
                  <FaSignOutAlt /> Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" className="hdr-mobile-link" onClick={() => setMenuOpen(false)}><FaUser /> Login / Register</Link>
            )}
          </div>

          {/* Mobile bottom */}
          <div style={{ padding:'1rem', borderTop:'1px solid #f1f5f9', background:'#f8fafc' }}>
            <div style={{ fontSize:'0.75rem', color:'#94a3b8', display:'flex', gap:'1.5rem' }}>
              <span>📞 +94 77 123 4567</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
