const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  getPublicPortfolio,
  sendContactEmail,
  checkUsernameAvailability,
  uploadImage,
  searchPortfolios,
  subscribePremium,
  getUserMessages,
  deleteUserMessage,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.post('/subscribe', protect, subscribePremium);

router.get('/messages', protect, getUserMessages);
router.delete('/messages/:id', protect, deleteUserMessage);

router.get('/portfolios', searchPortfolios);
router.get('/portfolio/:username', getPublicPortfolio);
router.get('/check-username/:username', checkUsernameAvailability);
router.post('/portfolio/contact', sendContactEmail);
router.post('/upload', protect, uploadImage);

module.exports = router;
