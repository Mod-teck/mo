import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    API.get('/inventory')
      .then(({ data }) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  return (
    <OwnerLayout pageTitle="Inventory & Auditing">
      <div className="page-header">
        <div>
          <h2>Inventory & Auditing</h2>
          <p>Daily, weekly, and monthly stock overview across all branches.</p>
        </div>
        <div style={{ display: 'flex', gap: '.5rem' }}>
          {['all','food','beverage','supplies','other'].map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className="btn btn-sm"
              style={{
                background: filter === cat ? 'var(--clr-primary)' : 'var(--clr-surface-2)',
                color: filter === cat ? '#000' : 'var(--clr-text-muted)',
                border: '1px solid var(--clr-border)',
                textTransform: 'capitalize',
              }}>
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header">
          <h3>Products ({filtered.length})</h3>
        </div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead>
              <tr><th>Product</th><th>Category</th><th>Unit</th><th>Price</th><th>Warehouse Qty</th><th>Branch Stock (Total)</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const totalBranchStock = p.branchStocks?.reduce((s, b) => s + b.quantity, 0) || 0;
                return (
                  <tr key={p._id}>
                    <td><strong>{p.name}</strong></td>
                    <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                    <td>{p.unit}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>
                      <span style={{ color: p.warehouseQuantity < 20 ? 'var(--clr-danger)' : 'inherit' }}>
                        {p.warehouseQuantity}
                      </span>
                    </td>
                    <td>{totalBranchStock}</td>
                    <td><span className={`badge badge-${p.isActive ? 'completed' : 'cancelled'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>No products</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </OwnerLayout>
  );
};

export default Inventory;
