const mongoose = require('mongoose');

const webMessageSchema = new mongoose.Schema({
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['general', 'attendance', 'performance', 'disciplinary', 'academic', 'personal'],
    default: 'general'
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
  response: {
    type: String,
    trim: true
  },
  responseAt: {
    type: Date
  },
  attachments: [{
    filename: String,
    url: String,
    mimeType: String,
    size: Number
  }],
  metadata: {
    type: mongoose.Schema.Types.Mixed // For additional message data
  }
}, {
  timestamps: true
});

// Index for efficient queries
webMessageSchema.index({ facultyId: 1, createdAt: -1 });
webMessageSchema.index({ student: 1, createdAt: -1 });
webMessageSchema.index({ facultyId: 1, student: 1 });
webMessageSchema.index({ facultyId: 1, isRead: 1 });

module.exports = mongoose.model('WebMessage', webMessageSchema);