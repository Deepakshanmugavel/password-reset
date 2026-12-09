const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

const RESET_EXPIRY_MS = 15 * 60 * 1000; // 15 minutes

// Register (used to create a test user)
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed });
    res.status(201).json({ message: 'Registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Login (used to confirm the new password works)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    res.json({ message: 'Login successful' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Step 1: user enters email -> generate random string and email the link
exports.forgotPassword = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const token = crypto.randomBytes(32).toString('hex');
    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + RESET_EXPIRY_MS;
    await user.save();

    const link = `${process.env.CLIENT_URL}/reset-password/${token}`;
    await sendEmail({
      to: user.email,
      subject: 'Password Reset Request',
      html: `<p>Click the link below to reset your password. It expires in 15 minutes.</p>
             <a href="${link}">${link}</a>`,
    });
    res.json({ message: 'Password reset link sent to your email' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not send email' });
  }
};

// Step 2: link opened -> check the string matches and has not expired
exports.verifyToken = async (req, res) => {
  try {
    const user = await User.findOne({ resetToken: req.params.token });
    if (!user) return res.status(400).json({ message: 'Invalid reset link' });
    if (user.resetTokenExpiry < Date.now()) {
      return res.status(400).json({ message: 'Reset link has expired' });
    }
    res.json({ message: 'Valid link' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Step 3: save the new password and clear the random string
exports.resetPassword = async (req, res) => {
  try {
    const user = await User.findOne({ resetToken: req.params.token });
    if (!user) return res.status(400).json({ message: 'Invalid reset link' });
    if (user.resetTokenExpiry < Date.now()) {
      return res.status(400).json({ message: 'Reset link has expired' });
    }

    user.password = await bcrypt.hash(req.body.password, 10);
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
