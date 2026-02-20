const axios = require('axios');
require('dotenv').config();

const DATA_GOV_BASE_URL = 'https://api.data.gov.in/resource';

/**
 * Service to interact with Open Government Data (OGD) Platform India APIs.
 * Note: Requires a valid API Key from https://data.gov.in/
 */
class OpenDataService {
  constructor() {
    this.apiKey = process.env.DATA_GOV_IN_API_KEY;
    // Example Resource ID for MGNREGA (This changes periodically, ideally should be configurable)
    // Using a placeholder ID for demonstration. Users must update this from data.gov.in
    this.mgnregaResourceId = process.env.MGNREGA_RESOURCE_ID || '3b01bcb8-0b14-44f6-b031-528d9023ec79'; 
  }

  /**
   * Fetches MGNREGA work demand statistics.
   * @param {number} limit - Number of records to fetch
   * @param {number} offset - Offset for pagination
   * @returns {Promise<Object>} - API Response
   */
  async getMgnregaStats(limit = 10, offset = 0) {
    if (!this.apiKey) {
      console.warn('DATA_GOV_IN_API_KEY is missing. Returning mock data.');
      return this.getMockMgnregaData();
    }

    try {
      const response = await axios.get(`${DATA_GOV_BASE_URL}/${this.mgnregaResourceId}`, {
        params: {
          'api-key': this.apiKey,
          'format': 'json',
          'limit': limit,
          'offset': offset
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching OGD data:', error.message);
      // Fallback to mock data if API fails or key is invalid
      return this.getMockMgnregaData();
    }
  }

  getMockMgnregaData() {
    return {
      title: "Work Demand and Allocation under MGNREGA (Mock)",
      source: "data.gov.in",
      disclaimer: "This is mock data. Configure DATA_GOV_IN_API_KEY for real data.",
      records: [
        { state: "Tamil Nadu", district: "Chennai", households_demanded_work: 1500, households_allotted_work: 1450 },
        { state: "Andhra Pradesh", district: "Chittoor", households_demanded_work: 2200, households_allotted_work: 2100 },
        { state: "Uttar Pradesh", district: "Lucknow", households_demanded_work: 3000, households_allotted_work: 2800 }
      ]
    };
  }
}

module.exports = new OpenDataService();
