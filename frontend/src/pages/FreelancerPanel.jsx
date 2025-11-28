// frontend/src/pages/FreelancerPanel.jsx
import React, { useState, useEffect } from "react";

/**
 * FreelancerPanel — upgraded UI/UX (Tailwind classes) to match Dashboard style.
 * Keeps the same features: resume upload -> skill extraction, get recommendations,
 * accept jobs, submit project, view accepted jobs and profile.
 *
 * Note: This file assumes Tailwind CSS is configured in your project (same as Dashboard).
 */

const FreelancerPanel = () => {
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [acceptedJobs, setAcceptedJobs] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  // load email from localStorage (set by Login) if available
  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("userEmail") : null;
    if (stored) setEmail(stored);
  }, []);

  // fetch accepted jobs when email changes
  useEffect(() => {
    if (!email) return;
    fetchAcceptedJobs();
  }, [email]);

  // resume upload -> call extractor
  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return alert("Please upload a resume file (PDF or DOCX).");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("http://127.0.0.1:5001/analyze-resume/", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setSkills(data.skills || []);
      setRecommendedJobs([]); // clear prev recs
      alert(`✅ Skills extracted: ${data.skills?.join(", ") || "None"}`);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to extract skills.");
    } finally {
      setLoading(false);
    }
  };

  // call recommendations endpoint
  const handleGetRecommendations = async () => {
    if (skills.length === 0) return alert("Please upload resume first!");
    setLoading(true);
    try {
      const formData = new URLSearchParams();
      formData.append("skills", skills.join(","));
      formData.append("method", "tfidf");

      const res = await fetch("http://127.0.0.1:5001/recommend-jobs/", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setRecommendedJobs(data.recommendations || []);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to get AI job recommendations.");
    } finally {
      setLoading(false);
    }
  };

  // accept a job
  const handleAcceptJob = async (jobId) => {
    if (!email) return alert("Enter your email before accepting a job.");
    try {
      const res = await fetch("http://localhost:5000/api/freelancer/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, jobId }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("✅ Job accepted successfully!");
        setAcceptedJobs(data.freelancer?.acceptedJobs || []);
      } else {
        alert(data.error || "Failed to accept job.");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Network error while accepting job.");
    }
  };

  // submit project file for a job
  const handleSubmitProject = async (jobId) => {
    if (!selectedFile) return alert("Select a file before submission!");
    const formData = new FormData();
    formData.append("email", email);
    formData.append("jobId", jobId);
    formData.append("projectFile", selectedFile);

    try {
      const res = await fetch("http://localhost:5000/api/freelancer/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        alert("✅ Project submitted successfully!");
        setAcceptedJobs(data.freelancer?.acceptedJobs || acceptedJobs);
      } else {
        alert("❌ " + (data.error || "Submission failed"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error while submitting project.");
    }
  };

  // fetch accepted jobs for this freelancer
  const fetchAcceptedJobs = async () => {
    if (!email) return;
    try {
      const res = await fetch(`http://localhost:5000/api/freelancer/accepted/${email}`);
      const data = await res.json();
      if (res.ok) setAcceptedJobs(data.acceptedJobs || []);
    } catch (err) {
      console.error(err);
    }
  };

  // UI helpers
  const EmptyState = ({ title, subtitle }) => (
    <div className="bg-[#071827] border border-[#0f2732] rounded-xl p-6 text-center text-gray-300">
      <div className="text-lg font-semibold mb-1">{title}</div>
      <div className="text-sm text-gray-400">{subtitle}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#071018] text-gray-100 font-sans">
      {/* Top nav */}
      <header className="bg-[#0b151b] border-b border-[#0f232e] px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">FH</div>
          <div className="text-lg font-bold">Freelance <span className="text-yellow-300">Hub</span></div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button onClick={() => setActiveTab("dashboard")} className={`px-3 py-2 rounded-md ${activeTab === "dashboard" ? "bg-[#06202a] text-white" : "text-gray-300 hover:text-white"}`}>Dashboard</button>
          <button onClick={() => setActiveTab("jobs")} className={`px-3 py-2 rounded-md ${activeTab === "jobs" ? "bg-[#06202a] text-white" : "text-gray-300 hover:text-white"}`}>Recommended Jobs</button>
          <button onClick={() => setActiveTab("accepted")} className={`px-3 py-2 rounded-md ${activeTab === "accepted" ? "bg-[#06202a] text-white" : "text-gray-300 hover:text-white"}`}>My Jobs</button>
          <button onClick={() => setActiveTab("profile")} className={`px-3 py-2 rounded-md ${activeTab === "profile" ? "bg-[#06202a] text-white" : "text-gray-300 hover:text-white"}`}>Profile</button>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block text-sm text-gray-400">Signed in as <span className="text-white font-medium ml-1">{email || "Guest"}</span></div>
          <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }} className="bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-full text-white font-medium">Logout</button>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-1 bg-[#071722] border border-[#0f2630] rounded-xl p-5">
          <div className="mb-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#0b1220] flex items-center justify-center text-indigo-400 text-lg font-semibold">FL</div>
            <div>
              <div className="text-white font-semibold">{email ? email.split("@")[0] : "Freelancer"}</div>
              <div className="text-xs text-gray-400">{email || "No email set"}</div>
            </div>
          </div>

          <nav className="space-y-2">
            <button onClick={() => setActiveTab("dashboard")} className={`w-full text-left px-4 py-2 rounded-md ${activeTab === "dashboard" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>📊 Dashboard</button>
            <button onClick={() => setActiveTab("jobs")} className={`w-full text-left px-4 py-2 rounded-md ${activeTab === "jobs" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>💼 Recommended Jobs</button>
            <button onClick={() => setActiveTab("accepted")} className={`w-full text-left px-4 py-2 rounded-md ${activeTab === "accepted" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>📋 My Jobs</button>
            <button onClick={() => setActiveTab("profile")} className={`w-full text-left px-4 py-2 rounded-md ${activeTab === "profile" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>👤 Profile</button>
          </nav>

          <div className="mt-6 pt-4 border-t border-[#09202a]">
            <div className="text-xs text-gray-400">Quick Actions</div>
            <div className="mt-3 flex flex-col gap-2">
              <label className="text-xs text-gray-400">Upload Resume</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="text-sm text-gray-300" />
              <button onClick={handleGetRecommendations} disabled={loading} className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md text-sm">{loading ? "Processing..." : "Get Recommendations"}</button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="lg:col-span-3 space-y-6">
          {/* Dashboard overview */}
          {activeTab === "dashboard" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
                
                <div className="bg-gradient-to-r from-[#021826] to-[#06202a] rounded-xl p-6 shadow-sm border border-[#0f2732]">
                  <div className="text-sm text-gray-400">Accepted Jobs</div>
                  <div className="text-3xl font-extrabold text-white mt-2">{acceptedJobs.length}</div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white">Upload Resume & Extract Skills</h3>
                  <p className="text-sm text-gray-400 mt-1">Upload your resume to extract core skills for better job matches.</p>
                  <div className="mt-4 flex items-center gap-3">
                    <input type="file" accept=".pdf,.docx" onChange={handleResumeUpload} className="rounded-md bg-[#05121a] border border-[#0f2732] text-gray-200 p-2" />
                    <button onClick={handleGetRecommendations} disabled={loading} className="ml-auto bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white">{loading ? "Processing..." : "Get AI Recs"}</button>
                  </div>

                  {skills.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm text-gray-300">Extracted Skills</h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {skills.map((s, i) => (
                          <span key={i} className="bg-[#0b1220] text-indigo-300 px-3 py-1 rounded-full text-sm">{s}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white">Quick Links</h3>
                  <p className="text-sm text-gray-400 mt-1">Useful actions for freelancers</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button onClick={() => setActiveTab("jobs")} className="px-4 py-2 rounded-md bg-[#04232b] text-sm text-gray-200 hover:bg-[#05343c]">View Recommendations</button>
                    <button onClick={() => setActiveTab("accepted")} className="px-4 py-2 rounded-md bg-[#04232b] text-sm text-gray-200 hover:bg-[#05343c]">Open My Jobs</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Recommended Jobs */}
          {activeTab === "jobs" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Recommended Jobs</h2>
                  <p className="text-sm text-gray-400 mt-1">Jobs matched to your extracted skills.</p>
                </div>
                <div>
                  <button onClick={() => { setRecommendedJobs([]); }} className="text-sm text-gray-400 hover:text-white">Clear</button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendedJobs.length === 0 ? (
                  <EmptyState title="No recommendations yet" subtitle="Upload resume and click 'Get AI Recs' to fetch job matches." />
                ) : (
                  recommendedJobs.map((job, idx) => (
                    <article key={idx} className="bg-[#03151a] border border-[#08222a] rounded-xl p-5 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                        <p className="text-sm text-gray-400 mt-2">{job.description || job.summary || ""}</p>
                        <div className="mt-3 text-xs text-gray-400">
                          <div><strong>Required:</strong> {(job.required_skills || job.skills || []).join?.(", ")}</div>
                          <div className="mt-1"><strong>Match:</strong> {(job.match_score ? (job.match_score * 100).toFixed(1) + "%" : "—")}</div>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <button onClick={() => handleAcceptJob(job.job_id || job._id)} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white">Accept</button>
                        <button onClick={() => navigator.clipboard?.writeText(JSON.stringify(job))} className="text-sm text-gray-300 hover:text-white">Copy</button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          )}

          {/* Accepted Jobs */}
          {activeTab === "accepted" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
              <h2 className="text-2xl font-bold">My Accepted Jobs</h2>
              <p className="text-sm text-gray-400 mt-1">Jobs you've accepted and can submit work for.</p>

              <div className="mt-6 space-y-4">
                {acceptedJobs.length === 0 ? (
                  <EmptyState title="No accepted jobs yet" subtitle="Accept jobs from recommended list to see them here." />
                ) : (
                  acceptedJobs.map((job) => (
                    <div key={job.jobId || job._id} className="bg-[#03151a] border border-[#08222a] rounded-xl p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                          <div className="text-sm text-gray-400 mt-1">Status: <span className="text-gray-200">{job.status || "active"}</span></div>
                          {job.deadline && (<div className="text-sm text-gray-400 mt-1">Deadline: <span className="text-gray-200">{new Date(job.deadline).toLocaleDateString()}</span></div>)}
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <input type="file" onChange={(e) => setSelectedFile(e.target.files?.[0] || null)} className="text-sm text-gray-300" />
                          <button onClick={() => handleSubmitProject(job.jobId || job._id)} className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm">Submit Project</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}

          {/* Profile */}
          {activeTab === "profile" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
              <h2 className="text-2xl font-bold">Profile Settings</h2>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#03151a] border border-[#08222a] rounded-xl p-4">
                  <div className="text-sm text-gray-400">Email</div>
                  <div className="text-white font-medium mt-1">{email || "Not set"}</div>
                </div>
                <div className="bg-[#03151a] border border-[#08222a] rounded-xl p-4">
                  <div className="text-sm text-gray-400">Skills</div>
                  <div className="text-white font-medium mt-1">{skills.length ? skills.join(", ") : "No skills extracted"}</div>
                </div>
              </div>

              <div className="mt-4">
                <button onClick={fetchAcceptedJobs} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md">Refresh My Jobs</button>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default FreelancerPanel;
