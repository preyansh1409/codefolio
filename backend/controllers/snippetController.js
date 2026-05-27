const Snippet = require('../models/Snippet');
const mongoose = require('mongoose');

// @desc    Create a new snippet
// @route   POST /api/snippets
// @access  Private
const createSnippet = async (req, res) => {
  try {
    const { title, description, code, language, tags, isPublic } = req.body;

    if (!title || !code || !language) {
      return res.status(400).json({ success: false, message: 'Please provide title, code, and language' });
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      const { mockSnippets } = require('../config/mockData');
      const mockSnippet = {
        _id: 's_mock_' + Date.now(),
        user: {
          _id: req.user._id,
          name: req.user.name,
          avatar: req.user.avatar || '',
        },
        title,
        description,
        code,
        language: language.toLowerCase(),
        tags: tags || [],
        isPublic: isPublic !== undefined ? isPublic : true,
        createdAt: new Date().toISOString(),
      };
      mockSnippets.unshift(mockSnippet);
      console.log('[Offline Fallback] Creating mock snippet (offline simulation):', title);
      return res.status(201).json({ success: true, snippet: mockSnippet });
    }

    const snippet = await Snippet.create({
      user: req.user._id,
      title,
      description,
      code,
      language: language.toLowerCase(),
      tags: tags || [],
      isPublic: isPublic !== undefined ? isPublic : true,
    });

    res.status(201).json({ success: true, snippet });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all public snippets (and user's own snippets) with filtering and search
// @route   GET /api/snippets
// @access  Public (Optional auth if passed, else just public snippets)
const getSnippets = async (req, res) => {
  try {
    const { search, language, tag, userId } = req.query;
    const isDbConnected = mongoose.connection.readyState === 1;
    let snippets = [];

    if (isDbConnected) {
      let query = {};
      let loggedInUserId = null;
      if (req.user) {
        loggedInUserId = req.user._id;
      }

      // Default visibility filter
      if (loggedInUserId) {
        query.$or = [
          { isPublic: true },
          { user: loggedInUserId }
        ];
      } else {
        query.isPublic = true;
      }

      // Filter by specific user if provided
      if (userId) {
        if (loggedInUserId && loggedInUserId.toString() === userId.toString()) {
          query.user = userId;
        } else {
          query.user = userId;
          query.isPublic = true;
        }
      }

      if (language) {
        query.language = language.toLowerCase();
      }

      if (tag) {
        query.tags = tag;
      }

      if (search) {
        query.$text = { $search: search };
      }

      snippets = await Snippet.find(query)
        .populate('user', 'name avatar')
        .sort({ createdAt: -1 });
    } else {
      const { mockSnippets } = require('../config/mockData');
      snippets = [...mockSnippets];

      // Visibility filter
      let loggedInUserId = req.user ? req.user._id : null;
      if (userId) {
        if (loggedInUserId && loggedInUserId.toString() === userId.toString()) {
          snippets = snippets.filter(s => s.user._id === userId);
        } else {
          snippets = snippets.filter(s => s.user._id === userId && s.isPublic);
        }
      } else {
        if (loggedInUserId) {
          snippets = snippets.filter(s => s.isPublic || s.user._id === loggedInUserId);
        } else {
          snippets = snippets.filter(s => s.isPublic);
        }
      }

      if (language) {
        snippets = snippets.filter(s => s.language === language.toLowerCase());
      }

      if (tag) {
        snippets = snippets.filter(s => s.tags && s.tags.includes(tag.toLowerCase()));
      }

      if (search) {
        const searchRegex = new RegExp(search, 'i');
        snippets = snippets.filter(s =>
          searchRegex.test(s.title) ||
          searchRegex.test(s.description) ||
          searchRegex.test(s.code)
        );
      }
      console.log(`[Offline Fallback] Returning ${snippets.length} mock snippets.`);
    }

    res.json({ success: true, count: snippets.length, snippets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's snippets
// @route   GET /api/snippets/my
// @access  Private
const getMySnippets = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let snippets = [];

    if (isDbConnected) {
      snippets = await Snippet.find({ user: req.user._id })
        .populate('user', 'name avatar')
        .sort({ createdAt: -1 });
    } else {
      const { mockSnippets } = require('../config/mockData');
      snippets = mockSnippets.filter(s => s.user._id === req.user._id);
      console.log(`[Offline Fallback] Returning ${snippets.length} mock snippets for user: ${req.user._id}`);
    }

    res.json({ success: true, count: snippets.length, snippets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single snippet by ID
// @route   GET /api/snippets/:id
// @access  Public (if public, else private to owner)
const getSnippetById = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let snippet = null;

    if (isDbConnected) {
      snippet = await Snippet.findById(req.idParam || req.params.id).populate('user', 'name bio avatar');

      if (!snippet) {
        return res.status(404).json({ success: false, message: 'Snippet not found' });
      }

      // Authorization checks: if snippet is private, ensure requester is the owner
      if (!snippet.isPublic) {
        if (!req.user || req.user._id.toString() !== snippet.user._id.toString()) {
          return res.status(403).json({ success: false, message: 'Access denied to private snippet' });
        }
      }
    } else {
      const { mockSnippets } = require('../config/mockData');
      snippet = mockSnippets.find(s => s._id === (req.idParam || req.params.id));

      if (!snippet) {
        return res.status(404).json({ success: false, message: 'Snippet not found' });
      }

      // Authorization checks: if snippet is private, ensure requester is the owner
      if (!snippet.isPublic) {
        if (!req.user || req.user._id.toString() !== snippet.user._id.toString()) {
          return res.status(403).json({ success: false, message: 'Access denied to private snippet' });
        }
      }
    }

    res.json({ success: true, snippet });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update snippet
// @route   PUT /api/snippets/:id
// @access  Private
const updateSnippet = async (req, res) => {
  try {
    const { title, description, code, language, tags, isPublic } = req.body;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (!isDbConnected) {
      const { mockSnippets } = require('../config/mockData');
      const snippet = mockSnippets.find(s => s._id === req.params.id);
      if (!snippet) {
        return res.status(404).json({ success: false, message: 'Snippet not found' });
      }

      snippet.title = title || snippet.title;
      snippet.description = description !== undefined ? description : snippet.description;
      snippet.code = code || snippet.code;
      snippet.language = language ? language.toLowerCase() : snippet.language;
      snippet.tags = tags || snippet.tags;
      snippet.isPublic = isPublic !== undefined ? isPublic : snippet.isPublic;

      console.log('[Offline Fallback] Updating mock snippet (offline simulation):', req.params.id);
      return res.json({
        success: true,
        snippet
      });
    }

    let snippet = await Snippet.findById(req.params.id);

    if (!snippet) {
      return res.status(404).json({ success: false, message: 'Snippet not found' });
    }

    // Check ownership
    if (snippet.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this snippet' });
    }

    snippet.title = title || snippet.title;
    snippet.description = description !== undefined ? description : snippet.description;
    snippet.code = code || snippet.code;
    snippet.language = language ? language.toLowerCase() : snippet.language;
    snippet.tags = tags || snippet.tags;
    snippet.isPublic = isPublic !== undefined ? isPublic : snippet.isPublic;

    const updatedSnippet = await snippet.save();

    res.json({ success: true, snippet: updatedSnippet });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete snippet
// @route   DELETE /api/snippets/:id
// @access  Private
const deleteSnippet = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      const { mockSnippets } = require('../config/mockData');
      const index = mockSnippets.findIndex(s => s._id === req.params.id);
      if (index !== -1) {
        mockSnippets.splice(index, 1);
      }
      console.log('[Offline Fallback] Deleting mock snippet (offline simulation):', req.params.id);
      return res.json({ success: true, message: 'Snippet removed' });
    }

    const snippet = await Snippet.findById(req.params.id);

    if (!snippet) {
      return res.status(404).json({ success: false, message: 'Snippet not found' });
    }

    // Check ownership
    if (snippet.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this snippet' });
    }

    await snippet.deleteOne();

    res.json({ success: true, message: 'Snippet removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's stats
// @route   GET /api/snippets/stats/dashboard
// @access  Private
const getSnippetStats = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let snippets = [];

    if (isDbConnected) {
      snippets = await Snippet.find({ user: req.user._id });
    } else {
      const { mockSnippets } = require('../config/mockData');
      snippets = mockSnippets.filter(s => s.user._id === req.user._id);
    }

    // Aggregations
    const totalCount = snippets.length;
    const publicCount = snippets.filter(s => s.isPublic).length;
    const privateCount = totalCount - publicCount;

    const languageCounts = {};
    const tagsCounts = {};

    snippets.forEach(s => {
      const lang = s.language || 'other';
      languageCounts[lang] = (languageCounts[lang] || 0) + 1;

      if (s.tags && Array.isArray(s.tags)) {
        s.tags.forEach(t => {
          if (t && t.trim() !== '') {
            const formattedTag = t.trim().toLowerCase();
            tagsCounts[formattedTag] = (tagsCounts[formattedTag] || 0) + 1;
          }
        });
      }
    });

    const languageData = Object.keys(languageCounts).map(name => ({
      name,
      value: languageCounts[name]
    })).sort((a, b) => b.value - a.value);

    const tagData = Object.keys(tagsCounts).map(name => ({
      name,
      count: tagsCounts[name]
    })).sort((a, b) => b.count - a.count).slice(0, 10);

    res.json({
      success: true,
      stats: {
        totalCount,
        publicCount,
        privateCount,
        languageData,
        tagData,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createSnippet,
  getSnippets,
  getMySnippets,
  getSnippetById,
  updateSnippet,
  deleteSnippet,
  getSnippetStats,
};
