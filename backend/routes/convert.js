const express = require('express');
const axios = require('axios');
const router = express.Router();

// GET /api/convert?amount=100&to=USD
router.get('/', async (req, res) => {
  try {
    const amount = parseFloat(req.query.amount || '1') || 1;
    const to = (req.query.to || 'USD').toUpperCase();
    const from = 'INR';

    // Optional: use exchangerate.host (free)
    const useReal = process.env.USE_REAL_EXCHANGE_API !== 'false';
    if (useReal) {
      const url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`;
      const resp = await axios.get(url, { timeout: 8000 });
      if (resp.data && resp.data.result !== undefined) {
        return res.json({ success: true, data: { from, to, original: amount, converted: resp.data.result } });
      }
    }

    // Fallback: simple mocked fixed rates
    const rates = { USD: 0.012, EUR: 0.011 }; // example approximate rates
    const rate = rates[to] || (to === 'USD' ? 0.012 : 0.011);
    const converted = +(amount * rate).toFixed(4);
    return res.json({ success: true, data: { from, to, original: amount, converted, note: 'mocked' } });

  } catch (err) {
    console.error('Convert error:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to convert currency' });
  }
});

module.exports = router;
