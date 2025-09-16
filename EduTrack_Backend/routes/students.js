const express = require('express');
const { getStudentProfile, getAllStudents, updateStudent } = require('../controllers/studentController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, authorize('student'), getStudentProfile);
router.get('/', auth, authorize('faculty'), getAllStudents);
router.put('/:id', auth, authorize('faculty'), updateStudent);

module.exports = router;