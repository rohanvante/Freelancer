// src/controllers/adminController.js
const Job = require('../models/Job');

function mapJobForClient(jobDoc) {
  if (!jobDoc) return jobDoc;
  // Convert Mongoose doc or plain object to a plain object
  const j = jobDoc.toObject ? jobDoc.toObject() : { ...jobDoc };
  // Map snake_case -> camelCase
  j.requiredSkills = j.required_skills || [];
  // Optionally delete the server-side field to avoid duplication:
  // delete j.required_skills;
  return j;
}

async function addJob(req, res) {
  try {
    const {
      title,
      description,
      requiredSkills,
      salary,
      company,
      location,
      postedBy,
      deadline,
    } = req.body;

    if (!title || !requiredSkills) {
      return res.status(400).json({ error: 'Title and requiredSkills are required.' });
    }

    const skillsArray = Array.isArray(requiredSkills)
      ? requiredSkills
      : String(requiredSkills).split(',').map(s => s.trim()).filter(Boolean);

    const jobData = {
      title,
      description,
      required_skills: skillsArray,
      salary,
      company,
      location,
      postedBy,
    };

    if (deadline) {
      const d = new Date(deadline);
      if (!isNaN(d)) jobData.deadline = d;
    }

    const newJob = new Job(jobData);
    await newJob.save();

    return res.status(201).json({ message: '✅ Job added successfully', job: mapJobForClient(newJob) });
  } catch (err) {
    console.error('[addJob] error:', err);
    return res.status(500).json({ error: '❌ Failed to add job', details: err.message });
  }
}

async function getAllJobs(req, res) {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    const mapped = jobs.map(mapJobForClient);
    return res.json(mapped);
  } catch (err) {
    console.error('[getAllJobs] error:', err);
    return res.status(500).json({ error: '❌ Failed to fetch jobs' });
  }
}

async function deleteJob(req, res) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: 'Job id is required' });

    const job = await Job.findByIdAndDelete(id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    return res.json({ message: '🗑️ Job deleted successfully' });
  } catch (err) {
    console.error('[deleteJob] error:', err);
    return res.status(500).json({ error: '❌ Failed to delete job' });
  }
}

async function updateJob(req, res) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: 'Job id is required' });

    if (req.body.requiredSkills && typeof req.body.requiredSkills === 'string') {
      req.body.requiredSkills = String(req.body.requiredSkills)
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    }

    const update = { ...req.body };
    if (update.requiredSkills) update.required_skills = update.requiredSkills;
    delete update.requiredSkills;

    if (update.deadline) {
      const d = new Date(update.deadline);
      if (!isNaN(d)) update.deadline = d;
      else delete update.deadline;
    }

    const updatedJob = await Job.findByIdAndUpdate(id, update, { new: true });
    if (!updatedJob) return res.status(404).json({ error: 'Job not found' });

    return res.json({ message: '✏️ Job updated successfully', job: mapJobForClient(updatedJob) });
  } catch (err) {
    console.error('[updateJob] error:', err);
    return res.status(500).json({ error: '❌ Failed to update job' });
  }
}

module.exports = {
  addJob,
  getAllJobs,
  deleteJob,
  updateJob,
};
