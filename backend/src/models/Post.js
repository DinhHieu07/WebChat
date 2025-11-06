const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      trim: true,
    },
    media: [{
      type: { type: String, enum: ['image', 'video'] },
      url: { type: String, required: true },
    }],
    viewMode: {
      type: String,
      enum: ['public', 'friends', 'private'],
      default: 'friends',
    },
    likes: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Post', postSchema);