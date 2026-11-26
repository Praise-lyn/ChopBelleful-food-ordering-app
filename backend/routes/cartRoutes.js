const express = require("express");
const router = express.Router();
const { addToCart, getCart, removeFromCart, updateCartQuantity, clearCart } = require("../controllers/cartController");
const { protectUser } = require("../middleware/authMiddleware");

router.use(protectUser);

router.post("/", addToCart);
router.get("/",getCart);
router.put("/update", updateCartQuantity); 
router.delete("/clear", clearCart);
router.delete("/:foodId",removeFromCart);


module.exports = router;