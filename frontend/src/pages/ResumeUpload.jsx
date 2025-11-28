import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ResumeUpload = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("http://127.0.0.1:5001/analyze-resume/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Extracted skills:", data.skills);
      setSkills(data.skills);

      if (data.skills && data.skills.length > 0) {
        navigate("/recommendations", { state: { skills: data.skills } });
      }
    } catch (err) {
      console.error("Error uploading resume:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Upload Resume</h2>
      <input type="file" accept=".pdf,.docx" onChange={handleUpload} />
      {loading && <p>Extracting skills...</p>}

      {skills.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          <h3>Extracted Skills:</h3>
          <ul>
            {skills.map((skill, idx) => (
              <li key={idx}>{skill}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
