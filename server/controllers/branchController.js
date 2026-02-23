const Branch = require('../models/Branch');

// @desc   Get all branches
// @route  GET /api/branches
// @access Private (owner)
const getBranches = async (req, res) => {
  try {
    const branches = await Branch.find().populate('manager', 'username role');
    res.json(branches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get single branch
// @route  GET /api/branches/:id
// @access Private (owner, manager of that branch)
const getBranch = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id).populate('manager', 'username role');
    if (!branch) return res.status(404).json({ message: 'Branch not found' });
    res.json(branch);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Create a branch
// @route  POST /api/branches
// @access Private (owner)
const createBranch = async (req, res) => {
  try {
    const branch = await Branch.create(req.body);
    res.status(201).json(branch);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc   Update a branch
// @route  PUT /api/branches/:id
// @access Private (owner)
const updateBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!branch) return res.status(404).json({ message: 'Branch not found' });
    res.json(branch);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc   Delete a branch
// @route  DELETE /api/branches/:id
// @access Private (owner)
const deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    if (!branch) return res.status(404).json({ message: 'Branch not found' });
    res.json({ message: 'Branch removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getBranches, getBranch, createBranch, updateBranch, deleteBranch };
