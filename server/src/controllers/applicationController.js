const { validationResult } = require('express-validator');
const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyToJob = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { jobId } = req.body;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    const app = await Application.create({ userId: req.user._id, jobId: job._id });
    res.status(201).json({ application: app });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Already applied' });
    }
    next(err);
  }
};

exports.getMyApplications = async (req, res, next) => {
  try {
    const apps = await Application.find({ userId: req.user._id })
      .populate('jobId', 'title company salary')
      .sort({ appliedAt: -1 });
    res.json({ items: apps });
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('jobId');
    if (!application) return res.status(404).json({ message: 'Application not found' });
    const isOwner = application.jobId && application.jobId.postedBy.toString() === req.user._id.toString();
    if (req.user.role !== 'admin' && !isOwner) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (!['applied', 'shortlisted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    application.status = status;
    await application.save();
    res.json({ application });
  } catch (err) {
    next(err);
  }
};

