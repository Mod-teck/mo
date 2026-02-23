const mongoose = require('mongoose');

// Sub-schema for branch-level stock
const branchStockSchema = new mongoose.Schema(
  {
    branchID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: true,
    },
    quantity: {
      type: Number,
      default: 0,
      min: [0, 'Quantity cannot be negative'],
    },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['food', 'beverage', 'supplies', 'other'],
      default: 'food',
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      default: 'pcs', // e.g., kg, L, pcs, box
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      default: 0,
    },
    // Stock kept in the main warehouse
    warehouseQuantity: {
      type: Number,
      default: 0,
      min: [0, 'Quantity cannot be negative'],
    },
    // Per-branch stock levels
    branchStocks: [branchStockSchema],

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
