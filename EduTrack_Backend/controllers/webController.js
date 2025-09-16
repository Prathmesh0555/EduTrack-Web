const Faculty = require('../models/Faculty');
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const WebNotification = require('../models/WebNotification');
const WebResource = require('../models/WebResource');
const WebMessage = require('../models/WebMessage');
const WebGoal = require('../models/WebGoal');
const WebSchedule = require('../models/WebSchedule');

// Dashboard data
const getWebDashboard = async (req, res) => {
  try {
    const facultyId = req.user.id;
    
    // Get faculty info
    const faculty = await Faculty.findById(facultyId).select('-password');
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    // Get students count
    const studentsCount = await Student.countDocuments();
    
    // Get today's attendance
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const todayAttendance = await Attendance.find({
      date: { $gte: today, $lt: tomorrow }
    }).populate('student', 'name rollNo');

    // Get recent notifications
    const notifications = await WebNotification.find({ facultyId })
      .sort({ createdAt: -1 })
      .limit(5);

    // Get recent messages
    const messages = await WebMessage.find({ facultyId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('student', 'name rollNo');

    res.json({
      success: true,
      data: {
        faculty,
        stats: {
          totalStudents: studentsCount,
          presentToday: todayAttendance.filter(a => a.status === 'present').length,
          absentToday: todayAttendance.filter(a => a.status === 'absent').length,
          totalAttendanceRecords: todayAttendance.length
        },
        recentNotifications: notifications,
        recentMessages: messages,
        todayAttendance
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard data',
      error: error.message
    });
  }
};

// Profile management
const getWebProfile = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.user.id).select('-password');
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.json({
      success: true,
      data: faculty
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
};

const updateWebProfile = async (req, res) => {
  try {
    const { name, email, department, designation, mobileNumber } = req.body;
    
    const faculty = await Faculty.findByIdAndUpdate(
      req.user.id,
      { name, email, department, designation, mobileNumber },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: faculty
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
};

// Notifications
const getWebNotifications = async (req, res) => {
  try {
    const notifications = await WebNotification.find({ facultyId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      data: notifications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching notifications',
      error: error.message
    });
  }
};

// Resources
const getWebResources = async (req, res) => {
  try {
    const resources = await WebResource.find({ facultyId: req.user.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: resources
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching resources',
      error: error.message
    });
  }
};

// Attendance
const getWebAttendance = async (req, res) => {
  try {
    const { date, studentId } = req.query;
    let query = {};

    if (date) {
      const targetDate = new Date(date);
      targetDate.setHours(0, 0, 0, 0);
      const nextDay = new Date(targetDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: targetDate, $lt: nextDay };
    }

    if (studentId) {
      query.student = studentId;
    }

    const attendance = await Attendance.find(query)
      .populate('student', 'name rollNo division batch')
      .sort({ date: -1 });

    res.json({
      success: true,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance',
      error: error.message
    });
  }
};

// Students
const getWebStudents = async (req, res) => {
  try {
    const students = await Student.find({})
      .select('name rollNo email division batch year mobileNumber')
      .sort({ rollNo: 1 });

    res.json({
      success: true,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
};

// Messages
const getWebMessages = async (req, res) => {
  try {
    const messages = await WebMessage.find({ facultyId: req.user.id })
      .populate('student', 'name rollNo')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: messages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching messages',
      error: error.message
    });
  }
};

const sendWebMessage = async (req, res) => {
  try {
    const { studentId, message, type = 'general' } = req.body;

    const newMessage = new WebMessage({
      facultyId: req.user.id,
      student: studentId,
      message,
      type,
      isRead: false
    });

    await newMessage.save();
    await newMessage.populate('student', 'name rollNo');

    res.json({
      success: true,
      message: 'Message sent successfully',
      data: newMessage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending message',
      error: error.message
    });
  }
};

// Goals
const getWebGoals = async (req, res) => {
  try {
    const goals = await WebGoal.find({ facultyId: req.user.id })
      .populate('student', 'name rollNo')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: goals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching goals',
      error: error.message
    });
  }
};

const createWebGoal = async (req, res) => {
  try {
    const { studentId, title, description, dueDate, priority = 'medium' } = req.body;

    const goal = new WebGoal({
      facultyId: req.user.id,
      student: studentId,
      title,
      description,
      dueDate,
      priority,
      status: 'pending'
    });

    await goal.save();
    await goal.populate('student', 'name rollNo');

    res.json({
      success: true,
      message: 'Goal created successfully',
      data: goal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating goal',
      error: error.message
    });
  }
};

const updateWebGoal = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const goal = await WebGoal.findOneAndUpdate(
      { _id: id, facultyId: req.user.id },
      updates,
      { new: true, runValidators: true }
    ).populate('student', 'name rollNo');

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found'
      });
    }

    res.json({
      success: true,
      message: 'Goal updated successfully',
      data: goal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating goal',
      error: error.message
    });
  }
};

const deleteWebGoal = async (req, res) => {
  try {
    const { id } = req.params;

    const goal = await WebGoal.findOneAndDelete({
      _id: id,
      facultyId: req.user.id
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found'
      });
    }

    res.json({
      success: true,
      message: 'Goal deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting goal',
      error: error.message
    });
  }
};

// Schedule
const getWebSchedule = async (req, res) => {
  try {
    const schedule = await WebSchedule.findOne({ facultyId: req.user.id });

    res.json({
      success: true,
      data: schedule || { facultyId: req.user.id, schedule: [] }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching schedule',
      error: error.message
    });
  }
};

const updateWebSchedule = async (req, res) => {
  try {
    const { schedule } = req.body;

    const updatedSchedule = await WebSchedule.findOneAndUpdate(
      { facultyId: req.user.id },
      { schedule },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Schedule updated successfully',
      data: updatedSchedule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating schedule',
      error: error.message
    });
  }
};

module.exports = {
  getWebDashboard,
  getWebNotifications,
  getWebResources,
  getWebProfile,
  updateWebProfile,
  getWebAttendance,
  getWebStudents,
  getWebMessages,
  sendWebMessage,
  getWebGoals,
  createWebGoal,
  updateWebGoal,
  deleteWebGoal,
  getWebSchedule,
  updateWebSchedule
};