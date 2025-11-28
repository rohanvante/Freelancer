// src/models/Freelancer.js
const mongoose = require('mongoose');
const db = require('../config/db');

const AcceptedJobSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  title: String,
  company: String,
  location: String,
  salary: String,
  deadline: Date,
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Submitted", "Completed"],
    default: "In Progress",
  },
  submissionFile: String,
  submissionDate: Date,
});

const FreelancerSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    phone: String,
    portfolioUrl: String,
    coverLetterText: String, // optional plain text cover letter
    skills: [String],
    resumeFile: String,       // filename/path
    coverLetterFile: String,  // filename/path (uploaded file)
    interviewVideoFile: String, // filename/path
    acceptedJobs: [AcceptedJobSchema],
    extractedSkills: [String],
    recommendedJobs: [
      {
        title: String,
        matchScore: Number,
        requiredSkills: [String],
      },
    ],
  },
  { timestamps: true }
);



// Register on secondary connection if available; otherwise default connection
const secondary = db.getSecondary && db.getSecondary();
let Freelancer;
if (secondary) {
  Freelancer = secondary.models.Freelancer || secondary.model('Freelancer', FreelancerSchema);
} else {
  Freelancer = mongoose.models.Freelancer || mongoose.model('Freelancer', FreelancerSchema);
}

module.exports = Freelancer;
