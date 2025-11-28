// backend/src/routes/aiRoutes.js
const express = require('express');
const aiController = require('../controllers/aiController');

const router = express.Router();

// Route for AI chat
router.post('/chat', aiController.chat);

module.exports = router;
