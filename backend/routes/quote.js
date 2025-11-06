const express = require('express');
const axios = require('axios');
const router = express.Router();

const localQuotes = [
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Don't watch the clock; do what it does. Keep going."
];

router.get('/', async (req, res) => {
  try {
    // Try external API (quotable) optionally
    try {
      const resp = await axios.get('https://api.quotable.io/random', { timeout: 6000 });
      if (resp.data && resp.data.content) {
        return res.json({ success: true, data: { quote: `${resp.data.content} — ${resp.data.author}` } });
      }
    } catch (_) {
      // ignore and fallback
    }
    // fallback local quote
    const q = localQuotes[Math.floor(Math.random() * localQuotes.length)];
    return res.json({ success: true, data: { quote: q, note: 'fallback' } });
  } catch (err) {
    console.error('Quote error:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to fetch quote' });
  }
});

module.exports = router;
