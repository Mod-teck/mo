import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import RoleRoute from './components/RoleRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Unauthorized from './pages/Unauthorized';

// Owner Pages
import OwnerDashboard from './pages/owner/Dashboard';
import Branches from './pages/owner/Branches';
import Inventory from './pages/owner/Inventory';
import Employees from './pages/owner/Employees';
import WarehouseStock from './pages/owner/WarehouseStock';
import BranchStock from './pages/owner/BranchStock';
import Sales from './pages/owner/Sales';
import OwnerOrders from './pages/owner/Orders';

// Manager Pages
import BranchOverview from './pages/manager/BranchOverview';
import DailyInventory from './pages/manager/DailyInventory';

// Cashier Pages
import CashierInventory from './pages/cashier/InventoryView';
import CashierBranchStock from './pages/cashier/BranchStock';
import PlaceOrder from './pages/cashier/PlaceOrder';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Owner Protected Routes */}
          <Route element={<RoleRoute roles={['Owner']} />}>
            <Route path="/owner/dashboard" element={<OwnerDashboard />} />
            <Route path="/owner/branches" element={<Branches />} />
            <Route path="/owner/inventory" element={<Inventory />} />
            <Route path="/owner/employees" element={<Employees />} />
            <Route path="/owner/warehouse" element={<WarehouseStock />} />
            <Route path="/owner/branch-stock" element={<BranchStock />} />
            <Route path="/owner/sales" element={<Sales />} />
            <Route path="/owner/orders" element={<OwnerOrders />} />
          </Route>

          {/* Manager Protected Routes */}
          <Route element={<RoleRoute roles={['Manager']} />}>
            <Route path="/manager/dashboard" element={<BranchOverview />} />
            <Route path="/manager/inventory" element={<DailyInventory />} />
          </Route>

          {/* Cashier Protected Routes */}
          <Route element={<RoleRoute roles={['Cashier']} />}>
            <Route path="/cashier/dashboard" element={<CashierInventory />} />
            <Route path="/cashier/stock" element={<CashierBranchStock />} />
            <Route path="/cashier/order" element={<PlaceOrder />} />
          </Route>

          {/* Root Redirects */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
