const User = require('../models/User');

// @desc   Get all users (owner) or branch employees (manager)
// @route  GET /api/users
// @access Private (owner, manager)
const getUsers = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === 'Manager') {
      filter.branchID = req.user.branchID?._id || req.user.branchID;
    }
    const users = await User.find(filter).populate('branchID', 'name');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Update a user (change role, branch, active status)
// @route  PATCH /api/users/:id
// @access Private (owner)
const updateUser = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('branch', 'name');
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc   Delete a user
// @route  DELETE /api/users/:id
// @access Private (owner)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getUsers, updateUser, deleteUser };
