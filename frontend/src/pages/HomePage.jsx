import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import Message from '../components/Message';
import { productListStart, productListSuccess, productListFail } from '../store/slices/productSlice';
import * as productService from '../services/productService';
import * as categoryService from '../services/categoryService';
import { FaHammer, FaWrench, FaScrewdriver, FaBox, FaShieldAlt, FaBolt, FaShoppingBag, FaPhoneAlt, FaBuilding, FaPlug, FaPaintRoller, FaFaucet, FaTachometerAlt, FaBoxOpen, FaClipboardList, FaUsers, FaLayerGroup, FaArrowRight } from 'react-icons/fa';

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading, error } = useSelector((state) => state.product);
  const { userInfo } = useSelector((state) => state.auth);
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(productListStart());
        const data = await productService.getProducts();
        dispatch(productListSuccess(data));

        const cats = await categoryService.getCategories();
        setCategories(cats);

        const featured = await productService.getFeaturedProducts();
        setFeaturedProducts(featured);
      } catch (err) {
        dispatch(productListFail(err.response?.data?.message || err.message));
      }
    };

    fetchData();
  }, [dispatch]);

  const categoryIcons = {
    'Hand Tools':          <FaHammer />,
    'Power Tools':         <FaBolt />,
    'Fasteners':           <FaScrewdriver />,
    'Hardware Kits':       <FaBox />,
    'Safety Equipment':    <FaShieldAlt />,
    'Building Materials':  <FaBuilding />,
    'Electrical':          <FaPlug />,
    'Plumbing':            <FaFaucet />,
    'Paint & Supplies':    <FaPaintRoller />,
    'Wrenches':            <FaWrench />,
  };

  const scrollToProducts = () => {
    const section = document.getElementById('productsSection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <FaBolt />
              New Arrivals Available
            </div>
            <h1 className="hero-title">
              Professional <span className="highlight">Tools</span> for Every Project
            </h1>
            <p className="hero-description">
              Discover premium hardware and equipment from industry-leading brands. Quality you can trust, prices you'll love.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToProducts}>
                <FaShoppingBag />
                Shop Now
              </button>
              <button className="btn btn-outline" onClick={() => navigate('/contact')}>
                <FaPhoneAlt />
                Contact Us
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">5000+</div>
                <div className="stat-label">Products</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">25+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-product-showcase">
              <div className="showcase-card">
                <div className="showcase-image">
                  <img src="https://cdn-icons-png.flaticon.com/512/3659/3659899.png" alt="Professional Hammer" />
                </div>
                <div className="showcase-info">
                  <div className="showcase-category">Featured Product</div>
                  <div className="showcase-title">Professional Hammer</div>
                  <div className="showcase-price">Rs. 8,999</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section id="categories" style={{ padding: '4rem 0', background: 'var(--gray-50, #f9fafb)' }}>
          <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary, #ff6b35)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Browse by Category</div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gray-900, #111)', margin: 0 }}>All Categories</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1.25rem' }}>
              {categories.map((category) => (
                <Link
                  key={category._id}
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div style={{
                    background: '#fff',
                    borderRadius: '16px',
                    padding: '1.5rem 1rem',
                    textAlign: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                    border: '2px solid transparent',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary, #ff6b35)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,53,0.15)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.07)'; }}
                  >
                    <div style={{ fontSize: '2rem', color: 'var(--primary, #ff6b35)', marginBottom: '0.75rem' }}>
                      {categoryIcons[category.name] || <FaBox />}
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--gray-900, #111)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{category.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500, #6b7280)' }}>Shop Now</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="products-section" id="productsSection">
        <div className="products-container">
          <div className="section-header">
            <div className="section-subtitle">Our Collection</div>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-description">Browse our extensive collection of professional tools and equipment</p>
          </div>

          {loading ? (
            <Loading />
          ) : error ? (
            <Message type="error">{error}</Message>
          ) : (
            <>
              <div className="products-grid">
                {(featuredProducts.length > 0 ? featuredProducts : products).slice(0, 8).map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              {products.length > 8 && (
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                  <Link to="/products" className="btn btn-primary">
                    View All Products →
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Admin Panel Quick Access — visible only to admins */}
      {userInfo?.role === 'admin' && (
        <section style={{ padding: '3rem 0', background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' }}>
          <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>Admin Panel</div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', margin: '0 0 0.3rem' }}>Manage Your Store</h2>
                <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.95rem' }}>Quick access to dashboard, products, orders, users and categories.</p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'Dashboard',  icon: <FaTachometerAlt />,  path: '/admin/dashboard' },
                  { label: 'Products',   icon: <FaBoxOpen />,        path: '/admin/products' },
                  { label: 'Orders',     icon: <FaClipboardList />,  path: '/admin/orders' },
                  { label: 'Users',      icon: <FaUsers />,          path: '/admin/users' },
                  { label: 'Categories', icon: <FaLayerGroup />,     path: '/admin/categories' },
                ].map(({ label, icon, path }) => (
                  <Link key={path} to={path} style={{ textDecoration: 'none' }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      background: 'rgba(255,255,255,0.1)', color: '#fff',
                      border: '1px solid rgba(255,255,255,0.2)', borderRadius: '10px',
                      padding: '0.6rem 1.1rem', fontSize: '0.875rem', fontWeight: 600,
                      transition: 'all 0.2s', cursor: 'pointer',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#f59e0b'; e.currentTarget.style.borderColor = '#f59e0b'; e.currentTarget.style.color = '#1e293b'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#fff'; }}
                    >
                      {icon} {label}
                    </div>
                  </Link>
                ))}
                <Link to="/admin/dashboard" style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    background: '#f59e0b', color: '#1e293b',
                    borderRadius: '10px', padding: '0.6rem 1.25rem',
                    fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer',
                  }}>
                    Open Admin <FaArrowRight />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.05) 0%, rgba(255, 182, 39, 0.05) 100%)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.75rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '2rem' }}>
              Quality Guaranteed
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--gray-600)', marginBottom: '3rem', lineHeight: 1.8 }}>
              All our products come with quality assurance and customer support.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', background: 'var(--gradient-primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', boxShadow: 'var(--shadow-md)' }}>
                  🚚
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>Fast Delivery</h3>
                <p style={{ color: 'var(--gray-600)' }}>Nationwide shipping available</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', background: 'var(--gradient-primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', boxShadow: 'var(--shadow-md)' }}>
                  ✅
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>Authentic Products</h3>
                <p style={{ color: 'var(--gray-600)' }}>100% genuine items</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', background: 'var(--gradient-primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', boxShadow: 'var(--shadow-md)' }}>
                  🤝
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>Expert Support</h3>
                <p style={{ color: 'var(--gray-600)' }}>24/7 customer service</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
