const User = require('../models/user.js');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
  console.log(req.body);

  const { fullName, email, password, profileImageUrl } = req.body;
  //check for missing values
  if (!fullName || !email || !password) {
    return res
      .status(400)
      .json({ message: 'Please provide all the required fields' });
  }
  //check if email already exists
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const user = await User.create({
      fullName,
      email,
      password,
      profileImageUrl,
    });
    return res
      .status(201)
      .json({
        message: 'User created successfully',
        id: user._id,
        user,
        token: jwt.sign({ id: user._id }, process.env.ACCESS_TOKEN_SECRET, {
          expiresIn: '1h',
        }),
      });
  } catch (err) {
    return res
      .status(500)
      .json({ message: 'Error creating user', error: err.message });
  }
  // return res.status(200).json({message:'User created successfully'})
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  //check for missing values
  if (!email || !password) {
    return res
      .status(400)
      .json({ message: 'Please provide all the required fields' });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }
    res
      .status(200)
      .json({
        message: 'User found',
        id: user._id,
        user,
        token: jwt.sign({ id: user._id }, process.env.ACCESS_TOKEN_SECRET, {
          expiresIn: '1h',
        }),
      });
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Error creating user', error: err.message });
  }
};

const getUserInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User found', user });
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Error creating user', error: err.message });
  }
};

module.exports = { registerUser, loginUser, getUserInfo };
