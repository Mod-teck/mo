import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const Sales = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState('all');

  useEffect(() => {
    setLoading(true);
    const url = range === 'all' ? '/orders' : `/orders?range=${range}`;
    API.get(url)
      .then(({ data }) => setOrders(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [range]);

  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((s, o) => s + (o.totalAmount || 0), 0);

  const countByStatus = (status) => orders.filter(o => o.status === status).length;

  return (
    <OwnerLayout pageTitle="Sales Reports">
      <div className="page-header">
        <div><h2>Sales Reports</h2><p>Overall revenue and order analytics across all branches.</p></div>
        <div style={{ display: 'flex', gap: '.5rem' }}>
          {['all','daily','weekly','monthly'].map(r => (
            <button key={r} onClick={() => setRange(r)}
              className="btn btn-sm"
              style={{
                background: range === r ? 'var(--clr-primary)' : 'var(--clr-surface-2)',
                color: range === r ? '#000' : 'var(--clr-text-muted)',
                border: '1px solid var(--clr-border)',
                textTransform: 'capitalize',
              }}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-label">Total Revenue</div>
          <div className="stat-value" style={{ color: 'var(--clr-success)' }}>${totalRevenue.toFixed(2)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{orders.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-label">Completed</div>
          <div className="stat-value" style={{ color: 'var(--clr-success)' }}>{countByStatus('completed')}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-label">Pending</div>
          <div className="stat-value" style={{ color: 'var(--clr-primary)' }}>{countByStatus('pending')}</div>
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header"><h3>Order History</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>Order ID</th><th>Branch</th><th>Placed By</th><th>Type</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '.78rem', color: 'var(--clr-text-muted)' }}>#{o._id.slice(-6)}</td>
                  <td>{o.branchID?.name}</td>
                  <td>{o.placedBy?.username}</td>
                  <td style={{ textTransform: 'capitalize' }}>{o.orderType}</td>
                  <td style={{ fontWeight: 600 }}>${o.totalAmount?.toFixed(2)}</td>
                  <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                  <td style={{ color: 'var(--clr-text-muted)', fontSize: '.82rem' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>No orders yet</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </OwnerLayout>
  );
};

export default Sales;
