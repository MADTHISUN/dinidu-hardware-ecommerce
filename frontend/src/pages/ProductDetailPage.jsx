import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';
import Message from '../components/Message';
import { addToCart } from '../store/slices/cartSlice';
import * as productService from '../services/productService';
import { FaStar } from 'react-icons/fa';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      price: product.discount > 0
        ? product.price - (product.price * product.discount / 100)
        : product.price,
      image: product.images[0]?.url || '',
      quantity,
      stock: product.stock
    }));
    toast.success('Added to cart!');
  };

  const formatPrice = (price) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  if (loading) return <Loading />;
  if (error) return <Message type="error">{error}</Message>;
  if (!product) return <Message>Product not found</Message>;

  const discountedPrice = product.discount > 0
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  return (
    <div className="product-detail-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-outline">
          Go Back
        </button>

        <div className="product-detail">
          <div className="product-image-section">
            {product.images && product.images[0] ? (
              <img src={product.images[0].url} alt={product.name} />
            ) : (
              <div className="no-image">No Image</div>
            )}
          </div>

          <div className="product-info-section">
            <h1>{product.name}</h1>
            <p className="brand">Brand: {product.brand}</p>

            <div className="rating">
              <FaStar className="star" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="reviews">({product.numReviews} reviews)</span>
            </div>

            <div className="price-section">
              {product.discount > 0 ? (
                <>
                  <span className="original-price">{formatPrice(product.price)}</span>
                  <span className="discounted-price">{formatPrice(discountedPrice)}</span>
                  <span className="discount-badge">{product.discount}% OFF</span>
                </>
              ) : (
                <span className="price">{formatPrice(product.price)}</span>
              )}
            </div>

            <p className="description">{product.description}</p>

            <div className="product-meta">
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>SKU:</strong> {product.sku}</p>
              <p><strong>Warranty:</strong> {product.warranty}</p>
              {product.stock > 0 ? (
                <p className="in-stock"><strong>Status:</strong> In Stock ({product.stock} available)</p>
              ) : (
                <p className="out-of-stock"><strong>Status:</strong> Out of Stock</p>
              )}
            </div>

            {product.stock > 0 && (
              <div className="add-to-cart-section">
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="form-control"
                  >
                    {[...Array(Math.min(product.stock, 10)).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <button onClick={addToCartHandler} className="btn btn-primary">
                  Add to Cart
                </button>
              </div>
            )}

            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="specifications">
                <h3>Specifications</h3>
                <table>
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key}>
                        <td><strong>{key}:</strong></td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
