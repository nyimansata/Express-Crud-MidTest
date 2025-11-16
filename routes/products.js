const express = require("express");

const router = express.Router();
const products = [
  {
    id: 1,
    name: "Orange",
    price: 30,
  },
  {
    id: 1,
    name: "Mango",
    price: 20,
  },
  {
    id: 1,
    name: "Banana",
    price: 10,
  },
  {
    id: 1,
    name: "Graps",
    price: 40,
  },
];

router.get("/", (req, res) => {
  res.send(products);
});

router.get("/:id", (req, res) => {
  const getProduct = products.find((u) => u.id === parseInt(req.params.id));

  if (!getProduct) {
    return res.status(404).send("This product does not exist");
  }

  res.send(getProduct);
});

router.post("/", (req, res) => {
  const product = {
    name: req.body.name,
    price: req.body.price,
  };

  products.push(product);
  res.status(201).send(product);
});

router.put("/:id", (req, res) => {
  const updateProduct = products.find((u) => u.id === parseInt(req.params.id));

  if (!updateProduct) {
    return res.status(404).send("This product does not exist");
  }

  (updateProduct.name = req.body.name), (updateProduct.price = req.body.price);

  res.send(updateProduct);
});

router.delete("/:id", (req, res) => {
  const deleteProduct = products.find((d) => d.id === parseInt(req.params.id));

  if (!deleteProduct) {
    return res.status(400).send("this id does not exist");
  }

  const deleteIndex = products.indexOf(deleteProduct);
  const deleteId = products.slice(deleteIndex, 1);
  res.send(deleteId);
});
module.exports = router;
