const express = require('express');
const router = express.Router();
const { 
  registerStudent, 
  registerFaculty, 
  login, 
  verifyToken,
  recognizeFace,
  getStudentInfo
} = require('../controllers/authController');
const auth = require('../middleware/auth');

// Public routes
router.post('/register/student', registerStudent);
router.post('/register/faculty', registerFaculty);
router.post('/login', login);

// Face recognition routes
router.post('/recognize-face', recognizeFace);
router.get('/student/:studentId', getStudentInfo);

// Protected routes
router.get('/verify', auth, verifyToken);

module.exports = router;
