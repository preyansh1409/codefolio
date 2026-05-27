const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Don't return password by default
    },
    bio: {
      type: String,
      default: 'Building awesome software. Code snippet lover.',
    },
    avatar: {
      type: String,
      default: '',
    },
    profileImage: {
      type: String,
      default: '',
    },
    resumeUrl: {
      type: String,
      default: '',
    },
    tagline: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: '',
    },
    skills: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    selectedTemplate: {
      type: String,
      default: 'minimal',
    },
    corporateStats: {
      type: mongoose.Schema.Types.Mixed,
      default: [
        { value: "800+", label: "Active clients" },
        { value: "25+", label: "Years practice" },
        { value: "98%", label: "Compliance rate" },
        { value: "₹500Cr", label: "Managed annually" }
      ]
    },
    corporateVerticals: {
      type: mongoose.Schema.Types.Mixed,
      default: [
        { name: "Manufacturing", subtext: "MSME · Large Corp" },
        { name: "Real Estate", subtext: "Builders · Developers" },
        { name: "Healthcare", subtext: "Hospitals · Clinics" },
        { name: "Trading & Export", subtext: "Importers · Exporters" }
      ]
    },
    contactInfo: {
      type: mongoose.Schema.Types.Mixed,
      default: {
        phone: "+91 99099 12345 · +91 79 2658 7890",
        email: "info@sharmaassociates.in",
        linkedin: "",
        github: "",
        office: "304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009",
        hours: "Mon-Sat: 9.30 AM - 7.00 PM"
      }
    },
    views: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    premiumExpiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password using bcrypt before saving user
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
