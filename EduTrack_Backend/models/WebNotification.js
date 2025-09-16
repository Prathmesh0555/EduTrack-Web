const mongoose = require('mongoose');

const webNotificationSchema = new mongoose.Schema({
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['info', 'warning', 'success', 'error', 'attendance', 'system'],
    default: 'info'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  },
  data: {
    type: mongoose.Schema.Types.Mixed // For additional notification data
  }
}, {
  timestamps: true
});

// Index for efficient queries
webNotificationSchema.index({ facultyId: 1, createdAt: -1 });
webNotificationSchema.index({ facultyId: 1, isRead: 1 });

module.exports = mongoose.model('WebNotification', webNotificationSchema);