const Student = require('../models/Student');

const getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select('-password -faceEmbeddings');
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().select('-password -faceEmbeddings');
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select('-password -faceEmbeddings');
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getStudentProfile,
  getAllStudents,
  updateStudent
};