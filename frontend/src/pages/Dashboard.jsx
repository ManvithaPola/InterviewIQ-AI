import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import {
  Brain,
  Code2,
  Users,
  LogOut,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
  ChevronDown,
  Sparkles,
  TrendingUp,
  Target,
  Mic,
  BarChart3,
  Clock,
  Star,
  ArrowRight,
  RefreshCw,
  Shield,
  Zap,
  Activity,
  Award,
  BookOpen,
  MessageSquare,
} from "lucide-react";

// ─── Placeholder data ───────────────────────────────────────────────────────

const STATS = [
  {
    label: "Interviews Taken",
    value: "0",
    icon: Activity,
    color: "text-[#2563EB]",
    bg: "bg-blue-50",
  },
  {
    label: "Average Score",
    value: "—",
    icon: Star,
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    label: "Technical Rating",
    value: "—",
    icon: Code2,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
  {
    label: "Communication",
    value: "—",
    icon: Mic,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const AI_INSIGHTS = [
  {
    icon: Award,
    label: "Strongest area",
    value: "Complete an interview to unlock your strengths.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Target,
    label: "Needs improvement",
    value: "No data yet — start practising to get feedback.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: BookOpen,
    label: "Recommended focus",
    value: "Upload your resume and run a technical round first.",
    color: "text-[#2563EB]",
    bg: "bg-blue-50",
  },
];

const INTERVIEW_TYPES = [
  {
    id: "technical",
    icon: Code2,
    title: "Technical Interview",
    description:
      "Resume-based assessments covering projects, DSA, frameworks, and technologies.",
    features: [
      "Project Questions",
      "DSA & Coding Concepts",
      "Technology Deep Dive",
    ],
    cta: "Start Technical Interview",
    accent: "from-[#1E3A8A] to-[#2563EB]",
    highlight: false,
  },
  {
    id: "mixed",
    icon: Brain,
    title: "Mixed Interview",
    description:
      "Realistic placement simulation combining technical and HR rounds in one session.",
    features: ["Technical + HR", "Placement Simulation", "Balanced Evaluation"],
    cta: "Start Mixed Interview",
    accent: "from-[#1E3A8A] to-indigo-600",
    highlight: true,
  },
  {
    id: "hr",
    icon: Users,
    title: "HR Interview",
    description:
      "Behavioural and communication scenarios frequently asked by top recruiters.",
    features: [
      "Behavioural Questions",
      "Leadership Scenarios",
      "Communication Skills",
    ],
    cta: "Start HR Interview",
    accent: "from-[#1E3A8A] to-[#2563EB]",
    highlight: false,
  },
];


// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name) {
  if (!name) return "U";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value, color, bg }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow duration-200">
      <div
        className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}
      >
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <div>
        <p className="text-2xl font-bold text-[#0F172A] leading-none mb-1">
          {value}
        </p>
        <p className="text-xs text-[#64748B] font-medium">{label}</p>
      </div>
    </div>
  );
}

