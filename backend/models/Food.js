const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,'Please add a food name'],
    },
    description: {
        type: String,
        required: [true,'Please add a food description'],
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: false,
    },
    isAvailable: {
        type: Boolean,
        default: true,
    }
},{ timestamps: true });

module.exports = mongoose.model('Food', foodSchema);