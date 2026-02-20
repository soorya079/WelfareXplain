
const express = require('express');
const router = express.Router();
const { verifyLink } = require('../services/linkVerifier');

router.post('/', (req, res) => {
  const { url, lang } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }
  
  const result = verifyLink(url, lang);
  res.json(result);
});

module.exports = router;
