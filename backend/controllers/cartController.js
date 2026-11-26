const Cart = require("../models/Cart");

// @desc Add item to cart
const addToCart = async (req, res) => {
  try {
    const { foodId, quantity } = req.body;
    const userId = req.user._id;

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.food.toString() === foodId,
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity || 1;
    } else {
      cart.items.push({ food: foodId, quantity: quantity || 1 });
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get user's cart
const getCart = async (req, res) => {
  try {
    const userId = req.user._id;
    // Populate brings in the name, price, and image from the Food model
    const cart = await Cart.findOne({ user: userId }).populate(
      "items.food",
      "name price image",
    );

    if (!cart) {
      // FIX: Return an empty cart with 200 OK, not a 404 error
      return res.status(200).json({ items: [] });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Update item quantity (for + and - buttons)
const updateCartQuantity = async (req, res) => {
  try {
    const { foodId, action } = req.body; // action will be 'increment' or 'decrement'
    const userId = req.user._id;

    let cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const itemIndex = cart.items.findIndex(
      (item) => item.food.toString() === foodId,
    );

    if (itemIndex > -1) {
      if (action === "increment") {
        cart.items[itemIndex].quantity += 1;
      } else if (action === "decrement") {
        cart.items[itemIndex].quantity -= 1;
        // If quantity drops to 0, remove the item completely
        if (cart.items[itemIndex].quantity <= 0) {
          cart.items.splice(itemIndex, 1);
        }
      }
      await cart.save();

      // Re-populate before sending back so the frontend has the full data
      const updatedCart = await Cart.findOne({ user: userId }).populate(
        "items.food",
        "name price image",
      );
      res.status(200).json(updatedCart);
    } else {
      res.status(404).json({ message: "Item not found in cart" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = cart.items.filter(
        (item) => item.food.toString() !== req.params.foodId,
      );
      await cart.save();
      res.status(200).json(cart);
    } else {
      res.status(404).json({ message: "Cart not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const clearCart = async (req, res) => {
try {
const cart = await Cart.findOne({ user: req.user._id });
if (cart) {
cart.items = [];
await cart.save();
}
res.status(200).json({ message: "Cart cleared" });
} catch (error) {
res.status(500).json({ message: error.message });
}
};

module.exports = { addToCart, getCart, updateCartQuantity, clearCart, removeFromCart };
