const crypto = require('crypto');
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
        
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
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

// @desc Forgot Password
// @route POST /api/users/forgotpassword
const forgotPassword = async (req, res) => {
try {
const user = await User.findOne({ email: req.body.email });

if (!user) {
return res.status(404).json({ message: 'There is no user with that email' });
}

// 1. Generate a random token
const resetToken = crypto.randomBytes(20).toString('hex');

// 2. Hash the token and set it in the database (along with a 10-minute expiry)
    user.resetPasswordToken = resetToken;


user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes

await user.save();

// 3. Create the reset URL (points to your React frontend)
const resetUrl = `http://localhost:5173/resetpassword/${resetToken}`;

const message = `
<div style="font-family: Arial; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
<h2 style="color: #0d9488;">Password Reset Request</h2>
<p>You are receiving this email because you (or someone else) requested the reset of a password.</p>
<p>Please click the button below to reset your password. This link expires in 10 minutes.</p>
<div style="text-align: center; margin: 30px 0;">
<a href="${resetUrl}" style="background-color: #0d9488; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
</div>
<p>If you did not request this, please ignore this email.</p>
</div>
`;

try {
await sendEmail({
email: user.email,
subject: 'ChopBelleful Password Reset',
message: message,
html: message
});

res.status(200).json({ message: 'Email sent successfully' });
} catch (error) {
user.resetPasswordToken = undefined;
user.resetPasswordExpire = undefined;
await user.save();
return res.status(500).json({ message: 'Email could not be sent' });
}
} catch (error) {
res.status(500).json({ message: error.message });
}
};

// @desc Reset Password
// @route PUT /api/users/resetpassword/:token
const resetPassword = async (req, res) => {
try {

const user = await User.findOne({
resetPasswordToken: req.params.token,
});

if (!user) {
return res.status(400).json({ message: 'Invalid or expired token' });
}

if (req.body.password.length < 6) {
return res.status(400).json({ message: 'Password must be at least 6 characters' });
}

// 2. Set the new password
const salt = await bcrypt.genSalt(10);
user.password = await bcrypt.hash(req.body.password, salt);

// 3. Clear the reset fields
user.resetPasswordToken = undefined;
user.resetPasswordExpire = undefined;

await user.save();
res.status(200).json({ message: 'Password reset successful' });

} catch (error) {
res.status(500).json({ message: error.message });
}
};

module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword
};