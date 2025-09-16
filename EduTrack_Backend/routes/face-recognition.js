const express = require('express');
const { 
  recognizeFace, 
  getAttendance, 
  checkFaceRecognitionHealth 
} = require('../controllers/faceRecognitionController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/recognize', auth, recognizeFace);
router.get('/attendance', auth, getAttendance);
router.get('/health', checkFaceRecognitionHealth);

module.exports = router;