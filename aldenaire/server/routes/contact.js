const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }
  // For now, just log the submission. You can save to DB or file here.
  console.log('Contact form submission:', { name, email, message });
  res.json({ success: true, message: 'Thank you for contacting us!' });
});

module.exports = router; 