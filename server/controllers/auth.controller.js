const User = require('../models/User');
const generateToken = require('../utils/generateToken');

exports.register = async (req, res) => {
  const { username, email, password, phone } = req.body;
  try {
    console.log('Registration attempt:', { username, email });
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log('Email already registered');
      return res.status(400).json({ message: 'Email already registered' });
    }

    console.log('Creating user in DB...');
    const user = await User.create({ username, email, password, phone });
    if (!user) {
      console.error('User creation failed: No user returned from DB');
      return res.status(500).json({ message: 'User creation failed' });
    }
    console.log('User created:', user);
    const token = generateToken(user._id);
    res.status(201).json({ token, user });
  } catch (err) {
    console.error('Registration error:', err);
    if (err.name === 'MongoServerError') {
      console.error('MongoDB error details:', err);
    }
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    console.log('Login attempt:', { email });
    if (!user) {
      console.log('User not found');
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const passwordMatch = await user.matchPassword(password);
    console.log('Password match:', passwordMatch);
    if (!passwordMatch) {
      console.log('Password incorrect');
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = generateToken(user._id);
    res.status(200).json({ token, user });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }
    user.otp = null;
    await user.save();
    res.status(200).json({ message: 'OTP verified' });
  } catch (err) {
    res.status(500).json({ message: 'OTP verification failed', error: err.message });
  }
};
