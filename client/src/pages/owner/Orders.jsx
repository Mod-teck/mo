import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    API.get('/orders')
      .then(({ data }) => setOrders(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = typeFilter === 'all' ? orders : orders.filter(o => o.orderType === typeFilter);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await API.patch(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status: data.status } : o));
    } catch {}
  };

  return (
    <OwnerLayout pageTitle="Order Management">
      <div className="page-header">
        <div><h2>Orders</h2><p>Branch orders and main warehouse orders.</p></div>
        <div style={{ display: 'flex', gap: '.5rem' }}>
          {['all', 'branch', 'warehouse'].map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className="btn btn-sm"
              style={{
                background: typeFilter === t ? 'var(--clr-primary)' : 'var(--clr-surface-2)',
                color: typeFilter === t ? '#000' : 'var(--clr-text-muted)',
                border: '1px solid var(--clr-border)',
                textTransform: 'capitalize',
              }}>
              {t === 'all' ? 'All Orders' : `${t} orders`}
            </button>
          ))}
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header"><h3>Orders ({filtered.length})</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>#</th><th>Branch</th><th>Type</th><th>Placed By</th><th>Items</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '.78rem', color: 'var(--clr-text-muted)' }}>{o._id.slice(-6)}</td>
                  <td>{o.branch?.name}</td>
                  <td style={{ textTransform: 'capitalize' }}>{o.orderType}</td>
                  <td>{o.placedBy?.username}</td>
                  <td>{o.items?.length}</td>
                  <td>${o.totalAmount?.toFixed(2)}</td>
                  <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                  <td>
                    <select
                      value={o.status}
                      onChange={e => updateStatus(o._id, e.target.value)}
                      style={{
                        background: 'var(--clr-surface-2)',
                        border: '1px solid var(--clr-border)',
                        color: 'var(--clr-text)',
                        borderRadius: '4px',
                        padding: '.25rem .4rem',
                        fontSize: '.8rem',
                      }}>
                      {['pending','confirmed','in-progress','completed','cancelled'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>No orders</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </OwnerLayout>
  );
};

export default Orders;
