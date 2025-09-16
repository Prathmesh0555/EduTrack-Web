const mongoose = require('mongoose');

const timeSlotSchema = new mongoose.Schema({
  startTime: {
    type: String,
    required: true // Format: "HH:MM"
  },
  endTime: {
    type: String,
    required: true // Format: "HH:MM"
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  room: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    enum: ['lecture', 'lab', 'tutorial', 'meeting', 'office_hours', 'other'],
    default: 'lecture'
  },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  }],
  notes: {
    type: String,
    trim: true
  },
  isRecurring: {
    type: Boolean,
    default: true
  }
});

const dayScheduleSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    required: true
  },
  timeSlots: [timeSlotSchema]
});

const webScheduleSchema = new mongoose.Schema({
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true,
    unique: true
  },
  schedule: [dayScheduleSchema],
  academicYear: {
    type: String,
    default: () => {
      const year = new Date().getFullYear();
      return `${year}-${year + 1}`;
    }
  },
  semester: {
    type: String,
    enum: ['1', '2', '3', '4', '5', '6', '7', '8'],
    default: '1'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
webScheduleSchema.index({ facultyId: 1 });
webScheduleSchema.index({ facultyId: 1, academicYear: 1, semester: 1 });

// Pre-save middleware to update lastModified
webScheduleSchema.pre('save', function(next) {
  this.lastModified = new Date();
  next();
});

module.exports = mongoose.model('WebSchedule', webScheduleSchema);