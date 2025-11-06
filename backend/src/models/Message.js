const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      trim: true,
    },
    messageType: {
      type: String,
      enum: ['text', 'image', 'video', 'file', 'call', 'notification'],
      default: 'text',
    },
    mediaUrls: [{
      type: String,
    }],
    viewedBy: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
  },
  {
    timestamps: true,
  }
);

// Rất quan trọng: Đánh index để tăng tốc độ truy vấn tin nhắn
messageSchema.index({ conversation: 1 });
messageSchema.index({ conversation: 1, createdAt: -1 }); // Để lấy tin nhắn mới nhất

module.exports = mongoose.model('Message', messageSchema);