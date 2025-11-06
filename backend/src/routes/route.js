const express = require('express');

const router = express.Router();
const { register, login, logout } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Authenticated routes
router.post('/logout', authMiddleware, logout);

module.exports = router;