// backend/src/routes/index.js
const express = require('express');
const aiRoutes = require('./aiRoutes');
const authRoutes = require('./authRoutes');
const freelancerRoutes = require('./freelancerRoutes');
const adminRoutes = require('./adminRoutes'); // <= add this

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Freelance Platform API!' });
});

router.use('/ai', aiRoutes);
router.use('/auth', authRoutes);
router.use('/freelancer', freelancerRoutes);
router.use('/admin', adminRoutes); // mount admin endpoints under /api/admin

module.exports = router;
