const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose = require('mongoose');
const { mockUsers } = require('../config/mockData');

// Strict protector for secure routes
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'codespace_secret_key_987654321_jwt_auth');
      
      const isDbConnected = mongoose.connection.readyState === 1;
      if (isDbConnected) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        console.log(`[Offline Fallback] DB offline, returning mock user for ID: ${decoded.id}`);
        req.user = mockUsers[decoded.id] || mockUsers['66487f98e1694f481c4e92a2']; // Default to minimalist
      }
      
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

// Optional helper for public/private endpoints
const optionalProtect = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'codespace_secret_key_987654321_jwt_auth');
      
      const isDbConnected = mongoose.connection.readyState === 1;
      if (isDbConnected) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        req.user = mockUsers[decoded.id] || mockUsers['66487f98e1694f481c4e92a2']; // Default to minimalist
      }
    } catch (error) {
      // Proceed without user object if token fails
    }
  }
  next();
};

module.exports = { protect, optionalProtect };
