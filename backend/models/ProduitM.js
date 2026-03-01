const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  price: {
    type: Number,
    required: true
  },
  description: {
    type: String
  },
  inStock: {
    type: Boolean,
    required: true
  }
});

const Product = mongoose.model("Product", ProductSchema);
module.exports = Product;