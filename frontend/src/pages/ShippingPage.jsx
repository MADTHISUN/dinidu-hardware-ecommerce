import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../store/slices/cartSlice';
import {
  FaTruck, FaCreditCard, FaClipboardList,
  FaUser, FaPhoneAlt, FaMapMarkerAlt, FaCity,
  FaMailBulk, FaStickyNote, FaChevronRight, FaHome
} from 'react-icons/fa';

const ShippingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { shippingAddress } = useSelector((state) => state.cart);

  const [fullName, setFullName] = useState(shippingAddress?.fullName || '');
  const [address, setAddress] = useState(shippingAddress?.address || '');
  const [city, setCity] = useState(shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
  const [phone, setPhone] = useState(shippingAddress?.phone || '');
  const [notes, setNotes] = useState(shippingAddress?.notes || '');

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ fullName, address, city, postalCode, phone, notes }));
    navigate('/payment');
  };

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className="checkout-step active">
            <div className="step-icon"><FaTruck /></div>
            <span>Shipping</span>
          </div>
          <div className="step-divider" />
          <div className="checkout-step">
            <div className="step-icon"><FaCreditCard /></div>
            <span>Payment</span>
          </div>
          <div className="step-divider" />
          <div className="checkout-step">
            <div className="step-icon"><FaClipboardList /></div>
            <span>Place Order</span>
          </div>
        </div>

        <div className="checkout-layout">
          <div className="checkout-form-card">
            <div className="form-card-header">
              <FaTruck className="form-header-icon" />
              <div>
                <h2>Delivery Address</h2>
                <p>Where should we deliver your order?</p>
              </div>
            </div>

            <form onSubmit={submitHandler}>
              <div className="form-row-2">
                <div className="form-field">
                  <label><FaUser /> Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Fernando"
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label><FaPhoneAlt /> Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-field">
                <label><FaHome /> Address Line</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="No. 45, Main Street, Colombo 03"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label><FaCity /> City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Colombo"
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label><FaMailBulk /> Postal Code</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10000"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-field">
                <label><FaStickyNote /> Delivery Notes <span className="optional">(Optional)</span></label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Gate code, landmark, special instructions..."
                  rows={3}
                  className="form-input form-textarea"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Continue to Payment <FaChevronRight />
              </button>
            </form>
          </div>

          <div className="checkout-info-card">
            <h3><FaTruck /> Delivery Info</h3>
            <div className="info-item">
              <div className="info-icon" style={{ background: 'rgba(6,214,160,0.1)', color: 'var(--success)' }}>
                <FaTruck />
              </div>
              <div>
                <strong>Free Delivery</strong>
                <p>On orders over Rs. 5,000</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon" style={{ background: 'rgba(255,107,53,0.1)', color: 'var(--secondary)' }}>
                <FaMapMarkerAlt />
              </div>
              <div>
                <strong>Delivery Areas</strong>
                <p>All districts in Sri Lanka</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon" style={{ background: 'rgba(17,138,178,0.1)', color: 'var(--info)' }}>
                <FaPhoneAlt />
              </div>
              <div>
                <strong>Need Help?</strong>
                <p>+94 77 123 4567</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPage;
