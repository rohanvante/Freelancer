import axios from "axios";
import Freelancer from "../models/Freelancer.js";

export const recommendJobs = async (req, res) => {
  try {
    const { email, method } = req.body;

    // 1️⃣ Find freelancer and confirm skills exist
    const freelancer = await Freelancer.findOne({ email });
    if (!freelancer || !freelancer.extractedSkills) {
      return res.status(404).json({ error: "No resume found for this user" });
    }

    // 2️⃣ Prepare form data for FastAPI
    const formData = new URLSearchParams();
    formData.append("skills", freelancer.extractedSkills.join(",")); // Send skills as comma-separated string
    formData.append("method", method || "tfidf"); // Optional: choose 'embeddings' or 'tfidf'

    // 3️⃣ Call FastAPI service (running at port 5001)
    const aiRes = await axios.post("http://localhost:5001/recommend-jobs/", formData);
    const { recommendations } = aiRes.data;

    if (!recommendations || recommendations.length === 0) {
      return res.status(404).json({ error: "No suitable jobs found" });
    }

    // 4️⃣ Save recommendations to the freelancer document
    freelancer.recommendedJobs = recommendations.map((job) => ({
      title: job.title,
      company: job.company,
      salary: job.salary,
      description: job.description,
      location: job.location,
      requiredSkills: job.requiredSkills,
      matchScore: job.match_score,
      deadline: job.deadline,
    }));

    await freelancer.save();

    // 5️⃣ Return response to frontend
    res.json({
      message: "AI job recommendations generated successfully",
      recommendedJobs: freelancer.recommendedJobs,
    });
  } catch (err) {
    console.error("❌ Error recommending jobs:", err.message);
    res.status(500).json({ error: "Job recommendation failed" });
  }
};
