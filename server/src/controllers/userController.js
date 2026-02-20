const User = require('../models/User');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, skills } = req.body;
    const data = {};
    if (name) data.name = name;
    if (skills) {
      if (Array.isArray(skills)) data.skills = skills;
      else if (typeof skills === 'string') data.skills = skills.split(',').map((s) => s.trim()).filter(Boolean);
    }
    const user = await User.findByIdAndUpdate(req.user._id, data, { new: true }).select('-password');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const resumePath = `/uploads/resumes/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(req.user._id, { resume: resumePath }, { new: true }).select('-password');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

