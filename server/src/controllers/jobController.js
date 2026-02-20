const { validationResult } = require('express-validator');
const Job = require('../models/Job');
const Application = require('../models/Application');

exports.createJob = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { title, company, description, salary, skillsRequired } = req.body;
    const job = await Job.create({
      title,
      company,
      description,
      salary: salary || 0,
      skillsRequired: Array.isArray(skillsRequired)
        ? skillsRequired
        : (skillsRequired || '').split(',').map((s) => s.trim()).filter(Boolean),
      postedBy: req.user._id
    });
    res.status(201).json({ job });
  } catch (err) {
    next(err);
  }
};

exports.updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const { title, company, description, salary, skillsRequired } = req.body;
    if (title !== undefined) job.title = title;
    if (company !== undefined) job.company = company;
    if (description !== undefined) job.description = description;
    if (salary !== undefined) job.salary = salary;
    if (skillsRequired !== undefined) {
      job.skillsRequired = Array.isArray(skillsRequired)
        ? skillsRequired
        : (skillsRequired || '').split(',').map((s) => s.trim()).filter(Boolean);
    }
    await job.save();
    res.json({ job });
  } catch (err) {
    next(err);
  }
};

exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await Application.deleteMany({ jobId: job._id });
    await job.deleteOne();
    res.json({ message: 'Job deleted' });
  } catch (err) {
    next(err);
  }
};

exports.getJobs = async (req, res, next) => {
  try {
    const { q, skills, minSalary, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (q) {
      filter.$text = { $search: q };
    }
    if (skills) {
      const arr = Array.isArray(skills) ? skills : String(skills).split(',').map((s) => s.trim()).filter(Boolean);
      filter.skillsRequired = { $in: arr };
    }
    if (minSalary) {
      filter.salary = { $gte: Number(minSalary) || 0 };
    }
    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('postedBy', 'name email role'),
      Job.countDocuments(filter)
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    next(err);
  }
};

exports.getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name email role');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ job });
  } catch (err) {
    next(err);
  }
};

exports.getApplicants = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const applicants = await Application.find({ jobId: job._id })
      .populate('userId', 'name email skills resume')
      .sort({ appliedAt: -1 });
    res.json({ applicants });
  } catch (err) {
    next(err);
  }
};

