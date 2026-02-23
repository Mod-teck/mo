const Product = require('../models/Product');

// @desc   Get all products (with optional branch stock filter)
// @route  GET /api/inventory
// @access Private (all roles)
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).populate(
      'branchStocks.branch',
      'name'
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get single product
// @route  GET /api/inventory/:id
// @access Private (all roles)
const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'branchStocks.branch',
      'name'
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Create a product
// @route  POST /api/inventory
// @access Private (owner)
const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc   Update product / adjust stock levels
// @route  PUT /api/inventory/:id
// @access Private (owner, manager)
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc   Delete (deactivate) a product
// @route  DELETE /api/inventory/:id
// @access Private (owner)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deactivated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
