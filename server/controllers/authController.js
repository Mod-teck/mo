const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate a signed JWT for a given user id
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// @desc   Register a new user
// @route  POST /api/auth/register
// @access Public
const register = async (req, res) => {
  try {
    const { username, password, role, branchID } = req.body;

    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ message: 'Username already taken' });
    }

    const user = await User.create({ username, password, role, branchID });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      role: user.role,
      branchID: user.branchID,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Authenticate user and get token
// @route  POST /api/auth/login
// @access Public
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Explicitly select password since it's hidden by default
    const user = await User.findOne({ username })
      .select('+password')
      .populate('branchID', 'name location');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Account has been deactivated' });
    }

    res.json({
      _id: user._id,
      username: user.username,
      role: user.role,
      branchID: user.branchID,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get current logged-in user
// @route  GET /api/auth/me
// @access Private
const getMe = async (req, res) => {
  res.json(req.user);
};

module.exports = { register, login, getMe };
