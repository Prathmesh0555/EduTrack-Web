const express = require('express');
const {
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
} = require('../controllers/webController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// All web routes require authentication
router.use(auth);

// Dashboard routes
router.get('/dashboard', getWebDashboard);

// Profile routes
router.get('/profile', getWebProfile);
router.put('/profile', updateWebProfile);

// Notifications routes
router.get('/notifications', getWebNotifications);

// Resources routes
router.get('/resources', getWebResources);

// Attendance routes
router.get('/attendance', getWebAttendance);

// Students management routes
router.get('/students', getWebStudents);

// Messages routes
router.get('/messages', getWebMessages);
router.post('/messages', sendWebMessage);

// Goals routes
router.get('/goals', getWebGoals);
router.post('/goals', createWebGoal);
router.put('/goals/:id', updateWebGoal);
router.delete('/goals/:id', deleteWebGoal);

// Schedule routes
router.get('/schedule', getWebSchedule);
router.put('/schedule', updateWebSchedule);

module.exports = router;