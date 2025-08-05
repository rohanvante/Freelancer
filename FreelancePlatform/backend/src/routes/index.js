// backend/src/routes/index.js
const express = require('express'); // <--- ONLY ONE OF THESE LINES
const aiRoutes = require('./aiRoutes'); // Import the new AI routes

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Freelance Platform API!' });
});

// Mount other route modules here
router.use('/ai', aiRoutes); // Mount AI routes under /api/ai

module.exports = router;
