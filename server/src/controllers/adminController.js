const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

exports.listUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ items: users });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await Application.deleteMany({ userId: user._id });
    await Job.deleteMany({ postedBy: user._id });
    await user.deleteOne();
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};

exports.listJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find().populate('postedBy', 'name email').sort({ createdAt: -1 });
    res.json({ items: jobs });
  } catch (err) {
    next(err);
  }
};

exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    await Application.deleteMany({ jobId: job._id });
    await job.deleteOne();
    res.json({ message: 'Job deleted' });
  } catch (err) {
    next(err);
  }
};

exports.analytics = async (req, res, next) => {
  try {
    const [userCount, recruiterCount, adminCount, jobCount, appCount] = await Promise.all([
      User.countDocuments({}),
      User.countDocuments({ role: 'recruiter' }),
      User.countDocuments({ role: 'admin' }),
      Job.countDocuments({}),
      Application.countDocuments({})
    ]);
    const topSkills = await Job.aggregate([
      { $unwind: '$skillsRequired' },
      { $group: { _id: '$skillsRequired', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    res.json({
      users: { total: userCount, recruiters: recruiterCount, admins: adminCount },
      jobs: jobCount,
      applications: appCount,
      topSkills
    });
  } catch (err) {
    next(err);
  }
};

