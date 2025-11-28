// frontend/src/pages/Dashboard.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export const UPLOADED_FILE_PATH = "/mnt/data/Screenshot 2025-11-06 194555.png";

const sampleProjects = [
  { id: 1, title: "Frontend Developer", skills: "React, Tailwind, JavaScript", desc: "Build a responsive dashboard UI.", budget: "$400" },
  { id: 2, title: "Java Backend Developer", skills: "Spring Boot, MySQL, REST", desc: "Create REST APIs for e-commerce.", budget: "$800" },
  { id: 3, title: "UI/UX Designer", skills: "Figma, AdobeXD", desc: "Design a modern landing page.", budget: "$300" },
  { id: 4, title: "Mobile App Developer", skills: "Flutter, Dart", desc: "Develop an MVP for Android/iOS.", budget: "$1000" },
  { id: 5, title: "Data Analyst", skills: "Python, Pandas, SQL", desc: "Analyze sales data and build dashboards.", budget: "$500" },
  { id: 6, title: "Content Writer", skills: "SEO, Blogging", desc: "Write 10 SEO articles for niche site.", budget: "$200" }
];

const defaultPrepQuestions = [
  { id: 1, q: "Tell me about yourself.", a: "Brief summary: background, key skills, recent project, what you want next." },
  { id: 2, q: "Explain the virtual DOM.", a: "Virtual DOM is an in-memory representation of the real DOM..." },
  { id: 3, q: "What is REST?", a: "REST is an architectural style for designing networked applications..." },
  { id: 4, q: "Describe event loop in JavaScript.", a: "The event loop processes callback queues and coordinates execution..." },
  { id: 5, q: "How do you optimize web performance?", a: "Minify assets, lazy load images, use caching, reduce render-blocking resources..." }
];

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("dashboardSection");
  const [proposals, setProposals] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState({ resume: [], coverLetter: [], video: [] });

  // Controlled search inputs
  const [searchQuery, setSearchQuery] = useState("");
  const [dashboardSearchQuery, setDashboardSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(sampleProjects);

  // profile photo state + ref
  const profilePhotoRef = useRef(null);
  const [profileSrc, setProfileSrc] = useState(null);

  const location = useLocation();

  // Dummy user data (replace with real user state later)
  const storedEmail = typeof window !== 'undefined' ? localStorage.getItem('userEmail') : null;
  const storedName = typeof window !== 'undefined' ? localStorage.getItem('userName') : null;

  const user = {
    name: storedName || 'Rohan',
    email: storedEmail || 'rohanvante10@gmail.com',
    skills: "Web Development, Java, React",
    earnings: 0
  };

  // Learning / Preparation state
  const [prepQuestions, setPrepQuestions] = useState(() => {
    try {
      const s = localStorage.getItem("prepQuestions");
      return s ? JSON.parse(s) : defaultPrepQuestions;
    } catch {
      return defaultPrepQuestions;
    }
  });
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Mock interview flow
  const [mockActive, setMockActive] = useState(false);
  const [mockIndex, setMockIndex] = useState(0);
  const [mockResponses, setMockResponses] = useState(() => {
    try {
      const s = localStorage.getItem("mockResponses");
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });
  const [mockTimer, setMockTimer] = useState(0);
  const mockIntervalRef = useRef(null);

  // Learning dashboard stats
  const [coursesCompleted, setCoursesCompleted] = useState(() => Number(localStorage.getItem("coursesCompleted") || 0));
  const [practiceSessions, setPracticeSessions] = useState(() => Number(localStorage.getItem("practiceSessions") || 0));
  const [skillProgress, setSkillProgress] = useState(() => {
    try {
      const s = localStorage.getItem("skillProgress");
      return s ? JSON.parse(s) : { "React": 40, "Data Structures": 25, "System Design": 10 };
    } catch {
      return { "React": 40, "Data Structures": 25, "System Design": 10 };
    }
  });

  // Load persisted profile photo (if any) on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("profilePhotoBase64");
      if (saved) {
        setProfileSrc(saved);
        if (profilePhotoRef.current) profilePhotoRef.current.src = saved;
      } else {
        // fallback to provided uploaded file path
        setProfileSrc(UPLOADED_FILE_PATH);
        if (profilePhotoRef.current) profilePhotoRef.current.src = UPLOADED_FILE_PATH;
      }
    } catch (err) {
      // ignore storage errors
      setProfileSrc(UPLOADED_FILE_PATH);
    }
  }, []);

  // persist some prep state
  useEffect(() => {
    try {
      localStorage.setItem("prepQuestions", JSON.stringify(prepQuestions));
    } catch (e) {}
  }, [prepQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem("mockResponses", JSON.stringify(mockResponses));
    } catch (e) {}
  }, [mockResponses]);

  useEffect(() => {
    try {
      localStorage.setItem("skillProgress", JSON.stringify(skillProgress));
    } catch (e) {}
  }, [skillProgress]);

  // Mock timer effect
  useEffect(() => {
    if (mockActive) {
      mockIntervalRef.current = setInterval(() => setMockTimer((t) => t + 1), 1000);
    } else {
      clearInterval(mockIntervalRef.current);
      mockIntervalRef.current = null;
    }
    return () => clearInterval(mockIntervalRef.current);
  }, [mockActive]);

  const showSection = (id) => setCurrentSection(id);

  const searchProjects = (query = searchQuery) => {
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      setSearchResults(sampleProjects);
      return;
    }
    const filtered = sampleProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.skills.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );
    setSearchResults(filtered);
  };

  const searchFromDashboard = () => {
    setSearchQuery(dashboardSearchQuery);
    showSection("searchSection");
    searchProjects(dashboardSearchQuery);
  };

  const openApplyModal = (jobId) => {
    const job = sampleProjects.find((p) => p.id === jobId);
    setSelectedJob(job);
    setModalOpen(true);
  };

  const closeApplyModal = () => {
    setModalOpen(false);
    setSelectedJob(null);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const proposal = {
      job: selectedJob?.title,
      name: formData.get("applicantName"),
      email: formData.get("applicantEmail"),
      phone: formData.get("applicantPhone"),
      proposal: formData.get("applicantProposal")
    };
    setProposals((prev) => [proposal, ...prev]);
    closeApplyModal();
    window.toast?.("Proposal submitted") ?? alert("Proposal submitted successfully!");
  };

  // PROFILE PHOTO: preview + persist in localStorage as base64
  const previewPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return alert("Please upload an image file (jpg, png, gif).");

    const reader = new FileReader();
    reader.onload = (evt) => {
      const base64 = evt.target.result;
      try {
        // persist so it survives reloads
        localStorage.setItem("profilePhotoBase64", base64);
      } catch (err) {
        // localStorage may fail on some browsers/contexts — ignore gracefully
        console.warn("Could not save image to localStorage:", err);
      }
      setProfileSrc(base64);
      if (profilePhotoRef.current) profilePhotoRef.current.src = base64;
    };
    reader.readAsDataURL(file);
  };

  const addUploadedFiles = (type, e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadedFiles((prev) => {
      const existing = prev[type] || [];
      const filtered = files.filter((f) => !existing.some((ef) => ef.name === f.name));
      return { ...prev, [type]: [...existing, ...filtered] };
    });
  };

  const removeUploadedFile = (type, name) => {
    setUploadedFiles((prev) => {
      const arr = (prev[type] || []).filter((f) => f.name !== name);
      return { ...prev, [type]: arr };
    });
  };

  const renderUploadedFilesList = () => {
    const list = [];
    Object.entries(uploadedFiles).forEach(([type, files]) => {
      files.forEach((file, index) => {
        const label = type === "resume" ? "Resume" : type === "coverLetter" ? "Cover Letter" : "Interview Video";
        list.push(
          <li key={`${type}-${index}`} className="flex items-center justify-between gap-3 bg-[#0f1720] p-3 rounded-md">
            <div>
              <div className="text-sm text-gray-300 font-semibold">{label}</div>
              <div className="text-xs text-gray-400 mt-1">{file.name} • {(file.size / 1024).toFixed(1)} KB</div>
            </div>
            <div className="flex items-center gap-2">
              <a className="text-indigo-400 text-sm underline" href={URL.createObjectURL(file)} target="_blank" rel="noreferrer">Preview</a>
              <button onClick={() => removeUploadedFile(type, file.name)} className="text-red-400 text-sm font-medium">Remove</button>
            </div>
          </li>
        );
      });
    });
    if (list.length === 0) {
      return <li className="text-gray-400">No files uploaded yet. Upload resume, cover letter or demo video.</li>;
    }
    return list;
  };

  const EmptyState = ({ title, subtitle }) => (
    <div className="bg-[#0b1220] border border-[#15202b] rounded-xl p-6 text-center text-gray-300 shadow-sm">
      <div className="text-xl font-semibold mb-2">{title}</div>
      <div className="text-sm text-gray-400">{subtitle}</div>
    </div>
  );

  // ===== Preparation helpers =====
  function addPrepQuestion(qText, aText) {
    const nextId = prepQuestions.length ? Math.max(...prepQuestions.map(p => p.id)) + 1 : 1;
    const newQ = { id: nextId, q: qText, a: aText };
    const updated = [newQ, ...prepQuestions];
    setPrepQuestions(updated);
  }

  function removePrepQuestion(id) {
    setPrepQuestions((s) => s.filter((p) => p.id !== id));
  }

  // Flashcards
  function flipFlashcard() {
    setShowAnswer((s) => !s);
  }
  function nextFlashcard() {
    setFlashcardIndex((i) => (i + 1) % prepQuestions.length);
    setShowAnswer(false);
  }
  function prevFlashcard() {
    setFlashcardIndex((i) => (i - 1 + prepQuestions.length) % prepQuestions.length);
    setShowAnswer(false);
  }

  // Mock interview
  function startMockInterview() {
    setMockActive(true);
    setMockIndex(0);
    setMockTimer(0);
  }
  function stopMockInterview(save = true) {
    setMockActive(false);
    if (save) {
      setPracticeSessions((s) => {
        const next = s + 1;
        try { localStorage.setItem("practiceSessions", String(next)); } catch {}
        return next;
      });
    }
  }
  function recordMockAnswer(questionId, text) {
    setMockResponses((prev) => ({ ...prev, [questionId]: text }));
  }
  function nextMockQuestion() {
    if (mockIndex < prepQuestions.length - 1) setMockIndex(i => i + 1);
  }
  function prevMockQuestion() {
    if (mockIndex > 0) setMockIndex(i => i - 1);
  }
  function finishMockInterview() {
    stopMockInterview(true);
    // optional: store a snapshot (time, responses)
    try {
      const history = JSON.parse(localStorage.getItem("mockHistory") || "[]");
      history.unshift({ date: new Date().toISOString(), duration: mockTimer, responses: mockResponses });
      localStorage.setItem("mockHistory", JSON.stringify(history.slice(0, 50)));
    } catch (e) {}
    setMockResponses({});
    setMockTimer(0);
    setMockActive(false);
    alert("Mock interview finished and saved locally.");
  }

  // Learning progress helpers
  function completeCourse() {
    const next = coursesCompleted + 1;
    setCoursesCompleted(next);
    try { localStorage.setItem("coursesCompleted", String(next)); } catch {}
    // bump skill progress a bit as example
    setSkillProgress((s) => {
      const copy = { ...s };
      Object.keys(copy).forEach(k => copy[k] = Math.min(100, copy[k] + 5));
      return copy;
    });
  }

  // small helper to render progress bars
  const ProgressBar = ({ value }) => (
    <div className="w-full bg-[#05121a] rounded-full h-3">
      <div style={{ width: `${value}%` }} className="h-3 rounded-full bg-indigo-500" />
    </div>
  );

  // ===== end helpers =====

  return (
    <div className="min-h-screen bg-[#071018] text-gray-100 font-sans">
      {/* Top nav */}
      <header className="bg-[#0b151b] border-b border-[#0f232e] px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">FH</div>
            <div className="text-lg font-bold">Freelance <span className="text-yellow-300">Hub</span></div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className={`px-3 py-2 rounded-md ${location.pathname === "/" ? "bg-[#06202a] text-white" : "text-gray-300 hover:text-white"}`}>Home</Link>
          <button onClick={() => showSection("searchSection")} className="text-gray-300 hover:text-white px-3 py-2 rounded-md">Search</button>
          <Link to="/admin" className="text-gray-300 hover:text-white px-3 py-2 rounded-md">Admin Panel</Link>
          <Link to="/freelancer" className="text-gray-300 hover:text-white px-3 py-2 rounded-md">Freelancer Panel</Link>
          <button onClick={() => showSection("preparationSection")} className={`px-3 py-2 rounded-md ${currentSection === "preparationSection" ? "bg-[#06202a] text-white" : "text-gray-300 hover:text-white"}`}>Preparation</button>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block text-sm text-gray-400">Signed in as <span className="text-white font-medium ml-1">{user.name}</span></div>
          <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }} className="bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-full text-white font-medium">Logout</button>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left column (menu + profile upload) */}
        <aside className="lg:col-span-1 bg-[#071722] border border-[#0f2630] rounded-xl p-5">
          <div className="mb-4 flex items-center gap-4">
            <img ref={profilePhotoRef} src={profileSrc || UPLOADED_FILE_PATH} alt="profile" className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-500" />
            <div>
              <div className="text-white font-semibold">{user.name}</div>
              <div className="text-xs text-gray-400">{user.email}</div>
            </div>
          </div>

          {/* PROFILE PHOTO UPLOAD */}
          <div className="mb-4">
            <label className="block text-xs text-gray-400 mb-1">Change Profile Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={previewPhoto}
              className="w-full text-sm text-gray-300"
            />
            <div className="text-xs text-gray-500 mt-1">PNG/JPG — stored locally (no server upload)</div>
          </div>

          <ul className="space-y-3 mt-4">
            <li>
              <button onClick={() => showSection("dashboardSection")} className={`w-full text-left px-4 py-2 rounded-md ${currentSection === "dashboardSection" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>
                Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => showSection("searchSection")} className={`w-full text-left px-4 py-2 rounded-md ${currentSection === "searchSection" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>
                Projects / Search
              </button>
            </li>
            <li>
              <button onClick={() => showSection("proposalsSection")} className={`w-full text-left px-4 py-2 rounded-md ${currentSection === "proposalsSection" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>
                My Proposals
              </button>
            </li>
            <li>
              <button onClick={() => showSection("earningsSection")} className={`w-full text-left px-4 py-2 rounded-md ${currentSection === "earningsSection" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>
                Earnings
              </button>
            </li>
            <li>
              <button onClick={() => showSection("preparationSection")} className={`w-full text-left px-4 py-2 rounded-md ${currentSection === "preparationSection" ? "bg-[#06202a] text-white" : "text-gray-300 hover:bg-[#03151a]"}`}>
                🎯 Preparation
              </button>
            </li>
          </ul>

          <div className="mt-6 pt-4 border-t border-[#09202a]">
            <div className="text-xs text-gray-400">Uploaded Files</div>
            <ul className="mt-3 space-y-2">
              {renderUploadedFilesList()}
            </ul>

            <div className="mt-3 space-y-2">
              <label className="block text-xs text-gray-400">Add Resume</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => addUploadedFiles("resume", e)} className="w-full text-sm text-gray-300" />
              <label className="block text-xs text-gray-400 mt-2">Add Cover Letter</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => addUploadedFiles("coverLetter", e)} className="w-full text-sm text-gray-300" />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="lg:col-span-3 space-y-6">
          {/* KPIs */}
          {currentSection === "dashboardSection" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-[#021826] to-[#06202a] rounded-xl p-6 shadow-sm border border-[#0f2732]">
                  <div className="text-sm text-gray-400">Active Projects</div>
                  <div className="text-3xl font-extrabold text-white mt-2">12</div>
                </div>
                <div className="bg-gradient-to-r from-[#021826] to-[#06202a] rounded-xl p-6 shadow-sm border border-[#0f2732]">
                  <div className="text-sm text-gray-400">Total Earnings</div>
                  <div className="text-3xl font-extrabold text-white mt-2">${user.earnings.toLocaleString()}</div>
                </div>
                <div className="bg-gradient-to-r from-[#021826] to-[#06202a] rounded-xl p-6 shadow-sm border border-[#0f2732]">
                  <div className="text-sm text-gray-400">New Messages</div>
                  <div className="text-3xl font-extrabold text-white mt-2">7</div>
                </div>
              </div>

              {/* Learning KPIs */}
              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Learning Dashboard</h3>
                    <div className="text-sm text-gray-400">Track your study progress</div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3">
                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <div>Courses Completed</div>
                      <div className="font-semibold text-white">{coursesCompleted}</div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <div>Practice Sessions</div>
                      <div className="font-semibold text-white">{practiceSessions}</div>
                    </div>

                    <div className="mt-3">
                      <div className="text-sm text-gray-300 mb-2">Skill Progress</div>
                      <div className="space-y-3">
                        {Object.entries(skillProgress).map(([k, v]) => (
                          <div key={k}>
                            <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                              <div>{k}</div>
                              <div>{v}%</div>
                            </div>
                            <ProgressBar value={v} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex gap-3">
                      <button onClick={completeCourse} className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white">Mark Course Complete</button>
                      <button onClick={() => { setSkillProgress({ ...skillProgress, React: Math.min(100, (skillProgress.React || 0) + 10) }); }} className="bg-[#04232b] px-4 py-2 rounded-md text-gray-200">Boost React +10%</button>
                    </div>
                  </div>
                </div>

                <div className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
                  <p className="text-sm text-gray-400 mt-1">Useful learning & interview tools</p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button onClick={() => showSection("preparationSection")} className="px-4 py-2 rounded-md bg-[#04232b] text-sm text-gray-200 hover:bg-[#05343c]">Open Preparation</button>
                    <Link to="/freelancer" className="px-4 py-2 rounded-md bg-[#04232b] text-sm text-gray-200 hover:bg-[#05343c]">Open Freelancer Panel</Link>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Search results / Projects */}
          {currentSection === "searchSection" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Search Results</h2>
                  <p className="text-sm text-gray-400 mt-1">Showing projects that match: <span className="text-white font-medium">{searchQuery || "All"}</span></p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") searchProjects(); }}
                    placeholder="Filter current results..."
                    className="p-2 rounded-md bg-[#05121a] border border-[#0f2732] text-gray-200 placeholder-gray-500"
                  />
                  <button onClick={() => { setSearchQuery(""); setSearchResults(sampleProjects); }} className="text-sm text-gray-400 hover:text-white">Reset</button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResults.length === 0 ? (
                  <EmptyState title="No projects found" subtitle="Try a different keyword or broaden your search." />
                ) : (
                  searchResults.map((p) => (
                    <article key={p.id} className="bg-[#03151a] border border-[#08222a] rounded-xl p-5 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                        <p className="text-sm text-gray-400 mt-2">{p.desc}</p>
                        <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
                          <span className="px-2 py-1 rounded-md bg-[#06131a]">{p.skills}</span>
                          <span className="px-2 py-1 rounded-md bg-[#06131a]">{p.budget}</span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-3">
                        <button onClick={() => openApplyModal(p.id)} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md font-medium">Apply Now</button>
                        <button onClick={() => navigator.clipboard?.writeText(p.title)} className="text-sm text-gray-300 hover:text-white">Copy Title</button>
                        <button onClick={() => setProposals((prev) => [{ job: p.title, name: user.name, email: user.email, phone: "", proposal: "Quick saved note" }, ...prev])} className="text-sm text-indigo-400 underline">Quick Save</button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          )}

          {/* My proposals */}
          {currentSection === "proposalsSection" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-3">My Proposals</h2>
              {proposals.length === 0 ? (
                <EmptyState title="No proposals yet" subtitle="Apply to projects and they will appear here." />
              ) : (
                <ul className="space-y-3">
                  {proposals.map((pr, i) => (
                    <li key={i} className="bg-[#03151a] p-4 rounded-md border border-[#08222a]">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="text-white font-semibold">{pr.job}</div>
                          <div className="text-sm text-gray-400">{pr.name} • {pr.email}</div>
                        </div>
                        <div className="text-xs text-gray-400">{new Date().toLocaleDateString()}</div>
                      </div>
                      <div className="mt-2 text-sm text-gray-300">{pr.proposal}</div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Earnings */}
          {currentSection === "earningsSection" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-3">Earnings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#03151a] p-4 rounded-md border border-[#08222a]">
                  <div className="text-sm text-gray-400">Total</div>
                  <div className="text-2xl font-extrabold text-white mt-1">${user.earnings.toLocaleString()}</div>
                </div>
                <div className="bg-[#03151a] p-4 rounded-md border border-[#08222a]">
                  <div className="text-sm text-gray-400">Withdrawable</div>
                  <div className="text-2xl font-extrabold text-white mt-1">${(user.earnings * 0.9).toLocaleString()}</div>
                </div>
              </div>
            </section>
          )}

          {/* Preparation Section */}
          {currentSection === "preparationSection" && (
            <section className="bg-[#071827] border border-[#0f2732] rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Preparation & Interview Practice</h2>
                  <p className="text-sm text-gray-400 mt-1">Practice commonly asked questions, run mock interviews, and study resources.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => { setPrepQuestions(defaultPrepQuestions); try { localStorage.removeItem("prepQuestions"); } catch {} }} className="text-sm text-gray-400 hover:text-white">Reset Questions</button>
                  <button onClick={() => { setMockResponses({}); setMockTimer(0); setMockIndex(0); setMockActive(false); }} className="text-sm text-gray-400 hover:text-white">Reset Mock</button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Left column: flashcards */}
                <div className="lg:col-span-1 bg-[#03151a] p-4 rounded-xl border border-[#08222a]">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white">Flashcards</h3>
                    <div className="text-sm text-gray-400">{flashcardIndex + 1}/{prepQuestions.length}</div>
                  </div>

                  {prepQuestions.length === 0 ? (
                    <EmptyState title="No questions" subtitle="Add questions below to start flashcards." />
                  ) : (
                    <>
                      <div className="p-4 rounded-md bg-[#05121a]">
                        <div className="text-sm text-gray-300 font-semibold">{prepQuestions[flashcardIndex]?.q}</div>
                        {showAnswer && <div className="mt-3 text-sm text-gray-400">{prepQuestions[flashcardIndex]?.a}</div>}
                      </div>

                      <div className="mt-3 flex gap-2">
                        <button onClick={prevFlashcard} className="flex-1 px-3 py-2 rounded-md bg-[#04232b] text-sm">Prev</button>
                        <button onClick={flipFlashcard} className="flex-1 px-3 py-2 rounded-md bg-indigo-600 text-sm">{showAnswer ? "Hide" : "Show"} Answer</button>
                        <button onClick={nextFlashcard} className="flex-1 px-3 py-2 rounded-md bg-[#04232b] text-sm">Next</button>
                      </div>
                    </>
                  )}

                  <div className="mt-4">
                    <h4 className="text-sm text-gray-300 mb-2">Add Question</h4>
                    <AddQuestionForm onAdd={(q, a) => addPrepQuestion(q, a)} />
                  </div>
                </div>

                {/* Middle: mock interview */}
                <div className="lg:col-span-2 bg-[#03151a] p-4 rounded-xl border border-[#08222a]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Mock Interview</h3>
                    <div className="text-sm text-gray-400">Time: {Math.floor(mockTimer / 60)}:{String(mockTimer % 60).padStart(2, "0")}</div>
                  </div>

                  {prepQuestions.length === 0 ? (
                    <EmptyState title="No questions" subtitle="Add questions to run mock interviews." />
                  ) : (
                    <div className="mt-4">
                      {!mockActive ? (
                        <div className="flex items-center gap-3">
                          <button onClick={startMockInterview} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white">Start Mock Interview</button>
                          <button onClick={() => { setMockIndex(0); setMockTimer(0); setMockResponses({}); }} className="px-4 py-2 rounded-md bg-[#04232b]">Reset</button>
                          <div className="text-sm text-gray-400 ml-auto">Questions: {prepQuestions.length}</div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="p-4 rounded-md bg-[#05121a]">
                            <div className="text-sm text-gray-300 font-semibold">Q{mockIndex + 1}: {prepQuestions[mockIndex].q}</div>
                            <textarea
                              value={mockResponses[prepQuestions[mockIndex].id] || ""}
                              onChange={(e) => recordMockAnswer(prepQuestions[mockIndex].id, e.target.value)}
                              placeholder="Type or paste your answer here (you can refine later)"
                              className="w-full mt-3 p-3 rounded-md bg-[#07121a] border border-[#0f2732] text-gray-200 h-28"
                            />
                          </div>

                          <div className="flex gap-2">
                            <button onClick={prevMockQuestion} disabled={mockIndex === 0} className="px-4 py-2 rounded-md bg-[#04232b]">Previous</button>
                            <button onClick={nextMockQuestion} disabled={mockIndex === prepQuestions.length - 1} className="px-4 py-2 rounded-md bg-[#04232b]">Next</button>
                            <button onClick={finishMockInterview} className="ml-auto bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white">Finish & Save</button>
                            <button onClick={() => { setMockActive(false); }} className="px-4 py-2 rounded-md bg-red-600">Stop</button>
                          </div>

                          <div className="mt-3 text-xs text-gray-400">
                            Tip: Try to answer out loud while timing yourself; paste your recorded answer here to review later.
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Mock history quick view */}
                  <div className="mt-6">
                    <h4 className="text-sm text-gray-300 mb-2">Mock History</h4>
                    <MockHistory />
                  </div>
                </div>
              </div>

              {/* Bottom row: flashcards list / resources */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-[#03151a] p-4 rounded-xl border border-[#08222a]">
                  <h3 className="text-lg font-semibold text-white mb-3">All Prep Questions</h3>
                  <ul className="space-y-2 max-h-64 overflow-y-auto">
                    {prepQuestions.map((pq) => (
                      <li key={pq.id} className="p-3 rounded-md bg-[#05121a] flex items-start justify-between">
                        <div>
                          <div className="text-sm text-gray-200 font-medium">{pq.q}</div>
                          <div className="text-xs text-gray-400 mt-1">{pq.a}</div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <button onClick={() => { setFlashcardIndex(prepQuestions.findIndex(x => x.id === pq.id)); setShowAnswer(true); }} className="px-2 py-1 rounded-md bg-[#04232b]">Open</button>
                          <button onClick={() => removePrepQuestion(pq.id)} className="px-2 py-1 rounded-md bg-red-600 text-white">Delete</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#03151a] p-4 rounded-xl border border-[#08222a]">
                  <h3 className="text-lg font-semibold text-white mb-3">Resources</h3>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li>
                      <a className="text-indigo-400 underline" href="https://developer.mozilla.org" target="_blank" rel="noreferrer">MDN — Web docs</a>
                      <div className="text-xs text-gray-400">Great reference for JS, HTML, CSS.</div>
                    </li>
                    <li>
                      <a className="text-indigo-400 underline" href="https://leetcode.com" target="_blank" rel="noreferrer">LeetCode — Practice problems</a>
                      <div className="text-xs text-gray-400">Data structures & algorithms practice.</div>
                    </li>
                    <li>
                      <a className="text-indigo-400 underline" href="https://www.youtube.com/c/TechWorldWithNana" target="_blank" rel="noreferrer">System Design videos</a>
                      <div className="text-xs text-gray-400">Good for high-level architecture topics.</div>
                    </li>
                    <li className="mt-3">
                      <button onClick={() => { completeCourse(); }} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Mark a sample course as complete</button>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Apply modal */}
      {modalOpen && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg bg-[#071827] border border-[#0f2732] rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Apply for <span className="text-indigo-400">{selectedJob.title}</span></h3>
              <button onClick={closeApplyModal} className="text-gray-400 hover:text-white">Close</button>
            </div>

            <form className="mt-4 space-y-3" onSubmit={handleApplySubmit}>
              <input name="applicantName" defaultValue={user.name} className="w-full p-3 rounded-md bg-[#05121a] border border-[#0f2732] text-gray-200" placeholder="Your full name" required />
              <input name="applicantEmail" defaultValue={user.email} type="email" className="w-full p-3 rounded-md bg-[#05121a] border border-[#0f2732] text-gray-200" placeholder="Email" required />
              <input name="applicantPhone" type="tel" className="w-full p-3 rounded-md bg-[#05121a] border border-[#0f2732] text-gray-200" placeholder="Phone (optional)" />
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Upload Resume</label>
                <input name="applicantResume" type="file" accept=".pdf,.doc,.docx" onChange={(e) => addUploadedFiles("resume", e)} className="w-full text-sm text-gray-300" />
              </div>
              <textarea name="applicantProposal" placeholder="Write your proposal" className="w-full p-3 rounded-md bg-[#05121a] border border-[#0f2732] text-gray-200 h-28" required></textarea>

              <div className="flex justify-end gap-3">
                <button type="button" onClick={closeApplyModal} className="px-4 py-2 rounded-md border border-[#0f2732] text-gray-300">Cancel</button>
                <button type="submit" className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-md font-medium">Submit Proposal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- helper child components (inside same file for simplicity) ---------- */

function AddQuestionForm({ onAdd }) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!q.trim()) return alert("Question is required");
        onAdd(q.trim(), a.trim());
        setQ(""); setA("");
      }}
      className="space-y-2"
    >
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Question (e.g. 'Tell me about yourself')" className="w-full p-2 rounded-md bg-[#07121a] border border-[#0f2732] text-sm" />
      <input value={a} onChange={(e) => setA(e.target.value)} placeholder="Suggested answer (optional)" className="w-full p-2 rounded-md bg-[#07121a] border border-[#0f2732] text-sm" />
      <div className="flex gap-2">
        <button type="submit" className="px-3 py-2 rounded-md bg-indigo-600 text-white">Add</button>
        <button type="button" onClick={() => { setQ(""); setA(""); }} className="px-3 py-2 rounded-md bg-gray-700">Clear</button>
      </div>
    </form>
  );
}

function MockHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const s = localStorage.getItem("mockHistory");
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handle = setInterval(() => {
      try {
        const s = localStorage.getItem("mockHistory");
        setHistory(s ? JSON.parse(s) : []);
      } catch {}
    }, 3000);
    return () => clearInterval(handle);
  }, []);

  if (!history.length) return <div className="text-sm text-gray-400">No mock interviews yet.</div>;

  return (
    <ul className="space-y-2 max-h-36 overflow-y-auto text-sm text-gray-300">
      {history.map((h, idx) => (
        <li key={idx} className="p-2 rounded-md bg-[#05121a] flex items-center justify-between">
          <div>
            <div className="font-medium">{new Date(h.date).toLocaleString()}</div>
            <div className="text-xs text-gray-400">Duration: {Math.floor(h.duration/60)}m {h.duration%60}s — {Object.keys(h.responses || {}).length} answers</div>
          </div>
          <div>
            <button onClick={() => { navigator.clipboard?.writeText(JSON.stringify(h)); alert("Copied snapshot"); }} className="px-2 py-1 rounded-md bg-[#04232b]">Copy</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
