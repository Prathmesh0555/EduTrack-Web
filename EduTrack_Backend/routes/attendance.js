const express = require('express');
const { getAttendanceByStudent, getAttendanceByClass } = require('../controllers/attendanceController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/student', auth, getAttendanceByStudent);
router.get('/class', auth, authorize('faculty'), getAttendanceByClass);

module.exports = router;