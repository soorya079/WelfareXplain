const express = require('express');
const auth = require('../middleware/auth');
const { getProfile, updateProfile, uploadResume } = require('../controllers/userController');
const upload = require('../utils/upload');

const router = express.Router();

router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.post('/resume', auth, upload.single('resume'), uploadResume);

module.exports = router;

