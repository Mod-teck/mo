import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const Employees = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/users')
      .then(({ data }) => setUsers(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id, isActive) => {
    try {
      const { data } = await API.patch(`/users/${id}`, { isActive: !isActive });
      setUsers(prev => prev.map(u => u._id === id ? data : u));
    } catch {}
  };

  return (
    <OwnerLayout pageTitle="Employee Management">
      <div className="page-header">
        <div>
          <h2>Employee Management</h2>
          <p>View and manage all staff accounts across branches.</p>
        </div>
      </div>
      <div className="table-wrapper">
        <div className="table-header">
          <h3>All Employees ({users.length})</h3>
        </div>
        {loading ? <p style={{ padding: '1rem', color: 'var(--clr-text-muted)' }}>Loading…</p> : (
          <table>
            <thead>
              <tr><th>Username</th><th>Role</th><th>Branch</th><th>Status</th><th>Created</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td><strong>{u.username}</strong></td>
                  <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                  <td>{u.branch?.name || <span style={{ color: 'var(--clr-text-muted)' }}>None</span>}</td>
                  <td><span className={`badge ${u.isActive ? 'badge-completed' : 'badge-cancelled'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td style={{ color: 'var(--clr-text-muted)', fontSize: '.82rem' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      className={`btn btn-sm ${u.isActive ? 'btn-danger' : 'btn-ghost'}`}
                      onClick={() => handleToggle(u._id, u.isActive)}
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>No employees found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </OwnerLayout>
  );
};

export default Employees;
