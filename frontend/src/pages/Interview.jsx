import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  Mic,
  MicOff,
  ChevronRight,
  Clock,
  BarChart2,
  Zap,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  TrendingUp,
  MessageSquare,
  Code2,
  Layers,
  Shield,
  Download,
  RotateCcw,
  LogOut,
  Send,
  SkipForward,
  Activity,
  Lightbulb,
  Eye,
  Star,
  ArrowRight,
  X,
  Brain,
  BookOpen,
  Award,
} from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const avg = (arr) => {
  if (!arr.length) return 0;
  return (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);
};


const formatTime = (s) => {
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
};

const scoreColor = (score) => {
  if (score >= 8) return "#16A34A";
  if (score >= 6) return "#F59E0B";
  return "#DC2626";
};

const scoreLabel = (score) => {
  if (score >= 8) return "Excellent";
  if (score >= 6) return "Good";
  if (score >= 4) return "Fair";
  return "Needs Work";
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function KPICard({ icon: Icon, label, value, color, max = 10 }) {
  const pct = Math.min(100, ((value || 0) / max) * 100);
  return (
    <div className="iq-kpi-card">
      <div className="iq-kpi-top">
        <div
          className="iq-kpi-icon"
          style={{ background: `${color}18`, color }}
        >
          <Icon size={16} />
        </div>
        <span className="iq-kpi-label">{label}</span>
      </div>
      <div className="iq-kpi-score">
        <span className="iq-kpi-num" style={{ color }}>
          {value ?? "—"}
        </span>
        <span className="iq-kpi-denom">/{max}</span>
      </div>
      <div className="iq-progress-track">
        <div
          className="iq-progress-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

function Chip({ label, type = "strength" }) {
  return (
    <span className={`iq-chip iq-chip--${type}`}>
      {type === "strength" ? (
        <CheckCircle size={11} />
      ) : (
        <AlertCircle size={11} />
      )}
      {label}
    </span>
  );
}

function Modal({ open, onContinue, onEnd }) {
  if (!open) return null;
  return (
    <div className="iq-modal-backdrop">
      <div className="iq-modal">
        <div className="iq-modal-icon">
          <AlertCircle size={32} color="#F59E0B" />
        </div>
        <h2 className="iq-modal-title">End this session?</h2>
        <p className="iq-modal-body">
          You'll receive a full performance report. This action cannot be
          undone.
        </p>
        <div className="iq-modal-actions">
          <button className="iq-btn iq-btn--ghost" onClick={onContinue}>
            Continue Interview
          </button>
          <button className="iq-btn iq-btn--danger" onClick={onEnd}>
            End &amp; View Report
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Report Page ──────────────────────────────────────────────────────────────

function ReportPage({ analytics, onRetake, onDashboard,   onDownload, }) {
  const overallAvg = parseFloat(avg(analytics.overall));
  const recommendation =
    overallAvg >= 8
      ? "You're well-prepared for software engineering interviews."
      : overallAvg >= 6
        ? "Good progress — keep polishing technical explanations and confidence."
        : "More preparation needed before your next interview.";

  const recColor =
    overallAvg >= 8 ? "#16A34A" : overallAvg >= 6 ? "#F59E0B" : "#DC2626";

  const uniqueStrengths = [...new Set(analytics.strengths)];
  const uniqueImprovements = [...new Set(analytics.improvements)];

  return (
    <div className="iq-report-page">
      <div className="iq-report-hero">
        <div className="iq-report-badge">
          <Award size={20} />
          <span>Session Complete</span>
        </div>
        <h1 className="iq-report-title">Performance Report</h1>
        <p className="iq-report-sub">
          {analytics.overall.length} question
          {analytics.overall.length !== 1 ? "s" : ""} · InterviewIQ AI
        </p>
      </div>

      <div className="iq-report-body">
        {/* Score strip */}
        <div className="iq-report-strip">
          {[
            {
              label: "Overall",
              val: avg(analytics.overall),
              icon: Star,
              color: "#2563EB",
            },
            {
              label: "Technical",
              val: avg(analytics.technical),
              icon: Code2,
              color: "#7C3AED",
            },
            {
              label: "Communication",
              val: avg(analytics.communication),
              icon: MessageSquare,
              color: "#0891B2",
            },
            {
              label: "Project",
              val: avg(analytics.project),
              icon: Layers,
              color: "#D97706",
            },
            {
              label: "Confidence",
              val: avg(analytics.confidence),
              icon: Shield,
              color: "#16A34A",
            },
          ].map(({ label, val, icon: Icon, color }) => (
            <div className="iq-report-score-card" key={label}>
              <div
                className="iq-report-score-ring"
                style={{
                  background: `conic-gradient(${color} ${(val / 10) * 360}deg, #E2E8F0 0deg)`,
                }}
              >
                <div className="iq-report-score-inner">
                  <span style={{ color }} className="iq-report-score-num">
                    {val}
                  </span>
                </div>
              </div>
              <div className="iq-report-score-icon" style={{ color }}>
                <Icon size={14} />
              </div>
              <span className="iq-report-score-label">{label}</span>
            </div>
          ))}
        </div>

        {/* Recommendation */}
        <div
          className="iq-rec-banner"
          style={{ borderColor: recColor, background: `${recColor}0D` }}
        >
          <Brain size={20} style={{ color: recColor, flexShrink: 0 }} />
          <div>
            <p className="iq-rec-eyebrow" style={{ color: recColor }}>
              AI Recommendation
            </p>
            <p className="iq-rec-text">{recommendation}</p>
          </div>
        </div>

        {/* Strengths & Improvements */}
        <div className="iq-report-two-col">
          <div className="iq-report-section">
            <h3 className="iq-report-section-title">
              <CheckCircle size={16} color="#16A34A" /> Key Strengths
            </h3>
            <div className="iq-chip-group">
              {uniqueStrengths.length ? (
                uniqueStrengths.map((s, i) => (
                  <Chip key={i} label={s} type="strength" />
                ))
              ) : (
                <span className="iq-empty-hint">No data yet</span>
              )}
            </div>
          </div>

          <div className="iq-report-section">
            <h3 className="iq-report-section-title">
              <TrendingUp size={16} color="#F59E0B" /> Areas to Improve
            </h3>
            <div className="iq-chip-group">
              {uniqueImprovements.length ? (
                uniqueImprovements.map((s, i) => (
                  <Chip key={i} label={s} type="improve" />
                ))
              ) : (
                <span className="iq-empty-hint">No data yet</span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="iq-report-actions">
          <button
            className="iq-btn iq-btn--ghost iq-btn--icon"
            onClick={onDownload}
          >
            <Download size={16} />
            Download PDF
          </button>
          <button
            className="iq-btn iq-btn--secondary iq-btn--icon"
            onClick={onRetake}
          >
            <RotateCcw size={16} /> Retake
          </button>
          <button
            className="iq-btn iq-btn--primary iq-btn--icon"
            onClick={onDashboard}
          >
            Dashboard <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Interview Component ─────────────────────────────────────────────────

export default function Interview() {
  const location = useLocation();
  const navigate = useNavigate();
  const interviewType = location.state?.interviewType || "technical";

  // ── State ──
  const [question, setQuestion] = useState("");
  const [questionNum, setQuestionNum] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [interviewEnded, setInterviewEnded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingQ, setIsLoadingQ] = useState(false);
  const [questionFade, setQuestionFade] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [analytics, setAnalytics] = useState({
    overall: [],
    technical: [],
    communication: [],
    project: [],
    confidence: [],
    strengths: [],
    improvements: [],
  });

  const timerRef = useRef(null);
  const textareaRef = useRef(null);

  // ── Timer ──
  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // ── Speech Recognition ──
  useEffect(() => {
    fetchQuestion();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const recog = new SR();
      recog.continuous = true;
      recog.interimResults = true;
      recog.lang = "en-US";
      recog.onresult = (e) => {
        let t = "";
        for (let i = 0; i < e.results.length; i++)
          t += e.results[i][0].transcript + " ";
        setAnswer(t);
      };
      recog.onerror = (e) => console.error(e.error);
      setRecognition(recog);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Fetch Question ──
  const fetchQuestion = async () => {
    setIsLoadingQ(true);
    setQuestionFade(false);
    try {
      const res = await fetch(
        `http://127.0.0.1:8000/question/${interviewType}`,
      );
      const data = await res.json();
      setTimeout(() => {
        setQuestion(data.question);
        setQuestionNum((n) => n + 1);
        setAnswer("");
        setFeedback(null);
        setQuestionFade(true);
      }, 200);
    } catch {
      alert("Failed to fetch question.");
    } finally {
      setIsLoadingQ(false);
    }
  };

  // ── Submit ──
  const submitAnswer = async () => {
    if (!answer.trim()) {
      textareaRef.current?.focus();
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer }),
      });
      const data = await res.json();
      setFeedback(data);
      setAnalytics((prev) => ({
        overall: [...prev.overall, data.overall_score],
        technical: [...prev.technical, data.technical_knowledge],
        communication: [...prev.communication, data.communication],
        project: [...prev.project, data.project_understanding],
        confidence: [...prev.confidence, data.confidence],
        strengths: [...prev.strengths, ...(data.strengths || [])],
        improvements: [...prev.improvements, ...(data.improvements || [])],
      }));
    } catch {
      alert("Evaluation failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextQuestion = () => {
    if (!feedback) return;
    fetchQuestion();
  };

  const startRecording = () => {
    if (!recognition) return alert("Speech recognition not supported.");
    recognition.start();
    setIsRecording(true);
  };

  const downloadReport = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/download-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          interview_type: interviewType,

          overall_score: Number(avg(analytics.overall)),

          technical_knowledge: Number(avg(analytics.technical)),

          communication: Number(avg(analytics.communication)),

          project_understanding: Number(avg(analytics.project)),

          confidence: Number(avg(analytics.confidence)),

          strengths: [...new Set(analytics.strengths)],

          improvements: [...new Set(analytics.improvements)],
        }),
      });

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = "Interview_Report.pdf";

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);

      alert("Failed to download report.");
    }
  };
  const stopRecording = () => {
    recognition?.stop();
    setIsRecording(false);
  };

  const typeBadgeColor = {
    technical: "#7C3AED",
    hr: "#0891B2",
    mixed: "#D97706",
  };

  const typeLabel = {
    technical: "Technical",
    hr: "HR",
    mixed: "Mixed",
  };

  // ── Report ──
  if (interviewEnded) {
    return (
      <>
        <style>{CSS}</style>
        <ReportPage
          analytics={analytics}
          onRetake={() => {
            setInterviewEnded(false);
            setAnalytics({
              overall: [],
              technical: [],
              communication: [],
              project: [],
              confidence: [],
              strengths: [],
              improvements: [],
            });
            setElapsed(0);
            fetchQuestion();
          }}
          onDashboard={() => navigate("/dashboard")}
          onDownload={downloadReport}
        />
      </>
    );
  }

  // ── Interview ──
  return (
    <>
      <style>{CSS}</style>

      {/* End Modal */}

      <Modal
        open={showModal}
        onContinue={() => setShowModal(false)}
        onEnd={async () => {
          setShowModal(false);

          try {
            await fetch("http://127.0.0.1:8000/save-interview", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                interview_type: interviewType,

                overall_score: Number(avg(analytics.overall)),

                technical_knowledge: Number(avg(analytics.technical)),

                communication: Number(avg(analytics.communication)),

                project_understanding: Number(avg(analytics.project)),

                confidence: Number(avg(analytics.confidence)),

                strengths: [...new Set(analytics.strengths)],

                improvements: [...new Set(analytics.improvements)],
              }),
            });
          } catch (error) {
            console.error("Failed to save interview:", error);
          }
          localStorage.setItem("refreshHistory", "true");
          setInterviewEnded(true);
        }}
      />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="iq-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Header ── */}
      <header className="iq-header">
        <div className="iq-header-inner">
          {/* Logo */}
          <div className="iq-logo">
            <div className="iq-logo-mark">
              <Brain size={18} color="#fff" />
            </div>
            <span className="iq-logo-text">
              Interview<strong>IQ</strong>
            </span>
          </div>

          {/* Center: type + timer */}
          <div className="iq-header-center">
            <span
              className="iq-type-badge"
              style={{
                background: `${typeBadgeColor[interviewType]}18`,
                color: typeBadgeColor[interviewType],
                borderColor: `${typeBadgeColor[interviewType]}30`,
              }}
            >
              {typeLabel[interviewType]} Interview
            </span>
            <div className="iq-timer">
              <Clock size={14} />
              {formatTime(elapsed)}
            </div>
          </div>

          {/* Right: stats + exit */}
          <div className="iq-header-right">
            <div className="iq-header-stat">
              <span className="iq-header-stat-val">
                {analytics.overall.length}
              </span>
              <span className="iq-header-stat-label">Questions</span>
            </div>
            <div className="iq-header-stat">
              <span
                className="iq-header-stat-val"
                style={{
                  color: scoreColor(parseFloat(avg(analytics.overall))),
                }}
              >
                {avg(analytics.overall)}
              </span>
              <span className="iq-header-stat-label">Avg Score</span>
            </div>
            <button
              className="iq-btn iq-btn--exit"
              onClick={() => setShowModal(true)}
            >
              <LogOut size={14} /> Exit
            </button>
            <button
              className="iq-sidebar-toggle"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle sidebar"
            >
              <Activity size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="iq-body">
        {/* ── Main Column ── */}
        <main className="iq-main">
          {/* Question Card */}
          <div className="iq-card iq-question-card">
            <div className="iq-question-meta">
              <span className="iq-q-num">Q{questionNum}</span>
              <span className="iq-ai-label">
                <Zap size={12} /> AI Interviewer
              </span>
              <span className="iq-difficulty-badge">Medium</span>
              <span className="iq-time-hint">
                <Clock size={11} /> ~3 min
              </span>
            </div>

            {isLoadingQ ? (
              <div className="iq-skeleton-lines">
                <div className="iq-skeleton iq-sk-long" />
                <div className="iq-skeleton iq-sk-med" />
                <div className="iq-skeleton iq-sk-short" />
              </div>
            ) : (
              <p
                className={`iq-question-text ${
                  questionFade ? "iq-fade-in" : "iq-fade-out"
                }`}
              >
                {question}
              </p>
            )}
          </div>

          {/* Answer Card */}
          <div className="iq-card iq-answer-card">
            <div className="iq-answer-header">
              <span className="iq-answer-label">
                <MessageSquare size={14} /> Your Answer
              </span>
              <span className="iq-char-count">
                {answer.length} chars
                {answer.length > 10 && (
                  <span className="iq-autosave">
                    <CheckCircle size={11} color="#16A34A" /> Saved
                  </span>
                )}
              </span>
            </div>

            <textarea
              ref={textareaRef}
              rows={6}
              className={`iq-textarea ${isRecording ? "iq-textarea--recording" : ""}`}
              placeholder="Type your answer as if you are speaking to the interviewer…"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              aria-label="Your answer"
            />

            {/* Voice Controls */}
            <div className="iq-voice-row">
              {!isRecording ? (
                <button
                  className="iq-btn iq-btn--voice"
                  onClick={startRecording}
                >
                  <Mic size={15} /> Start Recording
                </button>
              ) : (
                <button
                  className="iq-btn iq-btn--voice-active"
                  onClick={stopRecording}
                >
                  <div className="iq-mic-pulse" />
                  <MicOff size={15} /> Stop Recording
                </button>
              )}
              {isRecording && (
                <span className="iq-listening-label">
                  <span className="iq-blink" /> Listening…
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="iq-action-row">
              <button
                className="iq-btn iq-btn--primary"
                onClick={submitAnswer}
                disabled={isSubmitting || !answer.trim()}
              >
                {isSubmitting ? (
                  <span className="iq-spinner" />
                ) : (
                  <Send size={15} />
                )}
                {isSubmitting ? "Evaluating…" : "Submit Answer"}
              </button>

              <button
                className="iq-btn iq-btn--secondary"
                onClick={nextQuestion}
                disabled={!feedback}
                title={!feedback ? "Submit your answer first" : ""}
              >
                <SkipForward size={15} /> Next Question
              </button>

              <button
                className="iq-btn iq-btn--danger-soft"
                onClick={() => setShowModal(true)}
              >
                <XCircle size={15} /> End Interview
              </button>
            </div>
          </div>

          {/* Feedback Card */}
          {feedback && (
            <div className="iq-card iq-feedback-card iq-fade-in">
              <div className="iq-feedback-header">
                <div className="iq-feedback-title">
                  <Zap size={16} color="#2563EB" />
                  AI Feedback
                </div>
                <span
                  className="iq-score-pill"
                  style={{ background: scoreColor(feedback.overall_score) }}
                >
                  {scoreLabel(feedback.overall_score)}
                </span>
              </div>

              <div className="iq-kpi-grid">
                <KPICard
                  icon={Star}
                  label="Overall"
                  value={feedback.overall_score}
                  color="#2563EB"
                />
                <KPICard
                  icon={Code2}
                  label="Technical"
                  value={feedback.technical_knowledge}
                  color="#7C3AED"
                />
                <KPICard
                  icon={MessageSquare}
                  label="Communication"
                  value={feedback.communication}
                  color="#0891B2"
                />
                <KPICard
                  icon={Layers}
                  label="Project"
                  value={feedback.project_understanding}
                  color="#D97706"
                />
                <KPICard
                  icon={Shield}
                  label="Confidence"
                  value={feedback.confidence}
                  color="#16A34A"
                />
              </div>

              <div className="iq-chip-section">
                <div className="iq-chip-col">
                  <h4 className="iq-chip-heading">
                    <CheckCircle size={14} color="#16A34A" /> Strengths
                  </h4>
                  <div className="iq-chip-group">
                    {(feedback.strengths || []).map((s, i) => (
                      <Chip key={i} label={s} type="strength" />
                    ))}
                  </div>
                </div>
                <div className="iq-chip-col">
                  <h4 className="iq-chip-heading">
                    <TrendingUp size={14} color="#F59E0B" /> To Improve
                  </h4>
                  <div className="iq-chip-group">
                    {(feedback.improvements || []).map((s, i) => (
                      <Chip key={i} label={s} type="improve" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ── Sidebar ── */}
        <aside
          className={`iq-sidebar ${sidebarOpen ? "iq-sidebar--open" : ""}`}
        >
          <button
            className="iq-sidebar-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={16} />
          </button>

          {/* Progress */}
          <div className="iq-sidebar-section">
            <h3 className="iq-sidebar-heading">
              <BarChart2 size={14} /> Session Progress
            </h3>
            <div className="iq-sidebar-stats">
              {[
                {
                  label: "Questions",
                  val: analytics.overall.length,
                  icon: Target,
                  color: "#2563EB",
                },
                {
                  label: "Avg Score",
                  val: `${avg(analytics.overall)}/10`,
                  icon: Star,
                  color: scoreColor(parseFloat(avg(analytics.overall))),
                },
                {
                  label: "Technical",
                  val: `${avg(analytics.technical)}/10`,
                  icon: Code2,
                  color: "#7C3AED",
                },
                {
                  label: "Communication",
                  val: `${avg(analytics.communication)}/10`,
                  icon: MessageSquare,
                  color: "#0891B2",
                },
              ].map(({ label, val, icon: Icon, color }) => (
                <div className="iq-sidebar-stat-row" key={label}>
                  <div className="iq-sidebar-stat-icon" style={{ color }}>
                    <Icon size={13} />
                  </div>
                  <span className="iq-sidebar-stat-label">{label}</span>
                  <span className="iq-sidebar-stat-val" style={{ color }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="iq-sidebar-section">
            <h3 className="iq-sidebar-heading">
              <Brain size={14} /> AI Insights
            </h3>
            <div className="iq-insight-list">
              {analytics.overall.length === 0 ? (
                <p className="iq-empty-hint">
                  Insights appear after your first answer.
                </p>
              ) : (
                <>
                  {parseFloat(avg(analytics.technical)) >= 7 && (
                    <div className="iq-insight-item iq-insight--good">
                      <CheckCircle size={12} color="#16A34A" />
                      Strong technical depth detected.
                    </div>
                  )}
                  {parseFloat(avg(analytics.communication)) < 6 && (
                    <div className="iq-insight-item iq-insight--warn">
                      <AlertCircle size={12} color="#F59E0B" />
                      Try structuring answers using STAR.
                    </div>
                  )}
                  {parseFloat(avg(analytics.confidence)) >= 7 && (
                    <div className="iq-insight-item iq-insight--good">
                      <CheckCircle size={12} color="#16A34A" />
                      Confidence is above average.
                    </div>
                  )}
                  {parseFloat(avg(analytics.overall)) < 6 && (
                    <div className="iq-insight-item iq-insight--warn">
                      <AlertCircle size={12} color="#F59E0B" />
                      Provide more specific examples.
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Session Tips */}
          <div className="iq-sidebar-section">
            <h3 className="iq-sidebar-heading">
              <Lightbulb size={14} /> Session Tips
            </h3>
            <ul className="iq-tips-list">
              {[
                { icon: Eye, tip: "Maintain strong eye contact." },
                { icon: BookOpen, tip: "Use the STAR framework." },
                { icon: Brain, tip: "Think aloud — show your reasoning." },
                { icon: Activity, tip: "Speak at a measured pace." },
              ].map(({ icon: Icon, tip }) => (
                <li key={tip} className="iq-tip-item">
                  <Icon size={12} color="#2563EB" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const CSS = `
  /* ── Reset & base ── */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { background: #F8FAFC; color: #0F172A; font-family: 'Inter', system-ui, sans-serif; }

  /* ── Header ── */
  .iq-header {
    position: sticky; top: 0; z-index: 50;
    background: rgba(255,255,255,0.88);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid #E2E8F0;
    box-shadow: 0 1px 3px 0 rgba(0,0,0,0.06);
  }
  .iq-header-inner {
    max-width: 1400px; margin: 0 auto;
    padding: 0 24px; height: 60px;
    display: flex; align-items: center; gap: 20px;
  }

  /* Logo */
  .iq-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .iq-logo-mark {
    width: 32px; height: 32px; border-radius: 8px;
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .iq-logo-text { font-size: 15px; color: #0F172A; letter-spacing: -0.3px; }
  .iq-logo-text strong { color: #2563EB; }

  /* Center */
  .iq-header-center { display: flex; align-items: center; gap: 12px; margin: 0 auto; }
  .iq-type-badge {
    font-size: 11px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase;
    padding: 4px 10px; border-radius: 20px; border: 1px solid;
  }
  .iq-timer {
    display: flex; align-items: center; gap: 5px;
    font-size: 13px; font-weight: 600; color: #64748B;
    font-variant-numeric: tabular-nums; letter-spacing: 0.5px;
  }

  /* Right */
  .iq-header-right { display: flex; align-items: center; gap: 16px; margin-left: auto; }
  .iq-header-stat { display: flex; flex-direction: column; align-items: center; gap: 1px; }
  .iq-header-stat-val { font-size: 15px; font-weight: 700; color: #0F172A; line-height: 1; }
  .iq-header-stat-label { font-size: 10px; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.5px; }
  .iq-sidebar-toggle {
    display: none; background: none; border: none; cursor: pointer;
    color: #64748B; padding: 6px;
  }

  /* ── Body layout ── */
  .iq-body {
    max-width: 1400px; margin: 0 auto;
    padding: 28px 24px; display: flex; gap: 24px; align-items: flex-start;
  }
  .iq-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px; }

  /* ── Cards ── */
  .iq-card {
    background: #fff; border-radius: 14px;
    border: 1px solid #E2E8F0;
    box-shadow: 0 1px 4px 0 rgba(15,23,42,0.05);
    padding: 24px;
  }

  /* ── Question card ── */
  .iq-question-card { border-top: 3px solid #2563EB; }
  .iq-question-meta {
    display: flex; align-items: center; gap: 10px; margin-bottom: 16px; flex-wrap: wrap;
  }
  .iq-q-num {
    font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;
    color: #2563EB; background: #EFF6FF; padding: 3px 8px; border-radius: 6px;
  }
  .iq-ai-label {
    display: flex; align-items: center; gap: 4px;
    font-size: 11px; color: #64748B; font-weight: 500;
  }
  .iq-difficulty-badge {
    font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 6px;
    background: #FEF3C7; color: #D97706;
  }
  .iq-time-hint {
    display: flex; align-items: center; gap: 4px;
    font-size: 11px; color: #94A3B8;
  }
  .iq-question-text {
    font-size: 17px; line-height: 1.7; color: #1E293B; font-weight: 450;
  }

  /* Skeleton */
  .iq-skeleton-lines { display: flex; flex-direction: column; gap: 10px; }
  .iq-skeleton {
    background: linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%);
    background-size: 200% 100%;
    animation: iq-shimmer 1.4s infinite;
    border-radius: 6px; height: 18px;
  }
  .iq-sk-long { width: 100%; }
  .iq-sk-med { width: 75%; }
  .iq-sk-short { width: 45%; }
  @keyframes iq-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

  /* ── Answer card ── */
  .iq-answer-header {
    display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;
  }
  .iq-answer-label {
    display: flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 600; color: #475569;
  }
  .iq-char-count {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; color: #94A3B8; font-variant-numeric: tabular-nums;
  }
  .iq-autosave {
    display: flex; align-items: center; gap: 3px;
    font-size: 11px; color: #16A34A;
  }
  .iq-textarea {
    width: 100%; resize: vertical;
    border: 1.5px solid #E2E8F0;
    border-radius: 10px; padding: 14px;
    font-size: 14px; line-height: 1.65; color: #1E293B;
    outline: none; transition: border-color 0.2s, box-shadow 0.2s;
    font-family: inherit; background: #FAFBFC;
  }
  .iq-textarea:focus { border-color: #2563EB; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); background: #fff; }
  .iq-textarea--recording { border-color: #DC2626; box-shadow: 0 0 0 3px rgba(220,38,38,0.1); }

  /* Voice */
  .iq-voice-row { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
  .iq-listening-label {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 500; color: #DC2626;
  }
  .iq-blink {
    width: 7px; height: 7px; border-radius: 50%; background: #DC2626;
    animation: iq-blink 1s infinite;
  }
  @keyframes iq-blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
  .iq-mic-pulse {
    position: absolute; width: 100%; height: 100%; border-radius: inherit;
    background: rgba(220,38,38,0.2);
    animation: iq-pulse 1.2s infinite;
  }
  @keyframes iq-pulse { 0%{transform:scale(1);opacity:0.7} 70%{transform:scale(1.6);opacity:0} 100%{transform:scale(1.6);opacity:0} }

  /* Action row */
  .iq-action-row { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }

  /* ── Buttons ── */
  .iq-btn {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 600; border-radius: 8px;
    padding: 9px 16px; border: none; cursor: pointer;
    transition: all 0.15s ease; white-space: nowrap; position: relative;
    text-decoration: none;
  }
  .iq-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .iq-btn--primary {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    color: #fff; box-shadow: 0 2px 6px rgba(37,99,235,0.35);
  }
  .iq-btn--primary:hover:not(:disabled) {
    background: linear-gradient(135deg, #1e40af 0%, #1d4ed8 100%);
    box-shadow: 0 4px 12px rgba(37,99,235,0.45); transform: translateY(-1px);
  }
  .iq-btn--secondary {
    background: #EFF6FF; color: #2563EB; border: 1.5px solid #BFDBFE;
  }
  .iq-btn--secondary:hover:not(:disabled) { background: #DBEAFE; }
  .iq-btn--danger-soft {
    background: #FEF2F2; color: #DC2626; border: 1.5px solid #FECACA;
  }
  .iq-btn--danger-soft:hover { background: #FEE2E2; }
  .iq-btn--danger {
    background: #DC2626; color: #fff;
  }
  .iq-btn--danger:hover { background: #B91C1C; }
  .iq-btn--ghost {
    background: transparent; color: #64748B; border: 1.5px solid #E2E8F0;
  }
  .iq-btn--ghost:hover { background: #F8FAFC; }
  .iq-btn--exit {
    background: transparent; color: #DC2626; border: 1.5px solid #FECACA;
    font-size: 12px; padding: 6px 12px;
  }
  .iq-btn--exit:hover { background: #FEF2F2; }
  .iq-btn--voice {
    background: linear-gradient(135deg, #7C3AED, #6D28D9);
    color: #fff; box-shadow: 0 2px 6px rgba(109,40,217,0.3);
  }
  .iq-btn--voice:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(109,40,217,0.4); }
  .iq-btn--voice-active {
    background: #DC2626; color: #fff; overflow: hidden;
  }
  .iq-btn--icon { gap: 8px; }

  .iq-spinner {
    width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff; border-radius: 50%;
    animation: iq-spin 0.7s linear infinite;
  }
  @keyframes iq-spin { to{transform:rotate(360deg)} }

  /* ── Feedback card ── */
  .iq-feedback-card { border-top: 3px solid #16A34A; }
  .iq-feedback-header {
    display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;
  }
  .iq-feedback-title {
    display: flex; align-items: center; gap: 8px;
    font-size: 15px; font-weight: 700; color: #0F172A;
  }
  .iq-score-pill {
    font-size: 11px; font-weight: 700; color: #fff;
    padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px;
  }

  /* KPI grid */
  .iq-kpi-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 12px; margin-bottom: 20px;
  }
  .iq-kpi-card {
    background: #F8FAFC; border: 1px solid #E2E8F0;
    border-radius: 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px;
  }
  .iq-kpi-top { display: flex; align-items: center; gap: 8px; }
  .iq-kpi-icon {
    width: 28px; height: 28px; border-radius: 7px;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .iq-kpi-label { font-size: 11px; font-weight: 600; color: #64748B; }
  .iq-kpi-score { display: flex; align-items: baseline; gap: 2px; }
  .iq-kpi-num { font-size: 22px; font-weight: 800; line-height: 1; }
  .iq-kpi-denom { font-size: 13px; color: #94A3B8; font-weight: 500; }
  .iq-progress-track {
    height: 4px; background: #E2E8F0; border-radius: 2px; overflow: hidden;
  }
  .iq-progress-fill {
    height: 100%; border-radius: 2px;
    transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
  }

  /* Chip section */
  .iq-chip-section { display: flex; gap: 24px; flex-wrap: wrap; }
  .iq-chip-col { flex: 1; min-width: 200px; }
  .iq-chip-heading {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 700; color: #475569;
    text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;
  }
  .iq-chip-group { display: flex; flex-wrap: wrap; gap: 7px; }
  .iq-chip {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 11px; font-weight: 600; padding: 5px 10px; border-radius: 20px;
    border: 1px solid; cursor: default;
  }
  .iq-chip--strength {
    background: #F0FDF4; color: #16A34A; border-color: #BBF7D0;
  }
  .iq-chip--improve {
    background: #FFFBEB; color: #D97706; border-color: #FDE68A;
  }

  /* ── Sidebar ── */
  .iq-sidebar {
    width: 272px; flex-shrink: 0; position: sticky; top: 76px;
    display: flex; flex-direction: column; gap: 12px;
  }
  .iq-sidebar-close { display: none; }
  .iq-sidebar-section {
    background: #fff; border: 1px solid #E2E8F0; border-radius: 12px; padding: 18px;
  }
  .iq-sidebar-heading {
    display: flex; align-items: center; gap: 7px;
    font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px;
    color: #64748B; margin-bottom: 14px;
  }
  .iq-sidebar-stats { display: flex; flex-direction: column; gap: 10px; }
  .iq-sidebar-stat-row {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 10px; background: #F8FAFC; border-radius: 8px;
  }
  .iq-sidebar-stat-icon { width: 20px; display: flex; }
  .iq-sidebar-stat-label { font-size: 12px; color: #64748B; flex: 1; }
  .iq-sidebar-stat-val { font-size: 13px; font-weight: 700; }

  .iq-insight-list { display: flex; flex-direction: column; gap: 8px; }
  .iq-insight-item {
    display: flex; align-items: flex-start; gap: 7px;
    font-size: 12px; line-height: 1.5; padding: 8px 10px; border-radius: 8px; border: 1px solid;
  }
  .iq-insight--good { background: #F0FDF4; color: #166534; border-color: #BBF7D0; }
  .iq-insight--warn { background: #FFFBEB; color: #92400E; border-color: #FDE68A; }

  .iq-tips-list { list-style: none; display: flex; flex-direction: column; gap: 9px; }
  .iq-tip-item {
    display: flex; align-items: flex-start; gap: 8px;
    font-size: 12px; color: #475569; line-height: 1.5;
  }

  .iq-empty-hint { font-size: 12px; color: #94A3B8; font-style: italic; }

  /* ── Modal ── */
  .iq-modal-backdrop {
    position: fixed; inset: 0; z-index: 100;
    background: rgba(15,23,42,0.5); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  .iq-modal {
    background: #fff; border-radius: 16px; padding: 32px;
    max-width: 400px; width: 100%; text-align: center;
    box-shadow: 0 20px 60px rgba(15,23,42,0.2);
    animation: iq-pop 0.2s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes iq-pop { from{transform:scale(0.9);opacity:0} to{transform:scale(1);opacity:1} }
  .iq-modal-icon { margin-bottom: 16px; }
  .iq-modal-title { font-size: 20px; font-weight: 700; color: #0F172A; margin-bottom: 8px; }
  .iq-modal-body { font-size: 14px; color: #64748B; line-height: 1.6; margin-bottom: 24px; }
  .iq-modal-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }

  /* ── Report ── */
  .iq-report-page {
    min-height: 100vh; background: #F8FAFC;
  }
  .iq-report-hero {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    padding: 56px 24px 48px; text-align: center; color: #fff;
  }
  .iq-report-badge {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(255,255,255,0.15); color: #fff;
    font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 20px;
    margin-bottom: 16px; border: 1px solid rgba(255,255,255,0.25);
  }
  .iq-report-title { font-size: 36px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 8px; }
  .iq-report-sub { font-size: 15px; opacity: 0.7; }
  .iq-report-body { max-width: 900px; margin: -24px auto 0; padding: 0 24px 48px; }

  .iq-report-strip {
    display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;
    background: #fff; border-radius: 16px; padding: 28px;
    border: 1px solid #E2E8F0;
    box-shadow: 0 4px 20px rgba(15,23,42,0.08);
    margin-bottom: 20px;
  }
  .iq-report-score-card { display: flex; flex-direction: column; align-items: center; gap: 8px; flex: 1; min-width: 90px; }
  .iq-report-score-ring {
    width: 72px; height: 72px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .iq-report-score-inner {
    width: 56px; height: 56px; background: #fff; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .iq-report-score-num { font-size: 18px; font-weight: 800; }
  .iq-report-score-icon { display: flex; }
  .iq-report-score-label { font-size: 11px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.5px; }

  .iq-rec-banner {
    display: flex; align-items: flex-start; gap: 14px;
    border: 1.5px solid; border-radius: 12px; padding: 18px;
    margin-bottom: 20px;
  }
  .iq-rec-eyebrow { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
  .iq-rec-text { font-size: 14px; color: #1E293B; line-height: 1.6; }

  .iq-report-two-col { display: flex; gap: 20px; margin-bottom: 24px; flex-wrap: wrap; }
  .iq-report-section {
    flex: 1; min-width: 200px;
    background: #fff; border: 1px solid #E2E8F0;
    border-radius: 12px; padding: 20px;
  }
  .iq-report-section-title {
    display: flex; align-items: center; gap: 7px;
    font-size: 13px; font-weight: 700; color: #0F172A; margin-bottom: 12px;
  }
  .iq-report-actions { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }

  /* ── Animations ── */
  .iq-fade-in { animation: iq-fadein 0.35s ease forwards; }
  .iq-fade-out { opacity: 0; }
  @keyframes iq-fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .iq-sidebar {
      position: fixed; top: 0; right: -300px; height: 100vh; width: 280px;
      z-index: 80; transition: right 0.3s ease; overflow-y: auto;
      background: #fff; border-left: 1px solid #E2E8F0; padding: 20px; padding-top: 60px;
    }
    .iq-sidebar--open { right: 0; box-shadow: -8px 0 30px rgba(15,23,42,0.15); }
    .iq-sidebar-overlay {
      position: fixed; inset: 0; background: rgba(15,23,42,0.4); z-index: 79;
    }
    .iq-sidebar-close {
      display: flex; position: absolute; top: 16px; right: 16px;
      background: none; border: none; cursor: pointer; color: #64748B;
    }
    .iq-sidebar-toggle { display: flex; }
    .iq-header-stat { display: none; }
  }
  @media (max-width: 600px) {
    .iq-body { padding: 16px; }
    .iq-card { padding: 18px; }
    .iq-header-center { display: none; }
    .iq-question-text { font-size: 15px; }
    .iq-action-row { flex-direction: column; }
    .iq-kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .iq-report-title { font-size: 26px; }
    .iq-report-strip { gap: 16px; }
    .iq-chip-section { flex-direction: column; }
  }
`;
