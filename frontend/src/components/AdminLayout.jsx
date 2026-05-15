import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import {
  FaTachometerAlt, FaBox, FaShoppingBag, FaUsers,
  FaLayerGroup, FaSignOutAlt, FaTools, FaBars, FaTimes,
  FaChevronRight, FaUserCircle, FaShieldAlt, FaStore
} from 'react-icons/fa';

const NAV = [
  { path: '/admin/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
  { path: '/admin/products', icon: <FaBox />,            label: 'Products'  },
  { path: '/admin/orders',   icon: <FaShoppingBag />,   label: 'Orders'    },
  { path: '/admin/users',    icon: <FaUsers />,          label: 'Users'     },
  { path: '/admin/categories', icon: <FaLayerGroup />,  label: 'Categories'},
];

export default function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector(s => s.auth);

  const handleLogout = () => { dispatch(logout()); navigate('/'); };

  const Sidebar = ({ mobile = false }) => (
    <aside className={`admin-sidebar ${collapsed && !mobile ? 'collapsed' : ''} ${mobile ? 'mobile-sidebar' : ''}`}>
      {/* Brand */}
      <div className="admin-sidebar-brand">
        <div className="admin-brand-icon"><FaTools /></div>
        {(!collapsed || mobile) && (
          <div className="admin-brand-text">
            <span>Dinidu</span>
            <small>Admin Panel</small>
          </div>
        )}
        {!mobile && (
          <button className="admin-collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <FaChevronRight /> : <FaTimes />}
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="admin-nav">
        {NAV.map(item => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`admin-nav-item ${active ? 'active' : ''}`}
              title={collapsed && !mobile ? item.label : ''}
              onClick={() => mobile && setMobileOpen(false)}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              {(!collapsed || mobile) && <span className="admin-nav-label">{item.label}</span>}
              {active && !collapsed && <span className="admin-nav-dot" />}
            </Link>
          );
        })}
      </nav>

      {/* View Site */}
      <div className="admin-sidebar-mid">
        <Link to="/" className="admin-nav-item view-site-link" onClick={() => mobile && setMobileOpen(false)}>
          <span className="admin-nav-icon"><FaStore /></span>
          {(!collapsed || mobile) && <span className="admin-nav-label">View Site</span>}
        </Link>
      </div>

      {/* User */}
      <div className="admin-sidebar-footer">
        <div className="admin-user-info">
          <div className="admin-user-avatar">
            {userInfo?.name?.charAt(0).toUpperCase()}
          </div>
          {(!collapsed || mobile) && (
            <div className="admin-user-details">
              <strong>{userInfo?.name}</strong>
              <span><FaShieldAlt /> Admin</span>
            </div>
          )}
        </div>
        <button className="admin-logout-btn" onClick={handleLogout} title="Logout">
          <FaSignOutAlt />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );

  return (
    <div className={`admin-layout ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="admin-mobile-overlay" onClick={() => setMobileOpen(false)}>
          <div onClick={e => e.stopPropagation()}>
            <Sidebar mobile />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">
          <button className="admin-hamburger" onClick={() => setMobileOpen(true)}>
            <FaBars />
          </button>
          <div className="admin-topbar-title">
            {NAV.find(n => n.path === location.pathname)?.label || 'Admin'}
          </div>
          <div className="admin-topbar-right">
            <div className="admin-topbar-user">
              <FaUserCircle />
              <span>{userInfo?.name}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="admin-page-body">
          {children}
        </div>
      </div>
    </div>
  );
}
