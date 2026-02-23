import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ownerNav = [
  { label: 'Overview', path: '/owner/dashboard', icon: '📊' },
  { label: 'Branches', path: '/owner/branches', icon: '🏪' },
  { label: 'Inventory & Audit', path: '/owner/inventory', icon: '📦' },
  { label: 'Employees', path: '/owner/employees', icon: '👥' },
  { label: 'Warehouse Stock', path: '/owner/warehouse', icon: '🏭' },
  { label: 'Branch Stock', path: '/owner/branch-stock', icon: '📋' },
  { label: 'Sales Reports', path: '/owner/sales', icon: '📈' },
  { label: 'Orders', path: '/owner/orders', icon: '🛒' },
];

const OwnerLayout = ({ children, pageTitle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.username?.slice(0, 2).toUpperCase() || 'OW';

  return (
    <div className="dashboard">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">🍽️</div>
          <div>
            <h2>Restaurant POS</h2>
            <p>Owner Panel</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Navigation</div>
          {ownerNav.map((item) => (
            <Link to={item.path} key={item.path}>
              <div className={`nav-item ${pathname === item.path ? 'active' : ''}`}>
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </div>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{initials}</div>
            <div className="user-details">
              <p>{user?.username}</p>
              <span>{user?.role}</span>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout} style={{ width: '100%' }}>
            🚪 Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="main-content">
        <header className="topbar">
          <div>
            <div className="topbar-title">{pageTitle}</div>
            <div className="topbar-meta">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <div className="topbar-right">
            <span className="badge badge-owner">Owner</span>
          </div>
        </header>
        <main className="page">{children}</main>
      </div>
    </div>
  );
};

export default OwnerLayout;
