// src/routes/freelancerRoutes.js
const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const router = express.Router();
const freelancerController = require('../controllers/freelancerController');

// uploads directory
const uploadDir = path.resolve(process.cwd(), 'uploads', 'projects');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Multer storage + file validation
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safe = file.originalname
      .replace(/\s+/g, '_')
      .replace(/[^\w.-]/g, '');
    cb(null, `${Date.now()}-${safe}`);
  },
});

// Accept only common safe file types (pdf, docx, zip, mp4, mov, png, jpg)
const fileFilter = (req, file, cb) => {
  const allowed = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/zip',
    'video/mp4',
    'video/quicktime',
    'image/png',
    'image/jpeg',
    'image/jpg',
  ];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Unsupported file type. Allowed: pdf, docx, zip, mp4, mov, png, jpg'), false);
};

const upload = multer({
  storage,
  limits: { fileSize: 30 * 1024 * 1024 }, // 30 MB
  fileFilter,
});

// --- Routes ---
// GET /api/freelancer/jobs
router.get('/jobs', freelancerController.getRecommendedJobs);

// POST /api/freelancer/accept
// body: { email, jobId }
router.post('/accept', express.json(), freelancerController.acceptJob);

// GET /api/freelancer/accepted/:email
router.get('/accepted/:email', freelancerController.getAcceptedJobs);

// POST /api/freelancer/submit
// multipart/form-data field name expected: "projectFile"
router.post('/submit', upload.single('projectFile'), freelancerController.submitProject);

module.exports = router;
