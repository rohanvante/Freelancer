// backend/src/routes/notificationRoutes.js (CommonJS)
const express = require('express');
const Notification = require('../models/Notification');

const router = express.Router();

/**
 * POST /api/notifications
 * Body: { jobId, freelancer: { id?, name, email, resumeUrl? }, type? }
 */
router.post('/', async (req, res) => {
  try {
    const io = req.app.get('io');
    const { jobId, freelancer, type } = req.body;

    if (!jobId || !freelancer || !freelancer.name || !freelancer.email) {
      return res.status(400).json({ error: 'Missing required fields: jobId and freelancer{name,email}' });
    }

    const notif = await Notification.create({
      jobId,
      type: type || 'freelancer_accept',
      freelancer: {
        id: freelancer.id || null,
        name: freelancer.name,
        email: freelancer.email,
        resumeUrl: freelancer.resumeUrl || ''
      }
    });

    const payload = {
      id: notif._id,
      jobId: notif.jobId,
      type: notif.type,
      freelancer: notif.freelancer,
      createdAt: notif.createdAt
    };

    if (io) {
      io.to('admins').emit('new_notification', payload);
    }

    return res.status(201).json({ message: 'Notification created', notification: notif });
  } catch (err) {
    console.error('Notification POST error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/notifications?limit=50
 */
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit || '50', 10), 200);
    const notifs = await Notification.find().sort({ createdAt: -1 }).limit(limit);
    return res.json(notifs);
  } catch (err) {
    console.error('Notification GET error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
