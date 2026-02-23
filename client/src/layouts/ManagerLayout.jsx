import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const managerNav = [
  { label: 'My Branch', path: '/manager/dashboard', icon: '🏪' },
  { label: 'Daily Inventory', path: '/manager/inventory', icon: '📦' },
];

const ManagerLayout = ({ children, pageTitle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.username?.slice(0, 2).toUpperCase() || 'MG';
  const branchID = user.branchID?._id || user.branchID;
  const branchName = user?.branchID?.name || 'Unassigned';

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">🍽️</div>
          <div>
            <h2>Restaurant POS</h2>
            <p>Manager Panel</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="stat-value" style={{ fontSize: '1.2rem', color: 'var(--clr-info)' }}>{user?.branchID?.name || 'Unassigned'}</div>
          {managerNav.map((item) => (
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

      <div className="main-content">
        <header className="topbar">
          <div>
            <div className="topbar-title">{pageTitle}</div>
            <div className="topbar-meta">Branch: {branchName}</div>
          </div>
          <div className="topbar-right">
            <span className="badge badge-manager">Manager</span>
          </div>
        </header>
        <main className="page">{children}</main>
      </div>
    </div>
  );
};

export default ManagerLayout;
