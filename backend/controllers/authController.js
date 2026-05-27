const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose = require('mongoose');

// Reserved system routing slugs to prevent wildcard hijacking
const reservedRoutes = [
  'admin',
  'login',
  'register',
  'signup',
  'dashboard',
  'profile',
  'projects',
  'skills',
  'settings',
  'api',
  'auth',
  'portfolio',
  'contact',
  'index',
  'home',
  'root',
  'static',
  'assets',
  'public',
  'status',
];

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'codespace_secret_key_987654321_jwt_auth', {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, username } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter all fields' });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    let finalUsername;
    if (username) {
      const usernameLower = username.trim().toLowerCase();
      if (!/^[a-z0-9_-]+$/.test(usernameLower)) {
        return res.status(400).json({ success: false, message: 'Username can only contain letters, numbers, hyphens, and underscores' });
      }

      // Block reserved system routing keys
      if (reservedRoutes.includes(usernameLower)) {
        return res.status(400).json({ success: false, message: 'Username already taken' });
      }

      const usernameExists = await User.findOne({ username: usernameLower });
      if (usernameExists) {
        return res.status(400).json({ success: false, message: 'Username already taken' });
      }
      finalUsername = usernameLower;
    } else {
      // Generate unique default username from email
      const baseUsername = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
      let uniqueUsername = baseUsername;
      let usernameExists = await User.findOne({ username: uniqueUsername });
      let count = 1;
      while (usernameExists) {
        uniqueUsername = `${baseUsername}${count}`;
        usernameExists = await User.findOne({ username: uniqueUsername });
        count++;
      }
      finalUsername = uniqueUsername;
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      username: finalUsername,
    });

    if (user) {
      res.status(201).json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        bio: user.bio,
        avatar: user.avatar,
        profileImage: user.profileImage,
        resumeUrl: user.resumeUrl,
        tagline: user.tagline,
        location: user.location,
        skills: user.skills,
        selectedTemplate: user.selectedTemplate,
        isPremium: user.isPremium || false,
        premiumExpiresAt: user.premiumExpiresAt || null,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter all fields' });
    }

    let user = null;
    let isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      try {
        user = await User.findOne({ email }).select('+password');
      } catch (err) {
        console.warn('Database query failed, falling back to offline login:', err.message);
        isDbConnected = false;
      }
    }

    if (user && isDbConnected) {
      if (await user.matchPassword(password)) {
        return res.json({
          success: true,
          _id: user._id,
          name: user.name,
          email: user.email,
          username: user.username,
          bio: user.bio,
          avatar: user.avatar,
          profileImage: user.profileImage,
          resumeUrl: user.resumeUrl,
          tagline: user.tagline,
          location: user.location,
           skills: user.skills,
          selectedTemplate: user.selectedTemplate,
          corporateStats: user.corporateStats,
          corporateVerticals: user.corporateVerticals,
          contactInfo: user.contactInfo,
          isPremium: user.isPremium || false,
          premiumExpiresAt: user.premiumExpiresAt || null,
          token: generateToken(user._id),
        });
      } else {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
    }

    // OFFLINE FALLBACK: Allow instant login for seeded accounts if database is unreachable!
    const normalizedEmail = email.toLowerCase().trim();
    if (password === 'password123' || password === '14092004') {
      let mockUser = null;
      if (normalizedEmail === 'ca@sharmaassociates.in' || normalizedEmail === 'patelpreyansh1409@gmail.com' || normalizedEmail === 'corporate@codespace.dev') {
        mockUser = {
          _id: '66487f98e1694f481c4e92a1', // Match real seeded IDs
          name: 'Sharma & Associates',
          email: 'patelpreyansh1409@gmail.com',
          username: 'corporate',
          bio: 'Over 25 years of delivering audit, taxation, and strategic advisory excellence to businesses and families across Gujarat and India.',
          tagline: 'Chartered Accountants · Ahmedabad',
          location: '304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009',
          selectedTemplate: 'corporate-ca',
          skills: {
            frontend: ['GST registration', 'GSTR filing', 'Departmental audits', 'ITC reconciliation', 'Customs advisory'],
            backend: ['Income tax planning', 'ITR filing', 'Scrutiny assessments', 'Appeals Tribunal representation'],
            database: ['Statutory Audit', 'Bank audits', 'Internal Audit', 'IFC testing', 'Management reporting'],
            devops: ['Project reports', 'Valuations', 'FEMA advisory', 'M&A due diligence', 'Financial projections']
          },
          corporateStats: [
            { value: "800+", label: "Active clients" },
            { value: "25+", label: "Years practice" },
            { value: "98%", label: "Compliance rate" },
            { value: "₹500Cr", label: "Managed annually" }
          ],
          corporateVerticals: [
            { name: "Manufacturing", subtext: "MSME · Large Corp" },
            { name: "Real Estate", subtext: "Builders · Developers" },
            { name: "Healthcare", subtext: "Hospitals · Clinics" },
            { name: "Trading & Export", subtext: "Importers · Exporters" }
          ],
          contactInfo: {
            phone: "+91 99099 12345 · +91 79 2658 7890",
            email: "info@sharmaassociates.in",
            linkedin: "",
            github: "",
            office: "304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009",
            hours: "Mon-Sat: 9.30 AM - 7.00 PM"
          }
        };
      } else if (normalizedEmail === 'minimalist@codespace.dev') {
        mockUser = {
          _id: '66487f98e1694f481c4e92a2',
          name: 'Minami SL',
          email: 'minimalist@codespace.dev',
          username: 'minimalist',
          bio: 'Designing clean, high-performance web systems. Obsessed with elegant typography, minimalist visual design systems, and fluid micro-animations.',
          tagline: 'Frontend Architect & Designer',
          location: 'Bangalore, India',
          selectedTemplate: 'minimal-apple',
          skills: {
            frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Vue 3'],
            backend: ['Node.js', 'Python', 'Django', 'FastAPI', 'Express']
          }
        };
      } else if (normalizedEmail === 'cyberpunk@codespace.dev') {
        mockUser = {
          _id: '66487f98e1694f481c4e92a3',
          name: 'Zero Cool',
          email: 'cyberpunk@codespace.dev',
          username: 'cyberpunk',
          bio: 'Securing the grid. Custom firmware engineer, smart contract auditor, and kernel level exploit researcher. Running nodes in darknets since 1995.',
          tagline: 'Cybersecurity Architect & Full-Stack Hacker',
          location: 'Neo-Tokyo Sector 4',
          selectedTemplate: 'cyberpunk-terminal',
          skills: {
            frontend: ['Reverse Engineering', 'Exploit Dev', 'Kernel Hacking', 'Assembly', 'C/C++'],
            backend: ['Solidity', 'Go', 'Rust', 'Node.js', 'Python']
          }
        };
      }

      if (mockUser) {
        console.log(`[Offline Fallback] Successfully logged in mock user: ${mockUser.name}`);
        return res.json({
          success: true,
          ...mockUser,
          isPremium: mockUser.isPremium || false,
          premiumExpiresAt: mockUser.premiumExpiresAt || null,
          token: generateToken(mockUser._id),
          isMock: true
        });
      }
    }

    res.status(401).json({ success: false, message: 'Invalid email or password' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let user = null;

    if (isDbConnected) {
      user = await User.findById(req.user._id);
    } else {
      user = req.user; // Already holds the mock user from protect middleware
    }

    if (user) {
      res.json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        bio: user.bio,
        avatar: user.avatar,
        profileImage: user.profileImage,
        resumeUrl: user.resumeUrl,
        tagline: user.tagline,
        location: user.location,
        skills: user.skills,
        selectedTemplate: user.selectedTemplate,
        corporateStats: user.corporateStats,
        corporateVerticals: user.corporateVerticals,
        contactInfo: user.contactInfo,
        isPublished: user.isPublished || false,
        isPremium: user.isPremium || false,
        premiumExpiresAt: user.premiumExpiresAt || null,
        views: user.views || 0,
      });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      console.log('[Offline Fallback] Update profile request received. Simulating successful update.');
      return res.json({
        success: true,
        _id: req.user._id,
        name: req.body.name || req.user.name,
        email: req.user.email,
        username: req.body.username || req.user.username,
        bio: req.body.bio !== undefined ? req.body.bio : req.user.bio,
        avatar: req.body.avatar !== undefined ? req.body.avatar : req.user.avatar,
        profileImage: req.body.profileImage !== undefined ? req.body.profileImage : req.user.profileImage,
        resumeUrl: req.body.resumeUrl !== undefined ? req.body.resumeUrl : req.user.resumeUrl,
        tagline: req.body.tagline !== undefined ? req.body.tagline : req.user.tagline,
        location: req.body.location !== undefined ? req.body.location : req.user.location,
        skills: req.body.skills !== undefined ? req.body.skills : req.user.skills,
        selectedTemplate: req.body.selectedTemplate !== undefined ? req.body.selectedTemplate : req.user.selectedTemplate,
        corporateStats: req.body.corporateStats !== undefined ? req.body.corporateStats : req.user.corporateStats,
        corporateVerticals: req.body.corporateVerticals !== undefined ? req.body.corporateVerticals : req.user.corporateVerticals,
        contactInfo: req.body.contactInfo !== undefined ? req.body.contactInfo : req.user.contactInfo,
        isPublished: req.body.isPublished !== undefined ? req.body.isPublished : (req.user.isPublished || false),
        isPremium: req.user.isPremium || false,
        premiumExpiresAt: req.user.premiumExpiresAt || null,
        token: generateToken(req.user._id),
      });
    }

    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
      user.avatar = req.body.avatar !== undefined ? req.body.avatar : user.avatar;
      user.profileImage = req.body.profileImage !== undefined ? req.body.profileImage : user.profileImage;
      user.resumeUrl = req.body.resumeUrl !== undefined ? req.body.resumeUrl : user.resumeUrl;
      user.tagline = req.body.tagline !== undefined ? req.body.tagline : user.tagline;
      user.location = req.body.location !== undefined ? req.body.location : user.location;

      if (req.body.username !== undefined) {
        const usernameVal = req.body.username.trim().toLowerCase();
        if (usernameVal) {
          const usernameExists = await User.findOne({ username: usernameVal, _id: { $ne: user._id } });
          if (usernameExists) {
            return res.status(400).json({ success: false, message: 'Username is already taken' });
          }
          user.username = usernameVal;
        }
      }

      if (req.body.selectedTemplate !== undefined) {
        user.selectedTemplate = req.body.selectedTemplate;
      }

      if (req.body.skills !== undefined) {
        user.skills = req.body.skills;
        user.markModified('skills');
      }

      if (req.body.corporateStats !== undefined) {
        user.corporateStats = req.body.corporateStats;
        user.markModified('corporateStats');
      }

      if (req.body.corporateVerticals !== undefined) {
        user.corporateVerticals = req.body.corporateVerticals;
        user.markModified('corporateVerticals');
      }

      if (req.body.contactInfo !== undefined) {
        user.contactInfo = req.body.contactInfo;
        user.markModified('contactInfo');
      }

      if (req.body.isPublished !== undefined) {
        user.isPublished = req.body.isPublished;
      }

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();

      res.json({
        success: true,
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        username: updatedUser.username,
        bio: updatedUser.bio,
        avatar: updatedUser.avatar,
        profileImage: updatedUser.profileImage,
        resumeUrl: updatedUser.resumeUrl,
        tagline: updatedUser.tagline,
        location: updatedUser.location,
        skills: updatedUser.skills,
        selectedTemplate: updatedUser.selectedTemplate,
        corporateStats: updatedUser.corporateStats,
        corporateVerticals: updatedUser.corporateVerticals,
        contactInfo: updatedUser.contactInfo,
        isPublished: updatedUser.isPublished || false,
        isPremium: updatedUser.isPremium || false,
        premiumExpiresAt: updatedUser.premiumExpiresAt || null,
        views: updatedUser.views || 0,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user public portfolio details (User profile + Projects)
// @route   GET /api/auth/portfolio/:userId
// @access  Public
const getPublicPortfolio = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let user = null;
    let projects = [];

    if (isDbConnected) {
      user = await User.findOne({ username: req.params.username.toLowerCase() });
      if (!user) {
        return res.status(404).json({ success: false, message: 'User profile not found' });
      }

      if (user.isPublished === false) {
        return res.status(403).json({ success: false, isNotPublished: true, message: 'Portfolio has not been published yet.' });
      }

      // Dynamic views analytics tracker increment
      user.views = (user.views || 0) + 1;
      await user.save();

      const Project = require('../models/Project');
      projects = await Project.find({ user: user._id }).sort({ order: 1, createdAt: -1 });
    } else {
      const { mockUsers, mockProjects } = require('../config/mockData');
      console.log(`[Offline Fallback] Fetching mock portfolio for username: ${req.params.username}`);
      user = Object.values(mockUsers).find(u => u.username === req.params.username.toLowerCase());
      
      if (!user) {
        return res.status(404).json({ success: false, message: 'User profile not found' });
      }

      if (user.isPublished === false) {
        return res.status(403).json({ success: false, isNotPublished: true, message: 'Portfolio has not been published yet.' });
      }
      
      projects = mockProjects[user._id] || [];
    }

    res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        bio: user.bio,
        avatar: user.avatar,
        profileImage: user.profileImage,
        resumeUrl: user.resumeUrl,
        tagline: user.tagline,
        location: user.location,
        skills: user.skills,
        selectedTemplate: user.selectedTemplate || 'minimal',
        corporateStats: user.corporateStats,
        corporateVerticals: user.corporateVerticals,
        contactInfo: user.contactInfo,
        views: user.views || 0,
      },
      projects,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Send contact email to portfolio owner using Nodemailer
// @route   POST /api/auth/portfolio/contact
// @access  Public
const sendContactEmail = async (req, res) => {
  try {
    const { username, name, email, message } = req.body;

    if (!username || !name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please enter all fields' });
    }

    // Find portfolio owner by username
    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Portfolio owner not found' });
    }

    // Save message to database
    const Message = require('../models/Message');
    await Message.create({
      user: user._id,
      name,
      email,
      message
    });

    const nodemailer = require('nodemailer');

    // Create reusable transporter object using Ethereal (or Gmail, etc.)
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
      port: process.env.EMAIL_PORT || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER || 'leola.mcdermott@ethereal.email', // placeholder/test credentials
        pass: process.env.EMAIL_PASS || 'd1Q2wW9d3QzC7pUvYy',
      },
    });

    // HTML body construction
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 8px;">New Contact Message</h2>
        <p>You have received a new visitor inquiry from your <strong>CodeSpace Portfolio</strong>.</p>
        <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px; margin: 20px 0;">
          <p style="margin: 0 0 10px 0;"><strong>Sender Name:</strong> ${name}</p>
          <p style="margin: 0 0 10px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p style="margin: 0;"><strong>Message:</strong></p>
          <p style="margin: 5px 0 0 0; white-space: pre-wrap; color: #374151; line-height: 1.5;">${message}</p>
        </div>
        <p style="font-size: 12px; color: #9ca3af; text-align: center; margin-top: 30px; border-top: 1px solid #e5e7eb; padding-top: 15px;">
          This email was sent via the CodeSpace Dynamic Portfolio Contact system.
        </p>
      </div>
    `;

    // Send mail with defined transport object
    const info = await transporter.sendMail({
      from: `CodeSpace Portfolios <${process.env.EMAIL_USER || 'leola.mcdermott@ethereal.email'}>`,
      to: user.email, // forward to portfolio owner!
      replyTo: email, // so the owner can reply directly to the visitor!
      subject: `[CodeSpace Inquiry] Message from ${name}`,
      html: htmlContent,
    });

    console.log('Message sent: %s', info.messageId);

    res.json({
      success: true,
      message: 'Your message has been successfully routed and sent to the developer!',
    });
  } catch (error) {
    console.error('Nodemailer routing error:', error);
    res.status(500).json({ success: false, message: 'Mail server error: Failed to route message.' });
  }
};

// @desc    Check if username is available
// @route   GET /api/auth/check-username/:username
// @access  Public
const checkUsernameAvailability = async (req, res) => {
  try {
    const username = req.params.username.trim().toLowerCase();

    if (!username) {
      return res.status(400).json({ success: false, message: 'Username is required' });
    }

    if (!/^[a-z0-9_-]+$/.test(username)) {
      return res.status(400).json({ success: false, message: 'Username can only contain letters, numbers, hyphens, and underscores' });
    }

    // Block reserved system routing keys
    if (reservedRoutes.includes(username)) {
      return res.json({ success: true, available: false, message: 'Username already taken' });
    }

    const user = await User.findOne({ username });
    if (user) {
      return res.json({ success: true, available: false, message: 'Username already taken' });
    }

    res.json({ success: true, available: true, message: 'Username is available' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload image to Cloudinary (with base64 database fallback uploader)
// @route   POST /api/auth/upload
// @access  Private (Authenticated)
const uploadImage = async (req, res) => {
  try {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ success: false, message: 'No image data provided' });
    }

    const cloudinary = require('cloudinary').v2;

    // Check if Cloudinary keys are configured in process.env
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      console.log('Uploading image to Cloudinary...');
      
      // Configure Cloudinary dynamically on invocation
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });

      const uploadResponse = await cloudinary.uploader.upload(image, {
        folder: 'codespace_portfolio',
      });
      
      return res.json({
        success: true,
        url: uploadResponse.secure_url,
        message: 'Image successfully uploaded to Cloudinary!',
      });
    }

    // Graceful fallback to raw base64 dataURI
    console.log('No Cloudinary credentials found. Falling back to MongoDB storage.');
    return res.json({
      success: true,
      url: image,
      message: 'Image processed using local base64 fallback.',
    });
  } catch (error) {
    console.error('Upload handler error:', error);
    res.status(500).json({ success: false, message: 'Image upload failed: ' + error.message });
  }
};

// @desc    Search public portfolios by keyword (skills, name, username, bio, tagline)
// @route   GET /api/auth/portfolios
const searchPortfolios = async (req, res) => {
  try {
    const { search } = req.query;
    let query = { isPublished: true };

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query = {
        isPublished: true,
        $or: [
          { name: searchRegex },
          { username: searchRegex },
          { bio: searchRegex },
          { tagline: searchRegex },
          { 'skills.frontend': searchRegex },
          { 'skills.backend': searchRegex },
          { 'skills.database': searchRegex },
          { 'skills.devops': searchRegex },
          { 'skills.mobile': searchRegex },
          { 'skills.security': searchRegex },
          { 'skills.ai': searchRegex }
        ]
      };
    }

    const users = await User.find(query).select('name username avatar profileImage tagline bio location selectedTemplate skills isPublished');
    res.json({ success: true, count: users.length, portfolios: users });
  } catch (error) {
    console.error('Error searching portfolios:', error);
    res.status(500).json({ success: false, message: 'Server error searching portfolios' });
  }
};

// @desc    Upgrade user to premium (Simulated checkout)
// @route   POST /api/auth/subscribe
// @access  Private
const subscribePremium = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let user = null;

    if (isDbConnected) {
      user = await User.findById(req.user._id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      user.isPremium = true;
      user.premiumExpiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // 1 year expiry
      await user.save();
    } else {
      user = req.user;
      user.isPremium = true;
      user.premiumExpiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
    }

    res.json({
      success: true,
      message: 'Simulated subscription successful! Welcome to CodeFolio Premium.',
      isPremium: true,
      premiumExpiresAt: user.premiumExpiresAt
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's contact messages
// @route   GET /api/auth/messages
// @access  Private
const getUserMessages = async (req, res) => {
  try {
    const Message = require('../models/Message');
    const messages = await Message.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a contact message
// @route   DELETE /api/auth/messages/:id
// @access  Private
const deleteUserMessage = async (req, res) => {
  try {
    const Message = require('../models/Message');
    const message = await Message.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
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
};