function InterviewCard({ type, onStart }) {
  const Icon = type.icon;
  return (
    <div
      className={`relative bg-white rounded-2xl border shadow-sm p-7 flex flex-col gap-4 hover:shadow-xl transition-all duration-250 group ${
        type.highlight
          ? "border-[#2563EB] ring-1 ring-[#2563EB]/30 shadow-md"
          : "border-slate-100 hover:border-slate-200"
      }`}
    >
      {type.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow">
          Recommended
        </div>
      )}

      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.accent} flex items-center justify-center shadow-sm`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#0F172A] mb-1.5">
          {type.title}
        </h3>
        <p className="text-sm text-[#64748B] leading-relaxed">
          {type.description}
        </p>
      </div>

      <ul className="space-y-1.5">
        {type.features.map((f) => (
          <li
            key={f}
            className="flex items-center gap-2 text-sm text-[#0F172A]"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={() => onStart(type.id)}
        className={`mt-auto w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${type.accent} shadow-sm hover:shadow-md hover:brightness-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:ring-offset-2`}
      >
        {type.cta}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
      </button>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function Dashboard() {
  const navigate = useNavigate();
  const user = auth.currentUser;
  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "there";

  // UI state
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const profileRef = useRef(null);

  // Resume state
  const [resume, setResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [history, setHistory] = useState([]);
  const [uploadStatus, setUploadStatus] = useState(null); // "success" | "error" | null
  const [uploadMessage, setUploadMessage] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Close profile dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await signOut(auth);
      navigate("/login");
    } catch {
      setLoggingOut(false);
    }
  };

  const handleFile = (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      setUploadStatus("error");
      setUploadMessage("Only PDF files are accepted.");
      return;
    }
    setResume(file);
    setUploadStatus(null);
    setUploadMessage("");
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  const handleDragLeave = () => setDragOver(false);

  const uploadResume = async () => {
    if (!resume) return;
    setUploading(true);
    setUploadStatus(null);
    const formData = new FormData();
    formData.append("file", resume);
    try {
      const res = await fetch("http://127.0.0.1:8000/upload-resume", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setUploadStatus("success");
      setUploadMessage(data.message || "Resume uploaded successfully!");
    } catch {
      setUploadStatus("error");
      setUploadMessage("Upload failed. Make sure the server is running.");
    } finally {
      setUploading(false);
    }
  };

  const startInterview = (type) => {
    navigate("/interview", { state: { interviewType: type } });
  };

  const fetchHistory = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/interview-history");

      const data = await response.json();

      setHistory(data);
    } catch (error) {
      console.error("History fetch failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      {/* ══ Sticky Navbar ════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center shadow">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="text-[#0F172A] font-semibold text-base tracking-tight hidden sm:inline">
              InterviewIQ <span className="text-[#2563EB]">AI</span>
            </span>
          </div>

          {/* Centre greeting */}
          <div className="hidden md:flex flex-col items-center">
            <p className="text-sm font-semibold text-[#0F172A]">
              Welcome back,{" "}
              <span className="text-[#2563EB]">{displayName}</span> 👋
            </p>
            <p className="text-[10px] text-[#64748B] mt-0.5">{formatDate()}</p>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Profile dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
                aria-label="User menu"
                aria-expanded={profileOpen}
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {getInitials(user?.displayName || user?.email)}
                </div>
                <span className="text-sm font-medium text-[#0F172A] hidden sm:inline max-w-[120px] truncate">
                  {displayName}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#64748B] transition-transform duration-150 ${profileOpen ? "rotate-180" : ""}`}
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl border border-slate-100 shadow-xl shadow-slate-200/60 py-1.5 z-50 animate-fade-in">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-xs font-semibold text-[#0F172A] truncate">
                      {user?.displayName || "User"}
                    </p>
                    <p className="text-[10px] text-[#64748B] truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150 disabled:opacity-60"
                  >
                    <LogOut className="w-4 h-4" />
                    {loggingOut ? "Signing out…" : "Sign out"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ══ Page body ════════════════════════════════════════════════════════ */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-5 sm:px-8 py-8 space-y-8">
        {/* ── 1. Hero card ───────────────────────────────────────────────── */}
        <section
          aria-label="Welcome hero"
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1d4ed8] p-8 sm:p-10 text-white shadow-xl shadow-blue-900/20"
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          {/* Glows */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#2563EB] opacity-20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 left-20 w-64 h-64 bg-indigo-700 opacity-20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 mb-5 backdrop-blur text-xs text-blue-200 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                AI-Powered Interview Preparation
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-3">
                Practice Smarter.
                <br />
                <span className="bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
                  Interview Better.
                </span>
              </h1>
              <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
                AI-powered mock interviews tailored to your resume. Get
                real-time feedback and land your dream role.
              </p>
              <button
                onClick={() => startInterview("mixed")}
                className="inline-flex items-center gap-2 bg-white text-[#1E3A8A] font-semibold text-sm px-5 py-3 rounded-xl hover:bg-blue-50 shadow-md transition-all duration-200"
              >
                <Zap className="w-4 h-4" />
                Start Practice Now
              </button>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-2 gap-3 flex-shrink-0">
              {[
                { label: "Interviews", val: "0", icon: Activity },
                { label: "Avg Score", val: "—", icon: Star },
                { label: "Technical", val: "—", icon: Code2 },
                { label: "HR Rating", val: "—", icon: Users },
              ].map(({ label, val, icon: Icon }) => (
                <div
                  key={label}
                  className="bg-white/10 border border-white/15 rounded-xl px-4 py-3 backdrop-blur text-center"
                >
                  <Icon className="w-4 h-4 text-blue-300 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{val}</p>
                  <p className="text-[10px] text-blue-300/80 font-medium">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. KPI stats row ───────────────────────────────────────────── */}
        <section
          aria-label="Performance stats"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </section>

        {/* ── 3. Resume Intelligence ─────────────────────────────────────── */}
        <section
          aria-label="Resume upload"
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
              <FileText className="w-4.5 h-4.5 w-5 h-5 text-[#2563EB]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">
                Resume Intelligence
              </h2>
              <p className="text-xs text-[#64748B]">
                Upload your resume to generate personalised interview questions.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && fileInputRef.current?.click()
              }
              aria-label="Upload resume — drag and drop or click to browse"
              className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed py-10 px-6 cursor-pointer transition-all duration-200 ${
                dragOver
                  ? "border-[#2563EB] bg-blue-50 scale-[1.01]"
                  : resume
                    ? "border-emerald-400 bg-emerald-50"
                    : "border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-blue-50/40"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                className="sr-only"
                onChange={(e) => handleFile(e.target.files[0])}
              />

              {resume ? (
                <>
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-emerald-700">
                      {resume.name}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {(resume.size / 1024).toFixed(1)} KB · PDF
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setResume(null);
                      setUploadStatus(null);
                    }}
                    className="flex items-center gap-1.5 text-xs text-[#64748B] hover:text-red-600 transition-colors border border-slate-200 rounded-lg px-3 py-1.5 bg-white"
                  >
                    <RefreshCw className="w-3 h-3" /> Replace resume
                  </button>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                    <Upload className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Drag & drop your resume here
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">
                      or{" "}
                      <span className="text-[#2563EB] font-medium">
                        browse files
                      </span>{" "}
                      — PDF only, max 5MB
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Status messages */}
            {uploadStatus === "success" && (
              <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <p className="text-sm text-emerald-700">{uploadMessage}</p>
              </div>
            )}
            {uploadStatus === "error" && (
              <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-700">{uploadMessage}</p>
              </div>
            )}

            <button
              onClick={uploadResume}
              disabled={!resume || uploading}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:brightness-110 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:ring-offset-2"
            >
              {uploading ? (
                <>
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Uploading…
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Upload Resume
                </>
              )}
            </button>
          </div>
        </section>

        {/* ── 4. Interview type cards ────────────────────────────────────── */}
        <section aria-label="Interview types">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Choose Interview Mode
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Pick a format that matches your preparation goal.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {INTERVIEW_TYPES.map((type) => (
              <InterviewCard
                key={type.id}
                type={type}
                onStart={startInterview}
              />
            ))}
          </div>
        </section>

        {/* ── 5. AI Insights + Recent Activity (2 col on lg) ─────────────── */}
        <div className="grid lg:grid-cols-5 gap-5">
          {/* AI Insights */}
          <section
            aria-label="AI insights"
            className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-7"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-500" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  AI Career Insights
                </h2>
                <p className="text-[10px] text-[#64748B]">
                  Powered by your interview history
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {AI_INSIGHTS.map(({ icon: Icon, label, value, color, bg }) => (
                <div
                  key={label}
                  className={`flex items-start gap-3 rounded-xl p-4 ${bg}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-sm`}
                  >
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-semibold ${color} uppercase tracking-wide mb-0.5`}
                    >
                      {label}
                    </p>
                    <p className="text-xs text-[#0F172A] leading-relaxed">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section
            aria-label="Recent activity"
            className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm p-7 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#64748B]" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">
                    Recent Activity
                  </h2>
                  <p className="text-[10px] text-[#64748B]">
                    Your last interview sessions
                  </p>
                </div>
              </div>
            </div>

            {/* Table header */}
            <div className="grid grid-cols-4 gap-3 pb-2.5 border-b border-slate-100">
              {["Date", "Type", "Score", "Recommendation"].map((h) => (
                <p
                  key={h}
                  className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wide"
                >
                  {h}
                </p>
              ))}
            </div>

            {/* Empty state */}
            {history.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-slate-300" />
                </div>

                <p className="text-sm font-semibold text-[#0F172A] mb-1">
                  No interviews yet
                </p>

                <p className="text-xs text-[#64748B] max-w-xs">
                  Complete your first session and your results will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4 pt-4">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-50 border border-slate-100 rounded-xl p-4 hover:shadow-sm transition"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-[#0F172A] capitalize">
                          {item.interview_type} Interview
                        </h3>

                        <p className="text-sm text-[#64748B]">
                          {item.created_at}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-[#64748B]">Overall Score</p>

                        <p className="text-xl font-bold text-[#2563EB]">
                          {item.overall_score}/10
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* ══ Footer ════════════════════════════════════════════════════════ */}
      <footer className="w-full bg-white border-t border-slate-100 mt-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#64748B]">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center">
              <Brain className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs">
              <span className="font-medium text-[#0F172A]">InterviewIQ AI</span>{" "}
              · Powered by AI
            </span>
          </div>
          <nav className="flex items-center gap-5" aria-label="Footer links">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs text-[#64748B] hover:text-[#1E3A8A] transition-colors duration-150"
              >
                {label}
              </a>
            ))}
            <span className="flex items-center gap-1 text-xs text-[#64748B]">
              <Shield className="w-3 h-3" /> Secure
            </span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
