import { useState, useEffect } from 'react';
import OwnerLayout from '../../layouts/OwnerLayout';
import API from '../../api/axios';

const OwnerDashboard = () => {
  const [stats, setStats] = useState({ branches: 0, employees: 0, orders: 0, products: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [branchesRes, usersRes, ordersRes, inventoryRes] = await Promise.all([
          API.get('/branches'),
          API.get('/users'),
          API.get('/orders'),
          API.get('/inventory'),
        ]);
        setStats({
          branches: branchesRes.data.length,
          employees: usersRes.data.length,
          orders: ordersRes.data.length,
          products: inventoryRes.data.length,
        });
      } catch {}
    };
    fetchStats();
  }, []);

  return (
    <OwnerLayout pageTitle="Owner Dashboard">
      <div className="page-header">
        <div>
          <h2>Welcome back, Owner 👋</h2>
          <p>Here's what's happening across all branches today.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏪</div>
          <div className="stat-label">Total Branches</div>
          <div className="stat-value" style={{ color: 'var(--clr-primary)' }}>{stats.branches}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-label">Employees</div>
          <div className="stat-value" style={{ color: 'var(--clr-info)' }}>{stats.employees}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-label">Total Orders</div>
          <div className="stat-value" style={{ color: 'var(--clr-success)' }}>{stats.orders}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-label">Products</div>
          <div className="stat-value">{stats.products}</div>
        </div>
      </div>
    </OwnerLayout>
  );
};

export default OwnerDashboard;
