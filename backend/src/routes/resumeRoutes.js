// backend/src/routes/resumeRoutes.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Multer setup: upload to uploads/resumes
const uploadDir = path.resolve(process.cwd(), 'uploads', 'resumes');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/\s+/g, '_').replace(/[^\w.-]/g, '');
    cb(null, `${Date.now()}-${safe}`);
  },
});
const upload = multer({ storage });

// Controller (CommonJS)
const resumeController = require('../controllers/resumeController');

// POST /api/resume/upload  (field name: 'resume')
router.post('/upload', upload.single('resume'), resumeController.uploadResume);

// optional: other resume endpoints
router.get('/status/:email', resumeController.getResumeStatus?.bind(resumeController) || ((req, res) => res.status(404).json({ error: 'Not implemented' })));

module.exports = router;
