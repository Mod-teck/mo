const express = require('express');
const router = express.Router();
const {
  getOrders,
  getOrder,
  createOrder,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router
  .route('/')
  .get(protect, getOrders)          // all roles (filtered by branch in controller)
  .post(protect, createOrder);      // all roles can place orders

router.route('/:id').get(protect, getOrder);

router
  .route('/:id/status')
  .patch(protect, requireRole('owner', 'manager'), updateOrderStatus);

module.exports = router;
