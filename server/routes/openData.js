const express = require('express');
const router = express.Router();
const openDataService = require('../services/openDataService');

// GET /api/opendata/mgnrega
router.get('/mgnrega', async (req, res) => {
  try {
    const { limit, offset } = req.query;
    const data = await openDataService.getMgnregaStats(limit, offset);
    
    // Attach the mandatory disclosure
    const response = {
      meta: {
        source: "Open Government Data (OGD) Platform India",
        attribution: "Ministry of Rural Development, Govt of India",
        disclosure: "There is no single official API that provides a complete list of all government welfare schemes in India. Scheme data is distributed across multiple datasets published by different ministries and state governments.",
        usage_policy: "For reference and analytics only. Not for final eligibility confirmation."
      },
      data: data
    };
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch Open Data stats" });
  }
});

module.exports = router;
