const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { addFood,getFoods } = require("../controllers/foodController");
const { protectAdmin } = require("../middleware/authMiddleware");

router.get("/",getFoods);

router.post("/",protectAdmin, upload.single("image"), addFood);

module.exports = router;