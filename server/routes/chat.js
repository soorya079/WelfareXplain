
const express = require('express');
const router = express.Router();
const { processQuery } = require('../services/chatbotService');

router.post('/', (req, res) => {
  const { message, lang } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }
  
  const response = processQuery(message, lang);
  res.json({ response });
});

module.exports = router;
