const Order = require("../models/Order");
const Cart = require("../models/Cart")
const sendEmail = require("../utilities/sendEmail");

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

      // Check for Delivered or Cancelled
      if (order.status === "Delivered" || order.status === "Cancelled") {
        // 1. Clear the cart
        const userId = order.user._id ? order.user._id : order.user;
        await Cart.findOneAndUpdate(
          { user: userId },
          { $set: { items: [] } },
          { new: true },
        );

        // 2. Send Email ONLY if it is Delivered
        if (order.status === "Delivered") {
          try {
            await sendEmail({
              email: order.user.email,
              subject: "Your ChopBelleful Order has been Delivered! ",
              message: "Your food has arrived!",
              html: `
<div style="font-family: Arial; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
<h2 style="color: #0d9488;">Your food has arrived!</h2>
<p>Hi ${order.user.name},</p>
<p>Your order <strong>#${order._id.toString().slice(-6).toUpperCase()}</strong> has been successfully delivered.</p>
<p>We hope you enjoy your meal! Thank you for choosing ChopBelleful.</p>
</div>
`,
            });
          } catch (emailError) {
            console.log("Failed to send delivery email", emailError);
          }
        }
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