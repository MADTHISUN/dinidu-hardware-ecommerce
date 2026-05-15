import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import Message from '../components/Message';
import { productListStart, productListSuccess, productListFail } from '../store/slices/productSlice';
import * as productService from '../services/productService';
import * as categoryService from '../services/categoryService';
import {
  FaSearch, FaFilter, FaSlidersH, FaTimes, FaBoxOpen,
  FaSortAmountDown, FaLayerGroup, FaTag, FaChevronDown
} from 'react-icons/fa';

const CATEGORY_COLORS = {
  'Power Tools':        { bg: '#fff7ed', accent: '#ea580c', icon: '⚡' },
  'Hand Tools':         { bg: '#fef9c3', accent: '#ca8a04', icon: '🔨' },
  'Electrical':         { bg: '#eff6ff', accent: '#2563eb', icon: '💡' },
  'Plumbing':           { bg: '#f0fdf4', accent: '#16a34a', icon: '🔧' },
  'Paint & Supplies':   { bg: '#fdf4ff', accent: '#9333ea', icon: '🎨' },
  'Safety Equipment':   { bg: '#fff1f2', accent: '#e11d48', icon: '🦺' },
  'Garden & Outdoor':   { bg: '#f0fdf4', accent: '#15803d', icon: '🌿' },
  'Hardware & Fasteners':{ bg: '#f8fafc', accent: '#475569', icon: '🔩' },
  'Building Materials': { bg: '#fefce8', accent: '#a16207', icon: '🏗️' },
};

