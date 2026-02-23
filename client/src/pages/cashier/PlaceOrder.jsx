import { useState, useEffect } from 'react';
import CashierLayout from '../../layouts/CashierLayout';
import API from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

const PlaceOrder = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState('branch');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    API.get('/inventory').then(({ data }) => setProducts(data)).catch(() => {});
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(c => c.product._id === product._id);
      if (existing) return prev.map(c => c.product._id === product._id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => setCart(prev => prev.filter(c => c.product._id !== productId));

  const changeQty = (productId, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(c => c.product._id === productId ? { ...c, quantity: qty } : c));
  };

  const total = cart.reduce((s, c) => s + c.quantity * c.product.price, 0);

  const handleSubmit = async () => {
    if (cart.length === 0) return;
    if (!user?.branchID) { setMessage({ type: 'error', text: 'No branch assigned to your account.' }); return; }
    setSubmitting(true); setMessage(null);
    try {
      await API.post('/orders', {
        orderType,
        branchID: user.branchID?._id || user.branchID,
        items: cart.map(c => ({ product: c.product._id, quantity: c.quantity, unitPrice: c.product.price })),
      });
      setCart([]);
      setMessage({ type: 'success', text: 'Order placed successfully! ✅' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to place order.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CashierLayout pageTitle="Place Order">
      <div className="page-header">
        <div><h2>Place Order</h2><p>Select items and submit an order for your branch.</p></div>
        <div className="form-group" style={{ minWidth: '180px' }}>
          <label>Order Type</label>
          <select value={orderType} onChange={e => setOrderType(e.target.value)}>
            <option value="branch">Branch Order</option>
            <option value="warehouse">Warehouse Order</option>
          </select>
        </div>
      </div>

      {message && (
        <div className={`error-box`} style={{ marginBottom: '1rem', borderColor: message.type === 'success' ? 'var(--clr-success)' : 'var(--clr-danger)', color: message.type === 'success' ? 'var(--clr-success)' : 'var(--clr-danger)', background: message.type === 'success' ? 'rgba(34,197,94,.1)' : undefined }}>
          {message.text}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
        {/* Product picker */}
        <div className="table-wrapper">
          <div className="table-header"><h3>Products</h3></div>
          <table>
            <thead><tr><th>Product</th><th>Unit</th><th>Price</th><th>Add</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td><strong>{p.name}</strong><br /><span style={{ fontSize: '.78rem', color: 'var(--clr-text-muted)', textTransform: 'capitalize' }}>{p.category}</span></td>
                  <td>{p.unit}</td>
                  <td>${p.price.toFixed(2)}</td>
                  <td>
                    <button className="btn btn-sm btn-primary" onClick={() => addToCart(p)}>+ Add</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cart */}
        <div className="table-wrapper" style={{ alignSelf: 'start' }}>
          <div className="table-header"><h3>Cart ({cart.length})</h3></div>
          {cart.length === 0 ? (
            <p style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--clr-text-muted)' }}>No items yet</p>
          ) : (
            <>
              <table>
                <thead><tr><th>Item</th><th>Qty</th><th>Sub</th><th></th></tr></thead>
                <tbody>
                  {cart.map(c => (
                    <tr key={c.product._id}>
                      <td style={{ fontSize: '.85rem' }}>{c.product.name}</td>
                      <td>
                        <input type="number" value={c.quantity} min={1}
                          onChange={e => changeQty(c.product._id, parseInt(e.target.value))}
                          style={{ width: '52px', background: 'var(--clr-surface-2)', border: '1px solid var(--clr-border)', color: 'var(--clr-text)', borderRadius: '4px', padding: '.2rem .3rem', textAlign: 'center' }} />
                      </td>
                      <td style={{ fontWeight: 600 }}>${(c.quantity * c.product.price).toFixed(2)}</td>
                      <td><button className="btn btn-danger btn-sm" onClick={() => removeFromCart(c.product._id)}>✕</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ padding: '1rem', borderTop: '1px solid var(--clr-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>Total: ${total.toFixed(2)}</strong>
                <button className="btn btn-primary btn-sm" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? 'Placing…' : 'Place Order'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </CashierLayout>
  );
};

export default PlaceOrder;
