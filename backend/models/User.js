const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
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
    },
    phone: {
        type: String,
        required: [true,'Please provide your phone number'],
    },
    address: {
        type: String,
        required: [false,'Please provide your address'],
    },

    resetPasswordToken: String,
    resetPasswordExpire: Date,

},{ timestamps: true });

module.exports = mongoose.model('User', userSchema);