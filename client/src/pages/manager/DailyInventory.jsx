import { useState, useEffect } from 'react';
import ManagerLayout from '../../layouts/ManagerLayout';
import API from '../../api/axios';

const DailyInventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/inventory')
      .then(({ data }) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <ManagerLayout pageTitle="Daily Inventory">
      <div className="page-header">
        <div>
          <h2>Daily Inventory</h2>
          <p>Current stock levels at your branch — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-label">Total SKUs</div>
          <div className="stat-value">{products.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-label">Low Branch Stock</div>
          <div className="stat-value" style={{ color: 'var(--clr-danger)' }}>
            {products.filter(p => {
              const stock = p.branchStocks?.[0]?.quantity ?? 0;
              return stock < 10;
            }).length}
          </div>
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header"><h3>Branch Stock Audit</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>Product</th><th>Category</th><th>Unit</th><th>Branch Stock</th><th>Alert</th></tr></thead>
            <tbody>
              {products.map(p => {
                const qty = p.branchStocks?.[0]?.quantity ?? 0;
                return (
                  <tr key={p._id}>
                    <td><strong>{p.name}</strong></td>
                    <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                    <td>{p.unit}</td>
                    <td style={{ fontWeight: 600, color: qty < 10 ? 'var(--clr-danger)' : 'var(--clr-success)' }}>{qty}</td>
                    <td>{qty < 10
                      ? <span className="badge badge-cancelled">Reorder</span>
                      : <span className="badge badge-completed">OK</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </ManagerLayout>
  );
};

export default DailyInventory;
