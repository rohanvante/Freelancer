// frontend/src/pages/AdminPanel.jsx
import React, { useEffect, useState } from "react";

const AdminPanel = () => {
  const [job, setJob] = useState({
    title: "",
    description: "",
    requiredSkills: "",
    salary: "",
    company: "",
    location: "",
    deadline: "",
  });
  const [jobs, setJobs] = useState([]);
  const [editingJobId, setEditingJobId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/jobs");
      const data = await res.json();
      setJobs(data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Add / Update job
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const url = editingJobId
      ? `http://localhost:5000/api/admin/update/${editingJobId}`
      : "http://localhost:5000/api/admin/add-job";
    const method = editingJobId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...job,
          requiredSkills: job.requiredSkills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });

      if (res.ok) {
        const message = editingJobId ? "✅ Job updated successfully!" : "✅ Job added!";
        // minimal feedback
        window.toast?.(message) ?? alert(message);

        // reset form
        setJob({
          title: "",
          description: "",
          requiredSkills: "",
          salary: "",
          company: "",
          location: "",
          deadline: "",
        });
        setEditingJobId(null);
        fetchJobs();
      } else {
        const err = await res.text();
        alert("❌ Failed to add or update job. " + err);
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("❌ Network error while saving job.");
    } finally {
      setLoading(false);
    }
  };

  // Edit
  const handleEdit = (j) => {
    setJob({
      title: j.title || "",
      description: j.description || "",
      requiredSkills: (j.requiredSkills || []).join(", "),
      salary: j.salary || "",
      company: j.company || "",
      location: j.location || "",
      deadline: j.deadline ? j.deadline.substring(0, 10) : "",
    });
    setEditingJobId(j._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/delete/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        window.toast?.("🗑️ Job deleted successfully!") ?? alert("🗑️ Job deleted successfully!");
        fetchJobs();
      } else {
        alert("❌ Failed to delete job.");
      }
    } catch (error) {
      console.error("Error deleting job:", error);
      alert("❌ Network error while deleting job.");
    }
  };

  return (
    <div className="min-h-screen bg-[#071018] text-gray-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold">🛠️ Admin Panel</h1>
            <p className="text-sm text-gray-400 mt-1">Manage jobs — add, edit or remove listings.</p>
          </div>
        </header>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#071827] border border-[#0f2732] rounded-xl p-6 shadow-sm grid gap-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Job Title"
              value={job.title}
              onChange={(e) => setJob({ ...job, title: e.target.value })}
              required
              className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
            />
            <input
              type="text"
              placeholder="Company"
              value={job.company}
              onChange={(e) => setJob({ ...job, company: e.target.value })}
              className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
            />
            <input
              type="text"
              placeholder="Location"
              value={job.location}
              onChange={(e) => setJob({ ...job, location: e.target.value })}
              className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
            />
            <input
              type="text"
              placeholder="Salary"
              value={job.salary}
              onChange={(e) => setJob({ ...job, salary: e.target.value })}
              className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
            />
          </div>

          <textarea
            placeholder="Job Description"
            value={job.description}
            onChange={(e) => setJob({ ...job, description: e.target.value })}
            rows="4"
            className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Required Skills (comma separated)"
              value={job.requiredSkills}
              onChange={(e) => setJob({ ...job, requiredSkills: e.target.value })}
              required
              className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
            />
            <input
              type="date"
              placeholder="Deadline"
              value={job.deadline}
              onChange={(e) => setJob({ ...job, deadline: e.target.value })}
              className="w-full rounded-md bg-[#05121a] border border-[#0f2732] p-3 text-gray-100 placeholder-gray-500"
            />
            <div />
          </div>

          <div className="flex items-center gap-3 justify-end">
            {editingJobId && (
              <button
                type="button"
                onClick={() => {
                  setJob({
                    title: "",
                    description: "",
                    requiredSkills: "",
                    salary: "",
                    company: "",
                    location: "",
                    deadline: "",
                  });
                  setEditingJobId(null);
                }}
                className="px-4 py-2 rounded-md bg-gray-700 text-gray-200 hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`px-5 py-2 rounded-md font-medium transition ${
                editingJobId ? "bg-yellow-500 text-black hover:brightness-95" : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              {loading ? "⏳ Saving..." : editingJobId ? "✏️ Update Job" : "➕ Add Job"}
            </button>
          </div>
        </form>

        {/* Jobs list */}
        <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">📋 Job List</h2>
            <div className="text-sm text-gray-400">{jobs.length} jobs</div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left divide-y divide-[#0f2732]">
              <thead className="bg-[#08121a]">
                <tr>
                  <th className="px-4 py-3 text-sm text-gray-300">Title</th>
                  <th className="px-4 py-3 text-sm text-gray-300">Company</th>
                  <th className="px-4 py-3 text-sm text-gray-300">Skills</th>
                  <th className="px-4 py-3 text-sm text-gray-300">Salary</th>
                  <th className="px-4 py-3 text-sm text-gray-300">Deadline</th>
                  <th className="px-4 py-3 text-sm text-gray-300">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#0f2732]">
                {jobs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-gray-400">
                      No jobs found
                    </td>
                  </tr>
                ) : (
                  jobs.map((j) => (
                    <tr key={j._id} className="hover:bg-[#06121a]">
                      <td className="px-4 py-3">
                        <div className="text-white font-medium">{j.title}</div>
                        <div className="text-xs text-gray-400">{j.location}</div>
                      </td>

                      <td className="px-4 py-3">
                        <div className="text-gray-200">{j.company || "-"}</div>
                      </td>

                      <td className="px-4 py-3 max-w-xs">
                        <div className="text-sm text-gray-300 truncate">{(j.requiredSkills || []).join(", ")}</div>
                      </td>

                      <td className="px-4 py-3">
                        <div className="text-gray-200">{j.salary || "-"}</div>
                      </td>

                      <td className="px-4 py-3">
                        <div className="text-gray-200">{j.deadline ? j.deadline.substring(0, 10) : "-"}</div>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(j)}
                            className="px-3 py-1 rounded-md bg-yellow-400 text-black hover:brightness-95"
                          >
                            ✏️ Edit
                          </button>

                          <button
                            onClick={() => handleDelete(j._id)}
                            className="px-3 py-1 rounded-md bg-red-600 text-white hover:bg-red-700"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
