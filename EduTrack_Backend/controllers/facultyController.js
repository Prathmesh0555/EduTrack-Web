const Faculty = require('../models/Faculty');

const getFacultyProfile = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.user.id).select('-password -faceEmbeddings');
    res.json({ success: true, data: faculty });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAllFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find().select('-password -faceEmbeddings');
    res.json({ success: true, data: faculty });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getFacultyProfile,
  getAllFaculty
};