/**
 * Seed Script — populates the DB with a default owner account,
 * a sample branch, a manager, a cashier, and a few inventory items.
 *
 * Run: npm run seed
 */
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./db');

const User = require('../models/User');
const Branch = require('../models/Branch');
const Product = require('../models/Product');

const seed = async () => {
  await connectDB();

  console.log('🌱 Clearing existing data...');
  await User.deleteMany({});
  await Branch.deleteMany({});
  await Product.deleteMany({});

  // ── 1. Create branch placeholder first (manager ref added after)
  const branch = await Branch.create({
    name: 'Downtown Branch',
    location: '123 Main Street, City Center',
    phone: '+1-555-0101',
  });

  // ── 2. Create users
  const ownerRaw = { username: 'owner', password: 'owner123', role: 'Owner' };
  const managerRaw = { username: 'manager1', password: 'manager123', role: 'Manager', branchID: branch._id };
  const cashierRaw = { username: 'cashier1', password: 'cashier123', role: 'Cashier', branchID: branch._id };

  const [owner, manager, cashier] = await User.create([ownerRaw, managerRaw, cashierRaw]);

  // ── 3. Associate manager to branch
  branch.manager = manager._id;
  await branch.save();

  // ── 4. Sample inventory
  await Product.create([
    {
      name: 'Chicken Burger',
      category: 'food',
      unit: 'pcs',
      price: 8.99,
      warehouseQuantity: 200,
      branchStocks: [{ branch: branch._id, quantity: 50 }],
    },
    {
      name: 'Coca-Cola 330ml',
      category: 'beverage',
      unit: 'can',
      price: 1.50,
      warehouseQuantity: 500,
      branchStocks: [{ branch: branch._id, quantity: 120 }],
    },
    {
      name: 'Disposable Gloves (Box)',
      category: 'supplies',
      unit: 'box',
      price: 5.00,
      warehouseQuantity: 80,
      branchStocks: [{ branch: branch._id, quantity: 10 }],
    },
  ]);

  console.log('✅ Seed completed!');
  console.log('   Owner    → username: owner     / password: owner123');
  console.log('   Manager  → username: manager1  / password: manager123');
  console.log('   Cashier  → username: cashier1  / password: cashier123');

  mongoose.disconnect();
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  mongoose.disconnect();
  process.exit(1);
});
