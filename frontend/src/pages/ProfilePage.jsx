import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { updateProfileSuccess } from '../store/slices/authSlice';
import * as authService from '../services/authService';
import Loading from '../components/Loading';
import {
  FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt,
  FaLock, FaEdit, FaSave, FaShoppingBag,
  FaCheckCircle, FaUserCircle, FaKey, FaHome
} from 'react-icons/fa';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');
  const [phone, setPhone] = useState(userInfo?.phone || '');
  const [address, setAddress] = useState(userInfo?.address || '');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const submitProfileHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await authService.updateUserProfile({ name, email, phone, address });
      dispatch(updateProfileSuccess(data));
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const submitPasswordHandler = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const data = await authService.updateUserProfile({ password: newPassword });
      dispatch(updateProfileSuccess(data));
      toast.success('Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        {/* Header */}
        <div className="profile-hero">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              <FaUserCircle />
            </div>
            {userInfo?.role === 'admin' && (
              <span className="admin-crown">👑 Admin</span>
            )}
          </div>
          <div className="profile-hero-info">
            <h1>{userInfo?.name}</h1>
            <p><FaEnvelope /> {userInfo?.email}</p>
            {userInfo?.phone && <p><FaPhoneAlt /> {userInfo?.phone}</p>}
          </div>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          <button
            className={`profile-tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <FaEdit /> Edit Profile
          </button>
          <button
            className={`profile-tab ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            <FaKey /> Change Password
          </button>
          <Link to="/orders" className="profile-tab">
            <FaShoppingBag /> My Orders
          </Link>
        </div>

        {/* Profile Edit Tab */}
        {activeTab === 'profile' && (
          <div className="profile-form-card">
            <h3><FaUser /> Personal Information</h3>
            <form onSubmit={submitProfileHandler}>
              <div className="form-row-2">
                <div className="form-field">
                  <label><FaUser /> Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="form-field">
                  <label><FaEnvelope /> Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-field">
                  <label><FaPhoneAlt /> Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-input"
                    placeholder="+94 77 123 4567"
                  />
                </div>
                <div className="form-field">
                  <label><FaHome /> Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="form-input"
                    placeholder="Your delivery address"
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <Loading /> : <><FaSave /> Save Changes</>}
              </button>
            </form>
          </div>
        )}

        {/* Password Tab */}
        {activeTab === 'password' && (
          <div className="profile-form-card">
            <h3><FaKey /> Change Password</h3>
            <form onSubmit={submitPasswordHandler}>
              <div className="form-field">
                <label><FaLock /> New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="form-input"
                  placeholder="At least 6 characters"
                  required
                />
              </div>
              <div className="form-field">
                <label><FaLock /> Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-input"
                  placeholder="Repeat your new password"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <Loading /> : <><FaCheckCircle /> Update Password</>}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
