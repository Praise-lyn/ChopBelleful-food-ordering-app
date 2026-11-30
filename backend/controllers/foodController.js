const Food = require("../models/Food");
const cloudinary = require("../utilities/cloudinary");

const addFood = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: "Please upload an image" });
        }

        const b64 = Buffer.from(req.file.buffer).toString("base64");
        const dataURI = `data:${req.file.mimetype};base64,${b64}`;

        const result = await cloudinary.uploader.upload(dataURI, {
            folder: "chopBelleful_food_images",
        });

        const food = await Food.create({
            name,
            description,
            price,
            category,
            image: result.secure_url
        });

        res.status(201).json({ message: "Food item added successfully",food });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

const getFoods = async (req, res) => {
    try {
        const foods = await Food.find ({isAvailable: true});
        res.status(200).json(foods);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Update a food item
// @route PUT /api/food/:id
const updateFood = async (req, res) => {
try {
const food = await Food.findById(req.params.id);

if (food) {
food.name = req.body.name || food.name;
food.price = req.body.price || food.price;
food.description = req.body.description || food.description;

const updatedFood = await food.save();
res.json(updatedFood);
} else {
res.status(404).json({ message: 'Food not found' });
}
} catch (error) {
res.status(500).json({ message: error.message });
}
};

// Update your module.exports at the bottom to include updateFood:
module.exports = { addFood, getFoods, updateFood };

