import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FaStar, FaRegStar, FaCartPlus, FaEye } from 'react-icons/fa';
import { addToCart } from '../store/slices/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const formatPrice = (price) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  const discountedPrice = product.discount > 0
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: product.images && product.images[0] ? product.images[0].url : '',
      price: discountedPrice,
      stock: product.stock,
      quantity: 1
    }));
  };

  // Generate star rating
  const renderStars = () => {
    const stars = [];
    const rating = Math.floor(product.rating || 0);
    for (let i = 0; i < 5; i++) {
      stars.push(
        i < rating ? <FaStar key={i} /> : <FaRegStar key={i} />
      );
    }
    return stars;
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="product-image-wrapper">
          <div className="product-image-container">
            {product.images && product.images[0] ? (
              <img src={product.images[0].url} alt={product.name} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-100)', color: 'var(--gray-400)' }}>
                No Image
              </div>
            )}
          </div>
          {product.discount > 0 && (
            <div className="product-badge">Sale</div>
          )}
          <div className="product-quick-view">
            <button className="quick-view-btn" onClick={(e) => e.preventDefault()}>
              <FaEye />
              Quick View
            </button>
          </div>
        </div>

        <div className="product-info">
          <div className="product-category">
            {product.category?.name || 'Hardware'}
          </div>
          <div className="product-name">{product.name}</div>
          <div className="product-brand">{product.brand}</div>

          <div className="product-rating">
            <div className="stars">
              {renderStars()}
            </div>
            <span className="rating-text">
              {(product.rating || 0).toFixed(1)} ({product.numReviews || 0})
            </span>
          </div>

          <div className="product-footer">
            <div className="product-pricing">
              <div className="current-price">{formatPrice(discountedPrice)}</div>
              {product.discount > 0 && (
                <div className="old-price">{formatPrice(product.price)}</div>
              )}
            </div>
            <button
              className="add-cart-btn"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              title="Add to Cart"
            >
              <FaCartPlus />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
