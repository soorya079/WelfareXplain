
const express = require('express');
const router = express.Router();
const { checkEligibility } = require('../services/eligibilityEngine');
const schemes = require('../data/schemes.json');

router.post('/check', (req, res) => {
  const userProfile = req.body;
  if (!userProfile) {
    return res.status(400).json({ error: "User profile is required" });
  }
  
  const results = checkEligibility(userProfile, schemes);
  res.json(results);
});

module.exports = router;
