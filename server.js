// server.js
// Simple Product Catalog API using Express

const express = require('express');
const app = express();
const PORT = 3000;

// Serve static files from the "public" folder
app.use(express.static('public'));

// In-memory product data (at least 5 items, 3+ categories, some out of stock)
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Office Chair", category: "Furniture", price: 7000, inStock: false },
  { id: 4, name: "Wrist Watch", category: "Accessories", price: 3500, inStock: true },
  { id: 5, name: "Bluetooth Headset", category: "Electronics", price: 1500, inStock: false },
  { id: 6, name: "Coffee Table", category: "Furniture", price: 8200, inStock: true }
];

// GET /products - return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/categories - return unique categories
app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock - return only in-stock products
app.get('/products/instock', (req, res) => {
  const instockProducts = products.filter(p => p.inStock === true);
  res.json(instockProducts);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
