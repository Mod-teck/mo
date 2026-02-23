import { useState, useEffect } from 'react';
import ManagerLayout from '../../layouts/ManagerLayout';
import API from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

const BranchOverview = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders')
      .then(({ data }) => setOrders(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const pending = orders.filter(o => o.status === 'pending').length;
  const completed = orders.filter(o => o.status === 'completed').length;
  const revenue = orders.filter(o => o.status === 'completed').reduce((s, o) => s + o.totalAmount, 0);

  return (
    <ManagerLayout pageTitle="My Branch">
      <div className="page-header">
        <div>
          <h2>Branch Overview</h2>
          <p>Your branch activity and order summary for today.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏪</div>
          <div className="stat-label">Branch</div>
          <div className="stat-value" style={{ fontSize: '1.2rem', color: 'var(--clr-info)' }}>{user?.branchID?.name || 'Unassigned'}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-label">Pending Orders</div>
          <div className="stat-value" style={{ color: 'var(--clr-primary)' }}>{pending}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-label">Completed Orders</div>
          <div className="stat-value" style={{ color: 'var(--clr-success)' }}>{completed}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-label">Revenue</div>
          <div className="stat-value" style={{ color: 'var(--clr-success)' }}>${revenue.toFixed(2)}</div>
        </div>
      </div>

      <div className="table-wrapper">
        <div className="table-header"><h3>Recent Orders</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>#</th><th>Type</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {orders.slice(0, 15).map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '.78rem', color: 'var(--clr-text-muted)' }}>{o._id.slice(-6)}</td>
                  <td style={{ textTransform: 'capitalize' }}>{o.orderType}</td>
                  <td>{o.items?.length}</td>
                  <td>${o.totalAmount?.toFixed(2)}</td>
                  <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                  <td style={{ color: 'var(--clr-text-muted)', fontSize: '.82rem' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>No orders yet</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </ManagerLayout>
  );
};

export default BranchOverview;
