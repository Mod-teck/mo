import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const WarehouseStock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/inventory')
      .then(({ data }) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const total = products.reduce((s, p) => s + p.warehouseQuantity, 0);

  return (
    <OwnerLayout pageTitle="Main Warehouse Stock">
      <div className="page-header">
        <div>
          <h2>Main Warehouse Stock</h2>
          <p>Central inventory levels available for all branches.</p>
        </div>
      </div>
      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div className="stat-icon">🏭</div>
          <div className="stat-label">Total Units in Warehouse</div>
          <div className="stat-value" style={{ color: 'var(--clr-primary)' }}>{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-label">Product SKUs</div>
          <div className="stat-value">{products.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-label">Low Stock (&lt;20)</div>
          <div className="stat-value" style={{ color: 'var(--clr-danger)' }}>
            {products.filter(p => p.warehouseQuantity < 20).length}
          </div>
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header"><h3>Warehouse Inventory</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>Product</th><th>Category</th><th>Unit</th><th>Warehouse Qty</th><th>Alert</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td><strong>{p.name}</strong></td>
                  <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                  <td>{p.unit}</td>
                  <td style={{ fontWeight: 600, color: p.warehouseQuantity < 20 ? 'var(--clr-danger)' : 'var(--clr-success)' }}>
                    {p.warehouseQuantity}
                  </td>
                  <td>
                    {p.warehouseQuantity < 20
                      ? <span className="badge badge-cancelled">Low Stock</span>
                      : <span className="badge badge-completed">OK</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </OwnerLayout>
  );
};

export default WarehouseStock;
