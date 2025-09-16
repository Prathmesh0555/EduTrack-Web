const mongoose = require('mongoose');

const webResourceSchema = new mongoose.Schema({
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
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['document', 'link', 'video', 'image', 'presentation', 'other'],
    required: true
  },
  category: {
    type: String,
    enum: ['lecture', 'assignment', 'reference', 'tutorial', 'exam', 'other'],
    default: 'other'
  },
  url: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number // in bytes
  },
  mimeType: {
    type: String
  },
  tags: [{
    type: String,
    trim: true
  }],
  isPublic: {
    type: Boolean,
    default: false
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  lastAccessed: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for efficient queries
webResourceSchema.index({ facultyId: 1, createdAt: -1 });
webResourceSchema.index({ facultyId: 1, type: 1 });
webResourceSchema.index({ facultyId: 1, category: 1 });
webResourceSchema.index({ tags: 1 });

module.exports = mongoose.model('WebResource', webResourceSchema);