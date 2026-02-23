const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc   Get orders (filtered by role)
// @route  GET /api/orders
// @access Private (all roles)
const getOrders = async (req, res) => {
  try {
    const { range } = req.query;
    let filter = {};

    // Date filtering logic
    if (range) {
      const now = new Date();
      let startDate;
      if (range === 'daily') startDate = new Date(now.setHours(0, 0, 0, 0));
      else if (range === 'weekly') startDate = new Date(now.setDate(now.getDate() - 7));
      else if (range === 'monthly') startDate = new Date(now.setMonth(now.getMonth() - 1));

      if (startDate) {
        filter.createdAt = { $gte: startDate };
      }
    }

    if (req.user.role === 'Manager' || req.user.role === 'Cashier') {
      // Restrict to their branch only
      if (!req.user.branchID) {
        return res.status(400).json({ message: 'No branch assigned to this user' });
      }
      filter.branchID = req.user.branchID?._id || req.user.branchID;
    }

    const orders = await Order.find(filter)
      .populate('branchID', 'name')
      .populate('placedBy', 'username role')
      .populate('items.product', 'name unit price')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get single order
// @route  GET /api/orders/:id
// @access Private (all roles)
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('branchID', 'name location')
      .populate('placedBy', 'username role')
      .populate('items.product', 'name unit price');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Place a new order
// @route  POST /api/orders
// @access Private (cashier, manager, owner)
const createOrder = async (req, res) => {
  try {
    const { orderType, branchID, items, notes } = req.body;

    // Verify stock availability and decrement stock
    if (orderType === 'branch') {
      for (const item of items) {
        const product = await Product.findById(item.product);
        if (!product) throw new Error(`Product ${item.product} not found`);

        const branchStock = product.branchStocks.find(
          (bs) => bs.branchID.toString() === branchID.toString()
        );

        if (!branchStock || branchStock.quantity < item.quantity) {
          throw new Error(`Insufficient stock for product ${product.name} at this branch`);
        }

        branchStock.quantity -= item.quantity;
        await product.save();
      }
    } else if (orderType === 'warehouse') {
      // Logic for warehouse orders if applicable
      for (const item of items) {
        const product = await Product.findById(item.product);
        if (!product) throw new Error(`Product ${item.product} not found`);
        if (product.warehouseQuantity < item.quantity) {
          throw new Error(`Insufficient warehouse stock for ${product.name}`);
        }
        product.warehouseQuantity -= item.quantity;
        await product.save();
      }
    }

    const order = await Order.create({
      orderType,
      branchID,
      placedBy: req.user._id,
      items,
      notes,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc   Update order status
// @route  PATCH /api/orders/:id/status
// @access Private (owner, manager)
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getOrders, getOrder, createOrder, updateOrderStatus };
