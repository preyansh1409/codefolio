const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a snippet title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    code: {
      type: String,
      required: [true, 'Please add the code content'],
    },
    language: {
      type: String,
      required: [true, 'Please specify the code language'],
      default: 'javascript',
      trim: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexing for search
snippetSchema.index({ title: 'text', description: 'text', code: 'text' });

module.exports = mongoose.model('Snippet', snippetSchema);
