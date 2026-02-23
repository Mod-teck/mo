import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const Branches = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', location: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchBranches = async () => {
    try {
      const { data } = await API.get('/branches');
      setBranches(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load branches');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBranches(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.location) { setError('Name and location are required.'); return; }
    setSubmitting(true); setError('');
    try {
      await API.post('/branches', form);
      setForm({ name: '', location: '', phone: '' });
      await fetchBranches();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create branch');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this branch?')) return;
    try {
      await API.delete(`/branches/${id}`);
      await fetchBranches();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete branch');
    }
  };

  return (
    <OwnerLayout pageTitle="Branches Management">
      <div className="page-header">
        <div>
          <h2>Branch Management</h2>
          <p>Create and manage all restaurant branches.</p>
        </div>
      </div>

      {/* ── Add branch form ── */}
      <div className="table-wrapper" style={{ marginBottom: '1.5rem', padding: '1.2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '.95rem' }}>Add New Branch</h3>
        {error && <div className="error-box" style={{ marginBottom: '1rem' }}>{error}</div>}
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: '1 1 160px' }}>
            <label>Branch Name</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Downtown" />
          </div>
          <div className="form-group" style={{ flex: '1 1 200px' }}>
            <label>Location</label>
            <input value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} placeholder="Full address" />
          </div>
          <div className="form-group" style={{ flex: '1 1 140px' }}>
            <label>Phone</label>
            <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+1-555-0100" />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn btn-primary btn-sm" type="submit" disabled={submitting}>
              {submitting ? 'Adding…' : '+ Add Branch'}
            </button>
          </div>
        </form>
      </div>

      {/* ── Branch table ── */}
      <div className="table-wrapper">
        <div className="table-header">
          <h3>All Branches ({branches.length})</h3>
        </div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Location</th><th>Phone</th><th>Manager</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {branches.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>No branches yet</td></tr>
              ) : branches.map(b => (
                <tr key={b._id}>
                  <td><strong>{b.name}</strong></td>
                  <td style={{ color: 'var(--clr-text-muted)' }}>{b.location}</td>
                  <td style={{ color: 'var(--clr-text-muted)' }}>{b.phone || '—'}</td>
                  <td>{b.manager ? b.manager.username : <span style={{ color: 'var(--clr-text-muted)' }}>Unassigned</span>}</td>
                  <td><span className={`badge ${b.isActive ? 'badge-completed' : 'badge-cancelled'}`}>{b.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b._id)}>Delete</button>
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

export default Branches;
