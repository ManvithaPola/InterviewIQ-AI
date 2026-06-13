import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Brain,
  Mic,
  BarChart3,
  FileText,
  ArrowRight,
  Sparkles,
  Shield,
  CheckCircle2,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
const FIREBASE_ERROR_MESSAGES = {
  "auth/user-not-found": "No account found with this email address.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-disabled": "This account has been disabled. Contact support.",
  "auth/too-many-requests": "Too many failed attempts. Please try again later.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "auth/invalid-credential": "Invalid email or password. Please try again.",
};

const features = [
  { icon: FileText, label: "Resume-aware interviews", color: "text-blue-300" },
  { icon: Mic, label: "Voice-enabled practice", color: "text-indigo-300" },
  { icon: BarChart3, label: "Detailed AI analytics", color: "text-sky-300" },
  { icon: Brain, label: "HR & technical preparation", color: "text-blue-200" },
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({});

  const validateEmail = (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? "" : "Enter a valid email address.";
  const validatePassword = (val) =>
    val.length >= 6 ? "" : "Password must be at least 6 characters.";

  const errors = {
    email: touched.email ? validateEmail(email) : "",
    password: touched.password ? validatePassword(password) : "",
  };

  const isFormValid =
    !validateEmail(email) && !validatePassword(password);

  const handleLogin = async () => {
    setTouched({ email: true, password: true });
    if (!isFormValid) return;
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        FIREBASE_ERROR_MESSAGES[err.code] ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans">
      {/* ── Header ── */}
      <Header />

      {/* ── Main ── */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left Branding */}
        <div className="hidden lg:flex w-[48%] relative flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1d4ed8] px-12 py-14">
          {/* Subtle grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* Glowing orbs */}
          <div className="absolute top-20 right-10 w-64 h-64 bg-[#2563EB] opacity-20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-24 left-0 w-80 h-80 bg-indigo-600 opacity-15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center shadow-lg">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold text-xl tracking-tight">
                InterviewIQ <span className="text-blue-300">AI</span>
              </span>
            </div>

            <div className="mb-10">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 mb-6 backdrop-blur">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                <span className="text-blue-200 text-xs font-medium">AI-Powered Interview Prep</span>
              </div>
              <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
                Practice Smarter.<br />
                <span className="bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
                  Interview Better.
                </span>
              </h1>
              <p className="text-blue-100/80 text-base leading-relaxed max-w-sm">
                Prepare for technical and HR interviews using personalized AI-powered mock interviews tailored to your resume.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-12">
              {features.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 bg-white/8 border border-white/10 rounded-xl px-4 py-3 backdrop-blur hover:bg-white/12 transition-colors duration-200"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <span className="text-blue-50 text-sm font-medium">{label}</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-400 ml-auto opacity-80" />
                </div>
              ))}
            </div>
          </div>

          {/* Abstract AI visual */}
          <div className="relative z-10">
            <div className="bg-white/8 border border-white/15 rounded-2xl p-5 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-blue-200 text-xs">Live mock session active</span>
              </div>
              <div className="space-y-2.5">
                {["Analyzing your answer...", "Generating feedback report", "Score: 87/100 — Strong response"].map(
                  (line, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div
                        className={`h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400`}
                        style={{ width: `${[65, 45, 80][i]}%`, opacity: 0.7 + i * 0.1 }}
                      />
                      <span className="text-blue-300/70 text-xs">{line}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="flex flex-1 items-center justify-center px-4 sm:px-8 py-12">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <div className="flex justify-center mb-8 lg:hidden">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center shadow-lg">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="text-[#0F172A] font-bold text-xl">
                  InterviewIQ <span className="text-[#2563EB]">AI</span>
                </span>
              </div>
            </div>

            {/* Card */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8 sm:p-10">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight mb-1.5">
                  Welcome back
                </h2>
                <p className="text-[#64748B] text-sm">
                  Sign in to continue your interview prep journey.
                </p>
              </div>

              {/* Global error */}
              {error && (
                <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              {/* Email */}
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[#0F172A] uppercase tracking-wide mb-2"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-label="Email address"
                    aria-invalid={!!errors.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    onKeyDown={handleKeyDown}
                    placeholder="you@company.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder-slate-400 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-150 ${
                      errors.email ? "border-red-400" : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold text-[#0F172A] uppercase tracking-wide"
                  >
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#2563EB] hover:text-[#1E3A8A] font-medium transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    aria-label="Password"
                    aria-invalid={!!errors.password}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                    onKeyDown={handleKeyDown}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-11 py-3 rounded-xl border text-sm text-[#0F172A] placeholder-slate-400 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-150 ${
                      errors.password ? "border-red-400" : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
                )}
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2.5 mb-6">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={rememberMe}
                  onClick={() => setRememberMe((v) => !v)}
                  className={`w-4.5 h-4.5 w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 ${
                    rememberMe
                      ? "bg-[#2563EB] border-[#2563EB]"
                      : "bg-white border-slate-300 hover:border-slate-400"
                  }`}
                >
                  {rememberMe && (
                    <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <span className="text-sm text-[#64748B]">Keep me signed in</span>
              </div>

              {/* Submit */}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] hover:from-[#1e40af] hover:to-[#1d4ed8] text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-900/20 hover:shadow-lg hover:shadow-blue-900/25 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:ring-offset-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white/80" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="mt-6 text-center text-sm text-[#64748B]">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-[#2563EB] font-semibold hover:text-[#1E3A8A] transition-colors"
                >
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}