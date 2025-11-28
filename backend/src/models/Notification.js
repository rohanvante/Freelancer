// backend/src/models/Notification.js (CommonJS)
const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  type: { type: String, default: 'freelancer_accept' },
  freelancer: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    name: { type: String, required: true },
    email: { type: String, required: true },
    resumeUrl: { type: String, default: '' }
  },
  status: { type: String, enum: ['pending', 'accepted', 'read'], default: 'pending' },
  meta: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);