const ProductPage = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.product);
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [categories, setCategories] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sortBy, setSortBy] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const fetchTimerRef = useRef(null);

  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    clearTimeout(fetchTimerRef.current);
    fetchTimerRef.current = setTimeout(async () => {
      try {
        dispatch(productListStart());
        const data = await productService.getProducts(keyword, category);
        let filtered = data.products.filter(p => p.price >= minPrice && p.price <= maxPrice);
        if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
        else if (sortBy === 'newest') filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        dispatch(productListSuccess({ ...data, products: filtered }));
      } catch (err) {
        dispatch(productListFail(err.response?.data?.message || err.message));
      }
    }, 400);
    return () => clearTimeout(fetchTimerRef.current);
  }, [dispatch, keyword, category, minPrice, maxPrice, sortBy]);

  const clearFilters = () => {
    setKeyword(''); setCategory(''); setMinPrice(0); setMaxPrice(100000); setSortBy('');
  };

  const hasActiveFilters = keyword || category || minPrice > 0 || maxPrice < 100000 || sortBy;

  const pricePercMin = (minPrice / 100000) * 100;
  const pricePercMax = (maxPrice / 100000) * 100;

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <style>{`
        .pp-search:focus { outline: none; border-color: #ff6b35 !important; box-shadow: 0 0 0 3px rgba(255,107,53,0.15) !important; }
        .pp-select:focus { outline: none; border-color: #ff6b35 !important; box-shadow: 0 0 0 3px rgba(255,107,53,0.15) !important; }
        .cat-chip:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.12) !important; }
        .cat-chip.active { transform: translateY(-2px); }
        .pp-range { -webkit-appearance: none; appearance: none; height: 4px; border-radius: 4px; background: transparent; cursor: pointer; }
        .pp-range::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #ff6b35; border: 3px solid white; box-shadow: 0 2px 6px rgba(255,107,53,0.4); cursor: pointer; transition: transform 0.15s; }
        .pp-range::-webkit-slider-thumb:hover { transform: scale(1.2); }
        .pp-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.1) !important; }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        padding: '3.5rem 2rem 4rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.25) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: '-40px', left: '10%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,107,53,0.15)', border: '1px solid rgba(255,107,53,0.3)', borderRadius: '999px', padding: '0.4rem 1rem', marginBottom: '1rem', color: '#ff6b35', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            <FaBoxOpen /> All Products
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 900, margin: '0 0 0.75rem', letterSpacing: '-0.02em' }}>
            Explore Our Hardware
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', margin: '0 auto', maxWidth: '520px' }}>
            Professional-grade tools and supplies for every job
          </p>

          {/* Hero search */}
          <div style={{ maxWidth: '580px', margin: '2rem auto 0', position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)', fontSize: '1rem', zIndex: 1 }} />
            <input
              className="pp-search"
              type="text"
              placeholder="Search tools, brands, categories..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              style={{
                width: '100%', padding: '1rem 1rem 1rem 3.25rem',
                background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
                border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: '14px',
                color: '#fff', fontSize: '1rem', boxSizing: 'border-box',
                transition: 'all 0.2s',
              }}
            />
            {keyword && (
              <button onClick={() => setKeyword('')} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '1rem', padding: '0.25rem' }}>
                <FaTimes />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '1rem 2rem', overflowX: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'nowrap', minWidth: 'max-content' }}>
          <button
            className={`cat-chip${!category ? ' active' : ''}`}
            onClick={() => setCategory('')}
            style={{
              padding: '0.45rem 1rem', borderRadius: '999px', border: '2px solid',
              borderColor: !category ? '#ff6b35' : '#e2e8f0',
              background: !category ? '#fff7f5' : '#fff',
              color: !category ? '#ff6b35' : '#64748b',
              fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
              transition: 'all 0.2s', whiteSpace: 'nowrap',
            }}
          >
            All Items
          </button>
          {categories.map(cat => {
            const meta = CATEGORY_COLORS[cat.name] || { bg: '#f8fafc', accent: '#475569', icon: '📦' };
            const isActive = category === cat.name;
            return (
              <button
                key={cat._id}
                className={`cat-chip${isActive ? ' active' : ''}`}
                onClick={() => setCategory(isActive ? '' : cat.name)}
                style={{
                  padding: '0.45rem 1rem', borderRadius: '999px', border: '2px solid',
                  borderColor: isActive ? meta.accent : '#e2e8f0',
                  background: isActive ? meta.bg : '#fff',
                  color: isActive ? meta.accent : '#64748b',
                  fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                  boxShadow: isActive ? `0 2px 8px ${meta.accent}30` : 'none',
                }}
              >
                {meta.icon} {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Filter bar */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {/* Sort */}
          <div style={{ position: 'relative', minWidth: '190px' }}>
            <FaSortAmountDown style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '0.85rem', zIndex: 1 }} />
            <FaChevronDown style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '0.75rem', pointerEvents: 'none', zIndex: 1 }} />
            <select
              className="pp-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: '100%', padding: '0.7rem 2.5rem 0.7rem 2.5rem',
                border: '1.5px solid #e2e8f0', borderRadius: '12px',
                background: '#fff', color: '#1e293b', fontWeight: 600,
                fontSize: '0.875rem', cursor: 'pointer', appearance: 'none',
                transition: 'all 0.2s',
              }}
            >
              <option value="">Sort By</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Price toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.7rem 1.2rem', borderRadius: '12px',
              border: `1.5px solid ${showFilters ? '#ff6b35' : '#e2e8f0'}`,
              background: showFilters ? '#fff7f5' : '#fff',
              color: showFilters ? '#ff6b35' : '#64748b',
              fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <FaSlidersH /> Price Filter
          </button>

          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.7rem 1.2rem', borderRadius: '12px',
                border: '1.5px solid #fee2e2', background: '#fff5f5',
                color: '#ef4444', fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <FaTimes /> Clear All
            </button>
          )}

          {/* Result count */}
          <div style={{ marginLeft: 'auto', color: '#64748b', fontSize: '0.875rem', fontWeight: 600 }}>
            {loading ? '' : `${products.length} product${products.length !== 1 ? 's' : ''} found`}
          </div>
        </div>

        {/* Price range panel */}
        {showFilters && (
          <div style={{
            background: '#fff', borderRadius: '16px', padding: '1.5rem 1.75rem',
            border: '1.5px solid #e2e8f0', marginBottom: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            animation: 'fadeInUp 0.25s ease',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #ff6b35, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaTag style={{ color: '#fff', fontSize: '0.75rem' }} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#1e293b', fontSize: '0.95rem' }}>Price Range</div>
                <div style={{ color: '#ff6b35', fontWeight: 700, fontSize: '0.85rem' }}>
                  Rs. {minPrice.toLocaleString()} — Rs. {maxPrice.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Dual slider track */}
            <div style={{ position: 'relative', height: '4px', background: '#e2e8f0', borderRadius: '4px', margin: '0.75rem 0 1.25rem' }}>
              <div style={{
                position: 'absolute', height: '100%', borderRadius: '4px',
                background: 'linear-gradient(90deg, #ff6b35, #f59e0b)',
                left: `${pricePercMin}%`, width: `${pricePercMax - pricePercMin}%`,
              }} />
              <input className="pp-range" type="range" min="0" max="100000" value={minPrice}
                onChange={(e) => { const v = Number(e.target.value); if (v < maxPrice) setMinPrice(v); }}
                style={{ position: 'absolute', width: '100%', top: '-7px', left: 0 }}
              />
              <input className="pp-range" type="range" min="0" max="100000" value={maxPrice}
                onChange={(e) => { const v = Number(e.target.value); if (v > minPrice) setMaxPrice(v); }}
                style={{ position: 'absolute', width: '100%', top: '-7px', left: 0 }}
              />
            </div>

            {/* Quick price buttons */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[[0,5000,'Under Rs. 5K'],[5000,20000,'Rs. 5K-20K'],[20000,50000,'Rs. 20K-50K'],[50000,100000,'Rs. 50K+']].map(([mn,mx,label]) => (
                <button key={label} onClick={() => { setMinPrice(mn); setMaxPrice(mx); }}
                  style={{
                    padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.78rem',
                    fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s',
                    border: `1.5px solid ${minPrice === mn && maxPrice === mx ? '#ff6b35' : '#e2e8f0'}`,
                    background: minPrice === mn && maxPrice === mx ? '#fff7f5' : '#f8fafc',
                    color: minPrice === mn && maxPrice === mx ? '#ff6b35' : '#64748b',
                  }}
                >{label}</button>
              ))}
            </div>
          </div>
        )}

        {/* Active filter tags */}
        {hasActiveFilters && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {category && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.85rem', borderRadius: '999px', background: '#eff6ff', border: '1px solid #bfdbfe', color: '#2563eb', fontSize: '0.8rem', fontWeight: 700 }}>
                <FaLayerGroup /> {category}
                <button onClick={() => setCategory('')} style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', padding: 0, lineHeight: 1 }}><FaTimes /></button>
              </span>
            )}
            {sortBy && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.85rem', borderRadius: '999px', background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', fontSize: '0.8rem', fontWeight: 700 }}>
                <FaSortAmountDown /> {sortBy === 'newest' ? 'Newest' : sortBy === 'price-low' ? 'Price ↑' : sortBy === 'price-high' ? 'Price ↓' : 'Top Rated'}
                <button onClick={() => setSortBy('')} style={{ background: 'none', border: 'none', color: '#16a34a', cursor: 'pointer', padding: 0, lineHeight: 1 }}><FaTimes /></button>
              </span>
            )}
            {(minPrice > 0 || maxPrice < 100000) && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.85rem', borderRadius: '999px', background: '#fff7ed', border: '1px solid #fed7aa', color: '#ea580c', fontSize: '0.8rem', fontWeight: 700 }}>
                <FaTag /> Rs.{minPrice.toLocaleString()}–{maxPrice.toLocaleString()}
                <button onClick={() => { setMinPrice(0); setMaxPrice(100000); }} style={{ background: 'none', border: 'none', color: '#ea580c', cursor: 'pointer', padding: 0, lineHeight: 1 }}><FaTimes /></button>
              </span>
            )}
          </div>
        )}

        {/* Products */}
        {loading ? (
          <div style={{ padding: '4rem 0' }}><Loading /></div>
        ) : error ? (
          <Message type="error">{error}</Message>
        ) : products.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {products.map((product, i) => (
              <div key={product._id} className="pp-card" style={{ transition: 'all 0.2s', borderRadius: '16px', animation: `fadeInUp 0.3s ease ${i * 0.04}s both` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>🔍</div>
            <h3 style={{ color: '#1e293b', fontWeight: 800, marginBottom: '0.5rem' }}>No products found</h3>
            <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>Try adjusting your search or filters</p>
            <button onClick={clearFilters} style={{ padding: '0.75rem 2rem', background: 'linear-gradient(135deg, #ff6b35, #f59e0b)', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' }}>
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
