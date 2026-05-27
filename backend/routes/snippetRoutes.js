const express = require('express');
const router = express.Router();
const {
  createSnippet,
  getSnippets,
  getMySnippets,
  getSnippetById,
  updateSnippet,
  deleteSnippet,
  getSnippetStats,
} = require('../controllers/snippetController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

// Dashboard statistics
router.get('/stats/dashboard', protect, getSnippetStats);

// User-specific snippets
router.get('/my', protect, getMySnippets);

// Base snippet endpoints
router.route('/')
  .get(optionalProtect, getSnippets)
  .post(protect, createSnippet);

// ID-based snippet endpoints
router.route('/:id')
  .get(optionalProtect, getSnippetById)
  .put(protect, updateSnippet)
  .delete(protect, deleteSnippet);

module.exports = router;
