const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utilities/sendEmail');
const cloudinary = require('../utilities/cloudinary');
const { welcomeEmailTemplate } = require('../utilities/emailTemplates');

//Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc Register a new user
// @route POST /api/users/register
// @access Public
const registerUser = async (req,res) => {
    try {
        const { name,email,password,phone,address } = req.body;

        if (!name || !email || !password || !phone || !address) {
            return res.status(400).json({ message: 'Please fill in all fields' });
        }
        
        //1. Check if user already exists
        const userExists = await User.findOne({ email });  
        
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        //2. Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //3. Create the user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            address
        });

        if (user) {
            // Send welcome email
            try {
                await sendEmail({
                    email: user.email,
                    subject: 'Welcome to ChopBelleful!',
                    message: `Hi ${user.name}, welcome to ChopBelleful! We're excited to have you on board.`,
                    html: welcomeEmailTemplate(user.name)
                });
            } catch (emailError) {
                console.error('Error sending welcome email:', emailError.message);
            }

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Authenticate a customer (login)
// @route POST /api/users/login
const loginUser = async (req,res) => {
    try {
        const { email,password } = req.body;   
        
        //1.Find user by email
        const user = await User.findOne({ email }); 

        //2. Check if user exists and password matches
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({  
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser
};