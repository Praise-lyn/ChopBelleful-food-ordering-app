const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

app.use(express.json());
app.use(cors());

//Route Files
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/admin",require("./routes/adminRoutes"));
app.use("/api/food",require("./routes/foodRoutes"));
app.use("/api/orders",require("./routes/orderRoutes"));
app.use("/api/cart",require("./routes/cartRoutes"));


mongoose.connect(process.env.MONGO_URI)
 
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("chopBelleful backend is running!");
});

const { protectUser,protectAdmin } = require("./middleware/authMiddleware");
app.get("/api/test-protected", protectUser, (req, res) => {
  res.json({ message: "Welcome to the secret menu", user: req.user.name });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});