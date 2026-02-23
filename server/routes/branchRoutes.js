const express = require('express');
const router = express.Router();
const {
  getBranches,
  getBranch,
  createBranch,
  updateBranch,
  deleteBranch,
} = require('../controllers/branchController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router
  .route('/')
  .get(protect, requireRole('owner'), getBranches)
  .post(protect, requireRole('owner'), createBranch);

router
  .route('/:id')
  .get(protect, requireRole('Owner', 'Manager'), getBranch)
  .put(protect, requireRole('owner'), updateBranch)
  .delete(protect, requireRole('owner'), deleteBranch);

module.exports = router;
