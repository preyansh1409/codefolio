const express = require('express');
const router = express.Router();
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  reorderProjects,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

// Reorder drag & drop endpoint
router.post('/reorder', protect, reorderProjects);

// Base routes mapping
router.route('/')
  .get(protect, getProjects)
  .post(protect, createProject);

// ID specific routes mapping
router.route('/:id')
  .get(protect, getProjectById)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

module.exports = router;
