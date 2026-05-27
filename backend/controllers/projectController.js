const Project = require('../models/Project');
const mongoose = require('mongoose');

// @desc    Get all projects for the logged-in user
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let projects = [];

    if (isDbConnected) {
      projects = await Project.find({ user: req.user._id }).sort({ order: 1, createdAt: -1 });
    } else {
      const { mockProjects } = require('../config/mockData');
      projects = mockProjects[req.user._id] || [];
      console.log(`[Offline Fallback] Returning ${projects.length} mock projects for user ID: ${req.user._id}`);
    }

    res.json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Private
const getProjectById = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let project = null;

    if (isDbConnected) {
      project = await Project.findById(req.params.id);
      
      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }

      // Verify ownership
      if (project.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ success: false, message: 'Not authorized to view this project' });
      }
    } else {
      const { mockProjects } = require('../config/mockData');
      const userProjects = mockProjects[req.user._id] || [];
      project = userProjects.find(p => p._id === req.params.id);

      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
    }

    res.json({
      success: true,
      project,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private
const createProject = async (req, res) => {
  try {
    const { title, description, techStack, githubUrl, liveUrl, image, images } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Please provide a title and description' });
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      const mockProj = {
        _id: 'p_mock_' + Date.now(),
        title,
        description,
        techStack: Array.isArray(techStack) ? techStack : [],
        githubUrl: githubUrl || '',
        liveUrl: liveUrl || '',
        image: image || '',
        images: Array.isArray(images) ? images : (image ? [image] : []),
        user: req.user._id,
      };
      console.log('[Offline Fallback] Creating mock project (offline simulation):', title);
      return res.status(201).json({
        success: true,
        project: mockProj,
      });
    }

    const project = await Project.create({
      title,
      description,
      techStack: Array.isArray(techStack) ? techStack : [],
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      image: image || '',
      images: Array.isArray(images) ? images : (image ? [image] : []),
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      project,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update an existing project
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = async (req, res) => {
  try {
    const { title, description, techStack, githubUrl, liveUrl, image, images } = req.body;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (!isDbConnected) {
      const { mockProjects } = require('../config/mockData');
      const userProjects = mockProjects[req.user._id] || [];
      const project = userProjects.find(p => p._id === req.params.id);

      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }

      console.log('[Offline Fallback] Updating mock project (offline simulation):', req.params.id);
      return res.json({
        success: true,
        project: {
          ...project,
          title: title || project.title,
          description: description || project.description,
          techStack: Array.isArray(techStack) ? techStack : project.techStack,
          githubUrl: githubUrl !== undefined ? githubUrl : project.githubUrl,
          liveUrl: liveUrl !== undefined ? liveUrl : project.liveUrl,
          image: image !== undefined ? image : project.image,
          images: Array.isArray(images) ? images : project.images || (image !== undefined ? (image ? [image] : []) : project.images || []),
        },
      });
    }

    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Verify ownership
    if (project.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to update this project' });
    }

    project.title = title || project.title;
    project.description = description || project.description;
    project.techStack = Array.isArray(techStack) ? techStack : project.techStack;
    project.githubUrl = githubUrl !== undefined ? githubUrl : project.githubUrl;
    project.liveUrl = liveUrl !== undefined ? liveUrl : project.liveUrl;
    project.image = image !== undefined ? image : project.image;
    if (images !== undefined) {
      project.images = Array.isArray(images) ? images : [];
    }

    const updatedProject = await project.save();

    res.json({
      success: true,
      project: updatedProject,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private
const deleteProject = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      console.log('[Offline Fallback] Deleting mock project (offline simulation):', req.params.id);
      return res.json({
        success: true,
        message: 'Project removed successfully',
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Verify ownership
    if (project.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this project' });
    }

    await project.deleteOne();

    res.json({
      success: true,
      message: 'Project removed successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Reorder projects for drag & drop sorting
// @route   POST /api/projects/reorder
// @access  Private
const reorderProjects = async (req, res) => {
  try {
    const { orderedIds } = req.body;
    if (!orderedIds || !Array.isArray(orderedIds)) {
      return res.status(400).json({ success: false, message: 'Please provide an array of ordered project IDs' });
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      console.log('[Offline Fallback] Reordering mock projects (offline simulation).');
      return res.json({ success: true, message: 'Projects successfully reordered!' });
    }

    // Atomically write order numbers in bulk!
    const bulkOps = orderedIds.map((id, index) => ({
      updateOne: {
        filter: { _id: id, user: req.user._id },
        update: { order: index }
      }
    }));

    await Project.bulkWrite(bulkOps);

    res.json({ success: true, message: 'Projects successfully reordered!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  reorderProjects,
};
