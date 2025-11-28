import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import Freelancer from "../models/Freelancer.js";

export const uploadResume = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No resume file uploaded" });

    // send to AI microservice
    const formData = new FormData();
    formData.append("resume", fs.createReadStream(file.path));

    const response = await axios.post("http://localhost:5001/analyze-resume/", formData, {
      headers: formData.getHeaders(),
    });

    const { skills } = response.data;

    // update single collection
    const freelancer = await Freelancer.findOneAndUpdate(
      { email: req.body.email },
      {
        name: req.body.name,
        email: req.body.email,
        resumePath: file.path,
        extractedSkills: skills,
      },
      { upsert: true, new: true }
    );

    res.json({ message: "Resume processed", freelancer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error processing resume" });
  }
};
