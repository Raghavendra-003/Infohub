const express = require('express');
const axios = require('axios');
const router = express.Router();

// GET /api/weather?city=Hyderabad
router.get('/', async (req, res) => {
  try {
    const city = (req.query.city || 'Hyderabad').trim();
    const key = process.env.OPENWEATHER_API_KEY || '';
    if (key) {
      // Use OpenWeatherMap (current weather)
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`;
      const resp = await axios.get(url, { timeout: 8000 });
      const d = resp.data;
      const out = {
        city: d.name,
        temp: d.main.temp,
        description: d.weather[0].description,
        humidity: d.main.humidity,
        windSpeed: d.wind.speed
      };
      return res.json({ success: true, data: out });
    } else {
      // Fallback mock
      const mock = {
        city,
        temp: 29.5,
        description: 'clear sky',
        humidity: 55,
        windSpeed: 3.5
      };
      return res.json({ success: true, data: mock, note: 'mocked' });
    }
  } catch (err) {
    console.error('Weather error:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to fetch weather' });
  }
});

module.exports = router;
