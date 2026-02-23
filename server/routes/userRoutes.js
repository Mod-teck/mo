const express = require('express');
const router = express.Router();
const { getUsers, updateUser, deleteUser } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router
  .route('/')
  .get(protect, requireRole('owner', 'manager'), getUsers);

router
  .route('/:id')
  .patch(protect, requireRole('owner'), updateUser)
  .delete(protect, requireRole('owner'), deleteUser);

module.exports = router;
