const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/inventoryController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router
  .route('/')
  .get(protect, getProducts)                                // all roles
  .post(protect, requireRole('owner'), createProduct);      // owner only

router
  .route('/:id')
  .get(protect, getProduct)                                                     // all roles
  .put(protect, requireRole('owner', 'manager'), updateProduct)                 // owner, manager
  .delete(protect, requireRole('owner'), deleteProduct);                        // owner only

module.exports = router;
