const Attendance = require('../models/Attendance');

const getAttendanceByStudent = async (req, res) => {
  try {
    const { studentId, startDate, endDate } = req.query;
    
    let query = { studentId };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const attendance = await Attendance.find(query)
      .populate('facultyId', 'name employeeId')
      .sort({ date: -1 });
    
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAttendanceByClass = async (req, res) => {
  try {
    const { className, division, date } = req.query;
    
    const attendance = await Attendance.find({
      class: className,
      division: division,
      date: new Date(date)
    }).populate('studentId', 'name rollNo');
    
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getAttendanceByStudent,
  getAttendanceByClass
};