const express = require('express');
const { getFacultyProfile, getAllFaculty } = require('../controllers/facultyController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, authorize('faculty'), getFacultyProfile);
router.get('/', auth, authorize('faculty'), getAllFaculty);

module.exports = router;