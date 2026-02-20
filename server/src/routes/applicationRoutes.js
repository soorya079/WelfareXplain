const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { allowRoles } = require('../middleware/roles');
const { applyToJob, getMyApplications, updateStatus } = require('../controllers/applicationController');

const router = express.Router();

router.post('/', auth, [body('jobId').isMongoId()], applyToJob);
router.get('/my', auth, allowRoles('user', 'admin'), getMyApplications);
router.patch('/:id/status', auth, allowRoles('recruiter', 'admin'), updateStatus);

module.exports = router;

