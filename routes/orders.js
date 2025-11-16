const express = require("express");

const router = express.Router();

const orders = [
  {
    id: 1,
    name: "shoes",
    size: 20,
    price: 100,
  },
  {
    id: 1,
    name: "dress",
    size: 20,
    price: 300,
  },
  {
    id: 1,
    name: "bags",
    size: 10,
    price: 700,
  },
];

router.get("/", (req, res) => {
  res.send(orders);
});

router.get("/:id", (req, res) => {
  const getOrder = orders.find((u) => u.id === parseInt(req.params.id));

  if (!getOrder) {
    return res.status(404).send("This product does not exist");
  }

  res.send(getOrder);
});

router.post("/", (req, res) => {
  // validation
  if (!orders) {
    return res.status(404).send("new order is not created");
  }

  // add a new order
  const order = {
    id: orders.length + 1,
    name: req.body.name,
    size: req.body.size,
    price: req.body.price,
  };

  orders.push(order);
  res.status(201).send(order);
});

router.patch("/:id", (req, res) => {
  const updateOrder = orders.find((u) => u.id === parseInt(req.params.id));

  if (!updateOrder) {
    return res.status(404).send("This id does not exist");
  }

  (updateOrder.name = req.body.name),
    (updateOrder.size = req.body.size),
    (updateOrder.price = req.body.price);
  res.status(201).send(updateOrder);
});

router.delete("/:id", (req, res) => {
  const deleteOrder = orders.find((d) => d.id === parseInt(req.params.id));

  if (!deleteOrder) {
    return res.status(404).send("Connot delete this order");
  }

  const deleteindex = orders.indexOf(deleteOrder);
  orders.slice(deleteindex, 1);
  res.send(deleteOrder);
});

module.exports = router;
