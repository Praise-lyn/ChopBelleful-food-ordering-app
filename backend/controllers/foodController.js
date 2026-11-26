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

module.exports = {
    addFood,
    getFoods
};