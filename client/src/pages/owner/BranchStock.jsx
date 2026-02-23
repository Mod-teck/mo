import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const BranchStock = () => {
  const [products, setProducts] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.get('/inventory'), API.get('/branches')])
      .then(([inv, br]) => { setProducts(inv.data); setBranches(br.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const getStock = (product, branchId) => {
    const entry = product.branchStocks?.find(bs => bs.branch?._id === branchId || bs.branch === branchId);
    return entry ? entry.quantity : 0;
  };

  const displayBranches = selectedBranch === 'all' ? branches : branches.filter(b => b._id === selectedBranch);

  return (
    <OwnerLayout pageTitle="Branch Stock Levels">
      <div className="page-header">
        <div>
          <h2>Branch Stock Levels</h2>
          <p>Monitor inventory quantities at each branch location.</p>
        </div>
        <div className="form-group" style={{ minWidth: '200px' }}>
          <label>Filter Branch</label>
          <select value={selectedBranch} onChange={e => setSelectedBranch(e.target.value)}>
            <option value="all">All Branches</option>
            {branches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
          </select>
        </div>
      </div>
      {loading ? <p style={{ color: 'var(--clr-text-muted)' }}>Loading…</p> : displayBranches.map(branch => (
        <div className="table-wrapper" key={branch._id} style={{ marginBottom: '1.5rem' }}>
          <div className="table-header">
            <h3>🏪 {branch.name} — {branch.location}</h3>
          </div>
          <table>
            <thead><tr><th>Product</th><th>Category</th><th>Unit</th><th>Stock Qty</th><th>Alert</th></tr></thead>
            <tbody>
              {products.map(p => {
                const qty = getStock(p, branch._id);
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
        </div>
      ))}
    </OwnerLayout>
  );
};

export default BranchStock;
