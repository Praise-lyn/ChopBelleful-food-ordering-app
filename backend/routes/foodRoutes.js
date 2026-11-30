const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { addFood,getFoods, updateFood } = require("../controllers/foodController");
const { protectAdmin } = require("../middleware/authMiddleware");

router.get("/",getFoods);

router.post("/",protectAdmin, upload.single("image"), addFood);
router.put("/:id",protectAdmin, updateFood);
module.exports = router;