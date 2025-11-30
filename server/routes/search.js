const express = require('express');
const router = express.Router();
const searchService = require('../services/searchService');

router.post('/', async (req, res) => {
  try {
    const { serviceDescription, location, customerCriteria } = req.body;

    if (!serviceDescription || !location || !customerCriteria) {
      return res.status(400).json({ 
        error: 'Missing required fields: serviceDescription, location, customerCriteria' 
      });
    }

    console.log('Search request received:', { serviceDescription, location, customerCriteria });

    const results = await searchService.findCustomers({
      serviceDescription,
      location,
      customerCriteria
    });

    res.json({ success: true, results });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ 
      error: 'Failed to search for customers', 
      message: error.message 
    });
  }
});

module.exports = router;

