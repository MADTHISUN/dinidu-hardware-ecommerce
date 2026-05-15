import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { loginStart, loginSuccess, loginFail } from '../store/slices/authSlice';
import * as authService from '../services/authService';
import { FaEnvelope, FaLock, FaTools, FaArrowRight, FaEye, FaEyeSlash, FaShieldAlt, FaUser } from 'react-icons/fa';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { userInfo, loading } = useSelector((state) => state.auth);
  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    if (userInfo) navigate(redirect);
  }, [navigate, userInfo, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(loginStart());
      const data = await authService.login(email, password);
      dispatch(loginSuccess(data));
      toast.success('Logged in successfully!');
      navigate(redirect);
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      dispatch(loginFail(message));
      toast.error(message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated background blobs */}
      <div style={{
        position: 'absolute', top: '-80px', left: '-80px',
        width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,107,53,0.35) 0%, transparent 70%)',
        animation: 'blobFloat 6s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '-100px', right: '-60px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
        animation: 'blobFloat 8s ease-in-out infinite reverse',
      }} />
      <div style={{
        position: 'absolute', top: '50%', left: '60%',
        width: '200px', height: '200px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)',
        animation: 'blobFloat 5s ease-in-out infinite 2s',
      }} />

      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .login-input:focus {
          outline: none;
          border-color: #ff6b35 !important;
          box-shadow: 0 0 0 3px rgba(255,107,53,0.2) !important;
        }
        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255,107,53,0.5) !important;
        }
        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .demo-chip:hover {
          background: rgba(255,255,255,0.12) !important;
          cursor: pointer;
        }
      `}</style>

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: '440px',
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
        overflow: 'hidden',
        animation: 'slideUp 0.5s ease forwards',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Top accent bar */}
        <div style={{
          height: '4px',
          background: 'linear-gradient(90deg, #ff6b35, #f59e0b, #6366f1, #ff6b35)',
          backgroundSize: '300% 100%',
          animation: 'shimmer 3s linear infinite',
        }} />

        <div style={{ padding: '2.5rem 2.5rem 2rem' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '70px', height: '70px', borderRadius: '20px',
              background: 'linear-gradient(135deg, #ff6b35, #f59e0b)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem',
              boxShadow: '0 8px 24px rgba(255,107,53,0.4)',
              fontSize: '1.8rem', color: '#fff',
            }}>
              <FaTools />
            </div>
            <h1 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 800, margin: '0 0 0.25rem' }}>
              Welcome Back
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', margin: 0 }}>
              Sign in to Dinidu Hardware
            </p>
          </div>

          {/* Form */}
          <form onSubmit={submitHandler} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Email */}
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <FaEnvelope style={{
                  position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                  color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem',
                }} />
                <input
                  className="login-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%', padding: '0.85rem 1rem 0.85rem 2.75rem',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '12px', color: '#fff',
                    fontSize: '0.95rem', transition: 'all 0.2s',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <FaLock style={{
                  position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                  color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem',
                }} />
                <input
                  className="login-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: '100%', padding: '0.85rem 3rem 0.85rem 2.75rem',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '12px', color: '#fff',
                    fontSize: '0.95rem', transition: 'all 0.2s',
                    boxSizing: 'border-box',
                  }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{
                  position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)',
                  cursor: 'pointer', fontSize: '0.9rem', padding: 0,
                }}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="login-btn"
              disabled={loading}
              style={{
                width: '100%', padding: '1rem',
                background: 'linear-gradient(135deg, #ff6b35, #f59e0b)',
                border: 'none', borderRadius: '12px',
                color: '#fff', fontSize: '1rem', fontWeight: 700,
                cursor: 'pointer', transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(255,107,53,0.35)',
                marginTop: '0.25rem',
              }}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                  Signing in...
                </span>
              ) : (
                <><span>Sign In</span><FaArrowRight /></>
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.75rem 0 1.25rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
            <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem' }}>or</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
          </div>

          {/* Demo accounts */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', textAlign: 'center', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Demo Accounts
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <div className="demo-chip" onClick={() => { setEmail('admin@dinidu.com'); setPassword('admin123'); }} style={{
                flex: 1, padding: '0.75rem', borderRadius: '12px',
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.2s', textAlign: 'center',
              }}>
                <FaShieldAlt style={{ color: '#f59e0b', fontSize: '1.1rem', marginBottom: '0.35rem', display: 'block', margin: '0 auto 0.35rem' }} />
                <div style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700 }}>Admin</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>admin@dinidu.com</div>
              </div>
              <div className="demo-chip" onClick={() => { setEmail('john@example.com'); setPassword('password123'); }} style={{
                flex: 1, padding: '0.75rem', borderRadius: '12px',
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.2s', textAlign: 'center',
              }}>
                <FaUser style={{ color: '#6366f1', fontSize: '1.1rem', marginBottom: '0.35rem', display: 'block', margin: '0 auto 0.35rem' }} />
                <div style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700 }}>User</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>john@example.com</div>
              </div>
            </div>
          </div>

          {/* Register link */}
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', margin: 0 }}>
            New here?{' '}
            <Link
              to={redirect ? `/register?redirect=${redirect}` : '/register'}
              style={{ color: '#ff6b35', fontWeight: 700, textDecoration: 'none' }}
            >
              Create an account →
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .login-input::placeholder { color: rgba(255,255,255,0.25); }
      `}</style>
    </div>
  );
};

export default LoginPage;
