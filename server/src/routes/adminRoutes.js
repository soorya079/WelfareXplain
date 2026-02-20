const express = require('express');
const auth = require('../middleware/auth');
const { allowRoles } = require('../middleware/roles');
const { listUsers, deleteUser, listJobs, deleteJob, analytics } = require('../controllers/adminController');

const router = express.Router();

router.use(auth, allowRoles('admin'));

router.get('/users', listUsers);
router.delete('/users/:id', deleteUser);
router.get('/jobs', listJobs);
router.delete('/jobs/:id', deleteJob);
router.get('/analytics', analytics);

module.exports = router;

