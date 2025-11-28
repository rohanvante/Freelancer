import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const JobRecommendations = () => {
  const location = useLocation();
  const { skills } = location.state || { skills: [] };
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const formData = new URLSearchParams();
        formData.append("skills", skills.join(","));

        const res = await fetch("http://127.0.0.1:5001/recommend-jobs/", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        setRecommendations(data.recommendations || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    if (skills && skills.length > 0) fetchJobs();
  }, [skills]);

  return (
    <div style={{ marginTop: "3rem", textAlign: "center" }}>
      <h2>Recommended Jobs</h2>
      {loading ? (
        <p>Loading recommendations...</p>
      ) : recommendations.length > 0 ? (
        <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
          {recommendations.map((job, index) => (
            <div
              key={job.job_id || index}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                backgroundColor: "#fafafa",
                textAlign: "left",
              }}
            >
              <h3>{job.title}</h3>
              <p>
                <strong>Required Skills:</strong>{" "}
                {job.required_skills.join(", ")}
              </p>
              <p>
                <strong>Match Score:</strong>{" "}
                {(job.match_score * 100).toFixed(1)}%
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p>No recommendations found.</p>
      )}
    </div>
  );
};

export default JobRecommendations;
