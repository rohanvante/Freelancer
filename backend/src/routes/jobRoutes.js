// backend/src/routes/jobRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController'); // provides addJob, getAllJobs, deleteJob, updateJob

// Create job (admin)
router.post('/', adminController.addJob);

// Get jobs
router.get('/', adminController.getAllJobs);

// Update job
router.put('/:id', adminController.updateJob);

// Delete
router.delete('/:id', adminController.deleteJob);

module.exports = router;
