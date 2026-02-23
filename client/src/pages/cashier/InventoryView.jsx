import { useState, useEffect } from 'react';
import CashierLayout from '../../layouts/CashierLayout';
import API from '../../api/axios';

const InventoryView = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/inventory')
      .then(({ data }) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <CashierLayout pageTitle="Inventory">
      <div className="page-header">
        <div><h2>Inventory</h2><p>Browse available products and check stock levels.</p></div>
      </div>
      <div className="table-wrapper">
        <div className="table-header"><h3>Products ({products.length})</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>Product</th><th>Category</th><th>Unit</th><th>Price</th><th>Availability</th></tr></thead>
            <tbody>
              {products.map(p => {
                const branchQty = p.branchStocks?.[0]?.quantity ?? 0;
                return (
                  <tr key={p._id}>
                    <td><strong>{p.name}</strong></td>
                    <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                    <td>{p.unit}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>
                      {branchQty > 0
                        ? <span className="badge badge-completed">In Stock ({branchQty})</span>
                        : <span className="badge badge-cancelled">Out of Stock</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </CashierLayout>
  );
};

export default InventoryView;
