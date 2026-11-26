const express = require("express");
const router = express.Router();
const { addOrder,getMyOrders,getAllOrders,updateOrderStatus } = require("../controllers/orderController");
const { protectUser,protectAdmin } = require("../middleware/authMiddleware");

router.post("/",protectUser, addOrder);
router.get("/myorders",protectUser, getMyOrders);
router.get("/",protectAdmin, getAllOrders);
router.put("/:id/status",protectAdmin,updateOrderStatus);

module.exports = router;