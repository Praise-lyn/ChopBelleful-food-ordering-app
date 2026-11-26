const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,'Please provide your full name'],
    },
    email: {
        type: String,
        required: [true,'Please provide your email address'],
        unique: true,
    },
    password: {
        type: String,
        required: [true,'Please provide a password'],
    }
},{ timestamps: true });

module.exports = mongoose.model('Admin', adminSchema);