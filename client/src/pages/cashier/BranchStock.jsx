import { useState, useEffect } from 'react';
import CashierLayout from '../../layouts/CashierLayout';
import API from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

const CashierBranchStock = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/inventory')
      .then(({ data }) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const branchId = user?.branchID?._id || user?.branchID;
  const getQty = (p) => {
    const entry = p.branchStocks?.find(bs => (bs.branch?._id || bs.branch) === branchId);
    return entry ? entry.quantity : (p.branchStocks?.[0]?.quantity ?? 0);
  };

  return (
    <CashierLayout pageTitle="Branch Stock">
      <div className="page-header">
        <div>
          <h2>Branch Stock</h2>
          <p>Current inventory at {user?.branchID?.name || 'your branch'}.</p>
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header"><h3>Stock Levels</h3></div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead><tr><th>Product</th><th>Category</th><th>Unit</th><th>Stock</th><th>Status</th></tr></thead>
            <tbody>
              {products.map(p => {
                const qty = getQty(p);
                return (
                  <tr key={p._id}>
                    <td><strong>{p.name}</strong></td>
                    <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                    <td>{p.unit}</td>
                    <td style={{ fontWeight: 600, color: qty < 10 ? 'var(--clr-danger)' : qty < 20 ? 'var(--clr-primary)' : 'var(--clr-success)' }}>{qty}</td>
                    <td>
                      {qty === 0
                        ? <span className="badge badge-cancelled">Out of Stock</span>
                        : qty < 10
                          ? <span className="badge badge-pending">Low</span>
                          : <span className="badge badge-completed">OK</span>}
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

export default CashierBranchStock;
