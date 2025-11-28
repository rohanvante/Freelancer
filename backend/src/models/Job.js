// src/models/Job.js
const mongoose = require('mongoose');
const db = require('../config/db');

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: String,
  location: String,
  salary: String,
  description: String,
  required_skills: [String],
  deadline: Date,
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const secondary = db.getSecondary && db.getSecondary();
let JobModel;
if (secondary) {
  JobModel = secondary.models.Job || secondary.model('Job', JobSchema);
} else {
  JobModel = mongoose.models.Job || mongoose.model('Job', JobSchema);
}

module.exports = JobModel;
