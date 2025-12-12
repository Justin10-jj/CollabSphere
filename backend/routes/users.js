// routes/users.js
const express = require('express');
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');
const router = express.Router();


// Get all users (for collaborator dropdown)
router.get('/', verifyToken, async (req, res) => {
  try {
    const users = await User.find({}, 'name email profilePhoto');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id, 'name email profilePhoto');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});




router.put('/me', verifyToken, async (req, res) => {
  try {
    const { name, email, profilePhoto } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, profilePhoto },
      { new: true }
    );
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});



// Update logged-in user profile
// Update logged-in user profile
router.put('/me', verifyToken, async (req, res) => {
  try {
    const { name, email, profilePhoto } = req.body; // profilePhoto is a string
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, profilePhoto },
      { new: true }
    );
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
