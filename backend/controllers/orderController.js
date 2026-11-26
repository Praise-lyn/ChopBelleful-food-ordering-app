const Order = require("../models/Order");
const Cart = require("../models/Cart")

const addOrder = async (req, res) => {
try {

const { user, items, totalAmount, deliveryAddress } = req.body;

if (!items || items.length === 0) {
return res.status(400).json({ message: "Order must contain at least one item" });
}


const order = await Order.create({
user,
items,
totalAmount,
deliveryAddress
});

res.status(201).json(order);
} catch (error) {
console.error(error);
res.status(500).json({ message: "Server error" });
}
};

const getMyOrders = async (req, res) => {
try {
// 3. Change 'userId' to 'user' here so it finds the logged-in user's orders
const orders = await Order.find({ user: req.user._id }).populate("items.food","name price image");
res.status(200).json(orders);
} catch (error) {
console.error(error);
res.status(500).json({ message: "Server error" });
}
};

const getAllOrders = async (req, res) => {
try {
// 4. Change 'userId' to 'user' in the populate function here
const orders = await Order.find()
.populate("user","name email")
.populate("items.food","name price");
res.status(200).json(orders);
} catch (error) {
console.error(error);
res.status(500).json({ message: "Server error" });
}
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();

      if (order.status === "Delivered" || order.status === "Cancelled") {
        await Cart.findOneAndUpdate({ user: order.user }, { items: [] });
      }

      res.json(updatedOrder);
    } else {
      return res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
addOrder,
getMyOrders,
getAllOrders,
updateOrderStatus
};