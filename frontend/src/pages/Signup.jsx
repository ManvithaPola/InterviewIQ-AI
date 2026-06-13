import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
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
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password": "Password should be at least 6 characters.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "auth/operation-not-allowed": "Email/password sign-up is not enabled.",
};

const features = [
  { icon: FileText, label: "Resume-aware interviews", color: "text-blue-300" },
  { icon: Mic, label: "Voice-enabled practice", color: "text-indigo-300" },
  { icon: BarChart3, label: "Detailed AI analytics", color: "text-sky-300" },
  { icon: Brain, label: "HR & technical preparation", color: "text-blue-200" },
];

const getPasswordStrength = (pw) => {
  if (!pw) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "Weak", color: "bg-red-500" },
    { label: "Fair", color: "bg-amber-500" },
    { label: "Good", color: "bg-yellow-400" },
    { label: "Strong", color: "bg-emerald-500" },
    { label: "Very strong", color: "bg-emerald-600" },
  ];
  return { score, ...map[score] };
};

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({});

  const validate = {
    name: (v) => (v.trim().length >= 2 ? "" : "Full name must be at least 2 characters."),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.",
    password: (v) => (v.length >= 6 ? "" : "Password must be at least 6 characters."),
    confirm: (v) =>
      v === form.password ? "" : "Passwords do not match.",
  };

  const errors = Object.fromEntries(
    Object.entries(validate).map(([k, fn]) => [k, touched[k] ? fn(form[k]) : ""])
  );

  const isFormValid = Object.entries(validate).every(([k, fn]) => !fn(form[k]));
  const strength = getPasswordStrength(form.password);

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const blur = (key) => setTouched((t) => ({ ...t, [key]: true }));

  const handleSignup = async () => {
    setTouched({ name: true, email: true, password: true, confirm: true });
    if (!isFormValid) return;
    setLoading(true);
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, form.email, form.password);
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
    if (e.key === "Enter") handleSignup();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans">
      {/* ── Header ── */}
      <Header />

      {/* ── Main ── */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left Branding */}
        <div className="hidden lg:flex w-[48%] relative flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1d4ed8] px-12 py-14">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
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

          {/* Stats strip */}
          <div className="relative z-10">
            <div className="bg-white/8 border border-white/15 rounded-2xl p-5 backdrop-blur">
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { num: "50K+", sub: "Users prepared" },
                  { num: "98%", sub: "Satisfaction rate" },
                  { num: "3×", sub: "Offer rate boost" },
                ].map(({ num, sub }) => (
                  <div key={sub}>
                    <div className="text-white font-bold text-xl">{num}</div>
                    <div className="text-blue-300/80 text-xs mt-0.5">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="flex flex-1 items-center justify-center px-4 sm:px-8 py-10">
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
              <div className="mb-7">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight mb-1.5">
                  Create your account
                </h2>
                <p className="text-[#64748B] text-sm">
                  Start your AI-powered interview prep journey today.
                </p>
              </div>

              {/* Global error */}
              {error && (
                <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              {/* Full Name */}
              <div className="mb-4">
                <label htmlFor="name" className="block text-xs font-semibold text-[#0F172A] uppercase tracking-wide mb-2">
                  Full name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-label="Full name"
                    aria-invalid={!!errors.name}
                    value={form.name}
                    onChange={(e) => setField("name", e.target.value)}
                    onBlur={() => blur("name")}
                    onKeyDown={handleKeyDown}
                    placeholder="Jane Smith"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder-slate-400 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-150 ${
                      errors.name ? "border-red-400" : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                </div>
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="mb-4">
                <label htmlFor="email" className="block text-xs font-semibold text-[#0F172A] uppercase tracking-wide mb-2">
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
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    onBlur={() => blur("email")}
                    onKeyDown={handleKeyDown}
                    placeholder="you@company.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder-slate-400 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-150 ${
                      errors.email ? "border-red-400" : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                </div>
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              {/* Password */}
              <div className="mb-2">
                <label htmlFor="password" className="block text-xs font-semibold text-[#0F172A] uppercase tracking-wide mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    aria-label="Password"
                    aria-invalid={!!errors.password}
                    value={form.password}
                    onChange={(e) => setField("password", e.target.value)}
                    onBlur={() => blur("password")}
                    onKeyDown={handleKeyDown}
                    placeholder="Min. 6 characters"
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
                {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
              </div>

              {/* Password strength */}
              {form.password && (
                <div className="mb-4">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          i < strength.score ? strength.color : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    Strength:{" "}
                    <span
                      className={
                        strength.score <= 1
                          ? "text-red-500"
                          : strength.score === 2
                          ? "text-amber-500"
                          : "text-emerald-600"
                      }
                    >
                      {strength.label}
                    </span>
                  </p>
                </div>
              )}

              {/* Confirm Password */}
              <div className="mb-6">
                <label htmlFor="confirm" className="block text-xs font-semibold text-[#0F172A] uppercase tracking-wide mb-2">
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    autoComplete="new-password"
                    aria-label="Confirm password"
                    aria-invalid={!!errors.confirm}
                    value={form.confirm}
                    onChange={(e) => setField("confirm", e.target.value)}
                    onBlur={() => blur("confirm")}
                    onKeyDown={handleKeyDown}
                    placeholder="Re-enter password"
                    className={`w-full pl-10 pr-11 py-3 rounded-xl border text-sm text-[#0F172A] placeholder-slate-400 bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all duration-150 ${
                      errors.confirm ? "border-red-400" : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                    onClick={() => setShowConfirm((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirm && <p className="mt-1.5 text-xs text-red-600">{errors.confirm}</p>}
                {!errors.confirm && form.confirm && form.confirm === form.password && (
                  <p className="mt-1.5 text-xs text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Passwords match
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                onClick={handleSignup}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] hover:from-[#1e40af] hover:to-[#1d4ed8] text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-900/20 hover:shadow-lg hover:shadow-blue-900/25 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:ring-offset-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white/80" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="mt-5 text-center text-xs text-[#64748B] leading-relaxed">
                By creating an account you agree to our{" "}
                <Link to="/terms" className="text-[#2563EB] hover:underline">Terms of Service</Link>{" "}
                and{" "}
                <Link to="/privacy" className="text-[#2563EB] hover:underline">Privacy Policy</Link>.
              </p>

              <p className="mt-4 text-center text-sm text-[#64748B]">
                Already have an account?{" "}
                <Link to="/login" className="text-[#2563EB] font-semibold hover:text-[#1E3A8A] transition-colors">
                  Sign in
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