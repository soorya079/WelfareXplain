const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { allowRoles } = require('../middleware/roles');
const { createJob, updateJob, deleteJob, getJobs, getJobById, getApplicants } = require('../controllers/jobController');

const router = express.Router();

router.get('/', getJobs);
router.get('/:id', getJobById);

router.post(
  '/',
  auth,
  allowRoles('recruiter', 'admin'),
  [body('title').isString().notEmpty(), body('company').isString().notEmpty(), body('description').isString().isLength({ min: 10 })],
  createJob
);

router.put('/:id', auth, allowRoles('recruiter', 'admin'), updateJob);
router.delete('/:id', auth, allowRoles('recruiter', 'admin'), deleteJob);
router.get('/:id/applicants', auth, allowRoles('recruiter', 'admin'), getApplicants);

module.exports = router;

