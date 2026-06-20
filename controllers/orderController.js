const Order = require("../models/Order");

const placeOrder = async (req, res) => {
  try {
    const order = await Order.create({
      user: req.user.id,
      products: req.body.products,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("products");

    res.json(orders);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  placeOrder,
  getOrders,
};