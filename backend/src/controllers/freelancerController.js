// src/controllers/freelancerController.js
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

const Freelancer = require('../models/Freelancer');
const Job = require('../models/Job');

/**
 * GET /api/freelancer/recommended
 * Return all jobs (most recent first).
 */
async function getRecommendedJobs(req, res) {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 }).lean();
    return res.json(jobs);
  } catch (err) {
    console.error('[getRecommendedJobs] error:', err);
    return res.status(500).json({ error: 'Failed to fetch jobs' });
  }
}

/**
 * POST /api/freelancer/accept
 * Body: { email, jobId }
 * Marks the job as accepted in the freelancer profile.
 */
async function acceptJob(req, res) {
  try {
    console.log('[acceptJob] body:', req.body);
    const { email, jobId } = req.body;
    if (!email || !jobId) {
      return res.status(400).json({ error: 'email and jobId are required' });
    }

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ error: 'Invalid jobId format' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      console.warn('[acceptJob] job not found:', jobId);
      return res.status(404).json({ error: 'Job not found' });
    }

    let freelancer = await Freelancer.findOne({ email });
    if (!freelancer) {
      freelancer = new Freelancer({ email });
    }

    // ensure acceptedJobs is an array
    freelancer.acceptedJobs = freelancer.acceptedJobs || [];

    const alreadyAccepted = freelancer.acceptedJobs.some(j => String(j.jobId) === String(jobId));
    if (alreadyAccepted) {
      return res.status(400).json({ error: 'Job already accepted' });
    }

    freelancer.acceptedJobs.push({
      jobId,
      title: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary,
      deadline: job.deadline,
      status: 'In Progress',
      acceptedAt: new Date(),
    });

    await freelancer.save();

    // sanitized response
    const sanitized = {
      email: freelancer.email,
      acceptedJobs: freelancer.acceptedJobs,
    };

    // You can trigger admin notification here (email, socket, or DB flag).
    // e.g. create a Notification document or emit over websockets (not implemented here).

    return res.json({ message: '✅ Job accepted successfully', freelancer: sanitized });
  } catch (err) {
    console.error('[acceptJob] error:', err && err.stack ? err.stack : err);
    return res.status(500).json({ error: 'Failed to accept job', details: err.message });
  }
}

/**
 * GET /api/freelancer/accepted/:email
 * Returns a freelancer's accepted jobs.
 */
async function getAcceptedJobs(req, res) {
  try {
    const email = req.params.email;
    if (!email) return res.status(400).json({ error: 'Email param is required' });

    const freelancer = await Freelancer.findOne({ email }).lean();
    if (!freelancer) return res.status(404).json({ error: 'Freelancer not found' });

    return res.json({ acceptedJobs: freelancer.acceptedJobs || [] });
  } catch (err) {
    console.error('[getAcceptedJobs] error:', err);
    return res.status(500).json({ error: 'Failed to fetch accepted jobs' });
  }
}

/**
 * POST /api/freelancer/submit
 * Expects multipart form-data with a single file field handled by multer (req.file)
 * Body fields: email, jobId
 */
async function submitProject(req, res) {
  try {
    const { email, jobId } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: 'No project file uploaded (expecting req.file)' });
    if (!email || !jobId) return res.status(400).json({ error: 'email and jobId are required' });

    const freelancer = await Freelancer.findOne({ email });
    if (!freelancer) return res.status(404).json({ error: 'Freelancer not found' });

    freelancer.acceptedJobs = freelancer.acceptedJobs || [];
    const job = freelancer.acceptedJobs.find(j => String(j.jobId) === String(jobId));
    if (!job) return res.status(404).json({ error: 'Accepted job not found in freelancer record' });

    job.status = 'Submitted';
    job.submissionFile = file.filename;
    job.submissionDate = new Date();

    await freelancer.save();

    const sanitized = {
      email: freelancer.email,
      acceptedJobs: freelancer.acceptedJobs,
    };

    // Optionally: notify admin here (create notification doc or similar)

    return res.json({ message: '✅ Project submitted successfully', freelancer: sanitized });
  } catch (err) {
    console.error('[submitProject] error:', err);
    return res.status(500).json({ error: 'Failed to submit project', details: err.message });
  }
}

module.exports = {
  getRecommendedJobs,
  acceptJob,
  getAcceptedJobs,
  submitProject,
};
