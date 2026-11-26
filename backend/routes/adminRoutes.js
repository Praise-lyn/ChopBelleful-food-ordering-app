const express = require('express');
const router = express.Router();
const { registerAdmin, loginAdmin} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

// @route POST /api/users/register
router.post('/register',registerAdmin);
router.post("/login",loginAdmin);

module.exports = router;