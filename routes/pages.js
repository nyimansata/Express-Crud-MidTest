const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  // res.send("Hello from express");
  res.render("home");
});

// Json page
router.get("/Json", (req, res) => {
  res.render("json");
});

// orders
router.get("/orders", (req, res) => {
  res.render("order");
});

// product
// orders
router.get("/products", (req, res) => {
  res.render("product");
});

// Update User page
router.get("/UpdateUser", (req, res) => {
  res.render("updateUser");
});

module.exports = router;
