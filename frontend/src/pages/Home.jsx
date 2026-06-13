import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FileText,
  Mic,
  Code2,
  Users,
  Sparkles,
  BarChart3,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Play,
  Star,
  Radio,
} from "lucide-react";

/* ---------------------------------------------------------
   Design tokens
   Primary   #1E3A8A   Secondary #2563EB
   Background #F8FAFC  Surface   #FFFFFF
   Text      #0F172A   Muted     #64748B
   Success   #16A34A   Warning   #F59E0B   Error #DC2626

   Display    Plus Jakarta Sans  (headings, signature numerals)
   Body       Inter              (paragraphs, UI)
   Utility    JetBrains Mono     (scores, data, labels)
--------------------------------------------------------- */

/* ---------------------------------------------------------
   Signature element: Radial competency gauge.
   Animates from 0 to its target value on mount — used in the
   "Live Session" console and the dashboard preview to make
   the AI's scoring feel like a live, ticking instrument.
--------------------------------------------------------- */
function RadialGauge({ value, label, color = "#2563EB", size = 92 }) {
  const [display, setDisplay] = useState(0);
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1100;
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  const offset = circumference - (display / 10) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          dominantBaseline="central"
          transform={`rotate(90 ${size / 2} ${size / 2})`}
          className="font-mono"
          fontSize="18"
          fontWeight="700"
          fill="#0F172A"
        >
          {display}
        </text>
      </svg>
      <span className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
        {label}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------
   Signature element: ambient voice waveform.
   Staggered CSS animation suggests an active, listening AI.
--------------------------------------------------------- */
function Waveform() {
  const heights = [14, 26, 18, 34, 22, 38, 16, 28, 20, 32, 14, 24, 30, 18, 12];
  return (
    <div className="flex items-end gap-[3px] h-10">
      {heights.map((h, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-[#2563EB]"
          style={{
            height: `${h}px`,
            animation: `iq-wave 1.4s ease-in-out ${i * 0.07}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Home() {
  const features = [
    {
      icon: FileText,
      title: "Resume-aware questions",
      desc: "Every question is generated from your actual projects, stack, and experience — not a generic question bank.",
    },
    {
      icon: Mic,
      title: "Voice-led interviews",
      desc: "Speak your answers naturally. InterviewIQ listens, transcribes, and evaluates tone, pace, and clarity.",
    },
    {
      icon: Code2,
      title: "Technical rounds",
      desc: "Live coding and system-design discussions calibrated to the role and seniority you're targeting.",
    },
    {
      icon: Users,
      title: "Behavioral & HR rounds",
      desc: "Structured practice for communication, leadership, and culture-fit questions recruiters actually ask.",
    },
    {
      icon: Sparkles,
      title: "Retrieval-grounded AI",
      desc: "A retrieval layer pulls from real interview question sets, keeping every session fresh and relevant.",
    },
    {
      icon: BarChart3,
      title: "Readiness analytics",
      desc: "Track technical, communication, and confidence scores across sessions to see exactly where you stand.",
    },
  ];

  const steps = [
    {
      title: "Upload your resume",
      desc: "Parsed in seconds to build your personal question profile.",
    },
    {
      title: "Choose your round",
      desc: "Technical, HR, or a full-loop mock — pick what you need to practice.",
    },
    {
      title: "Answer by voice",
      desc: "Respond naturally while the AI follows up like a real interviewer.",
    },
    {
      title: "Get scored feedback",
      desc: "Instant breakdown across technical depth, communication, and confidence.",
    },
    {
      title: "Track your readiness",
      desc: "Watch your scores trend upward across every practice session.",
    },
  ];

  const comparison = [
    { label: "Personalized to your resume", us: true, them: false },
    { label: "Available 24/7, no scheduling", us: true, them: false },
    { label: "Voice-based mock interviews", us: true, them: false },
    { label: "Instant, structured scoring", us: true, them: false },
    { label: "Repeat unlimited sessions", us: true, them: false },
    { label: "Generic question banks only", us: false, them: true },
  ];

  const testimonials = [
    {
      quote:
        "The technical round pulled questions straight from a project on my resume. It felt closer to my actual interview than any prep platform I'd tried.",
      name: "Ananya Rao",
      role: "SDE-2 candidate",
      company: "Placed at a Series C startup",
    },
    {
      quote:
        "I used the voice interviews every evening for two weeks. My confidence score went from 6.1 to 8.7 — and that tracked exactly with how I felt walking into the real thing.",
      name: "Marcus Chen",
      role: "New grad, CS",
      company: "Placed at a fintech firm",
    },
    {
      quote:
        "The HR round feedback on my communication pace was something no friend or mentor had ever pointed out. Small fix, huge difference.",
      name: "Priya Nair",
      role: "Product analyst candidate",
      company: "Placed at an enterprise SaaS company",
    },
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen text-[#0F172A] font-[Inter]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

        .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes iq-wave {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        @keyframes iq-pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes iq-rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .iq-rise { animation: iq-rise 0.6s ease-out both; }
      `}</style>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#1E3A8A] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              InterviewIQ <span className="text-[#2563EB]">AI</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#64748B]">
            <a href="#features" className="hover:text-[#0F172A] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#0F172A] transition-colors">
              How it works
            </a>
            <a href="#why-us" className="hover:text-[#0F172A] transition-colors">
              Why InterviewIQ
            </a>
            <a href="#reviews" className="hover:text-[#0F172A] transition-colors">
              Reviews
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-semibold text-[#1E3A8A] px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="text-sm font-semibold bg-[#1E3A8A] text-white px-5 py-2.5 rounded-lg hover:bg-[#2563EB] transition-colors shadow-sm shadow-blue-900/20"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="iq-rise">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#1E3A8A] text-xs font-mono font-medium uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
            <Radio className="w-3.5 h-3.5" />
            AI Interview Engine — Live
          </div>

          <h1 className="font-display text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6">
            Walk in already
            <br />
            knowing the
            <br />
            <span className="text-[#2563EB]">outcome.</span>
          </h1>

          <p className="text-lg text-[#64748B] mb-9 max-w-md leading-relaxed">
            InterviewIQ AI runs resume-aware mock interviews — technical and
            HR — over voice, then scores every response so you know exactly
            what to fix before the real thing.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              to="/signup"
              className="group bg-[#1E3A8A] text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-[#2563EB] transition-colors flex items-center gap-2 shadow-lg shadow-blue-900/15"
            >
              Start free practice
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button className="bg-white border border-slate-200 text-[#0F172A] px-6 py-3.5 rounded-lg font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors flex items-center gap-2">
              <Play className="w-4 h-4" />
              Watch demo
            </button>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#64748B]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              Resume-aware questions
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              Voice interviews
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              Instant analytics
            </span>
          </div>
        </div>

        {/* Live session console — signature element */}
        <div className="iq-rise" style={{ animationDelay: "0.1s" }}>
          <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
            <div className="bg-[#1E3A8A] px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <span
                  className="w-2 h-2 rounded-full bg-[#DC2626]"
                  style={{ animation: "iq-pulse-dot 1.6s ease-in-out infinite" }}
                />
                Live session — Technical round
              </div>
              <span className="font-mono text-xs text-blue-200">04:12</span>
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    AI
                  </div>
                  <p className="text-[#0F172A] leading-relaxed pt-1">
                    Your resume mentions a caching layer you built for the
                    checkout service — walk me through how you decided on the
                    eviction policy.
                  </p>
                </div>
                <div className="flex gap-3 justify-end">
                  <p className="text-[#64748B] leading-relaxed pt-1 text-right">
                    Sure — we started with LRU, but request patterns were
                    bursty, so I profiled and moved to an LFU variant with a
                    short TTL fallback...
                  </p>
                  <div className="w-7 h-7 rounded-full bg-slate-200 text-[#0F172A] flex items-center justify-center text-xs font-bold flex-shrink-0">
                    You
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
                <span className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                  Listening
                </span>
                <Waveform />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                <RadialGauge value={9} label="Technical" color="#2563EB" />
                <RadialGauge value={8} label="Comms" color="#16A34A" />
                <RadialGauge value={8} label="Confidence" color="#F59E0B" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard illustration */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 p-8 lg:p-10 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2">
              Your dashboard
            </p>
            <h3 className="font-display text-2xl font-bold mb-3">
              Readiness, at a glance
            </h3>
            <p className="text-[#64748B] text-sm leading-relaxed mb-6">
              Every session feeds your readiness score — so you always know
              if you're ready to schedule the real interview, or need one
              more round.
            </p>
            <div className="flex items-center gap-6">
              <RadialGauge value={9} label="Readiness" color="#1E3A8A" size={104} />
              <div>
                <p className="font-display text-3xl font-extrabold">86%</p>
                <p className="text-sm text-[#64748B]">up from 61% last week</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-4">
                Score trend — last 6 sessions
              </p>
              <div className="flex items-end gap-3 h-32">
                {[42, 55, 51, 68, 74, 86].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex items-end h-24">
                      <div
                        className="w-full rounded-md bg-[#2563EB]"
                        style={{
                          height: `${val}%`,
                          opacity: 0.35 + (i / 5) * 0.65,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-[#64748B]">
                      S{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-4">
                Recent sessions
              </p>
              <div className="space-y-3">
                {[
                  { name: "Backend technical — Round 2", score: "8.9", tag: "Technical" },
                  { name: "Behavioral — Leadership", score: "8.2", tag: "HR" },
                  { name: "System design — Live coding", score: "9.1", tag: "Technical" },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center justify-between bg-white rounded-lg px-4 py-3 border border-slate-100"
                  >
                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-[#64748B] font-mono uppercase tracking-wide">
                        {s.tag}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-[#16A34A]">
                      {s.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-wider text-[#2563EB] mb-3">
            Platform
          </p>
          <h2 className="font-display text-4xl font-bold mb-4">
            Everything an interview round actually needs
          </h2>
          <p className="text-[#64748B] text-lg">
            Built to simulate the rounds you'll actually face — not a static
            quiz.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-[#1E3A8A]" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {f.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-24 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-mono uppercase tracking-wider text-[#2563EB] mb-3">
              Process
            </p>
            <h2 className="font-display text-4xl font-bold">
              From resume to ready in five steps
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-8 relative">
            <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-slate-200" />
            {steps.map((step, index) => (
              <div key={step.title} className="relative text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#1E3A8A] text-white flex items-center justify-center font-display font-bold text-lg mb-5 relative z-10 ring-4 ring-white">
                  {index + 1}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why InterviewIQ AI */}
      <section id="why-us" className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-mono uppercase tracking-wider text-[#2563EB] mb-3">
            Comparison
          </p>
          <h2 className="font-display text-4xl font-bold mb-4">
            Why InterviewIQ AI over generic prep
          </h2>
          <p className="text-[#64748B] text-lg">
            Question banks and PDFs don't talk back. An interview should feel
            like one.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-100 text-sm font-display font-bold">
            <div className="px-6 py-4 text-[#64748B]">Capability</div>
            <div className="px-6 py-4 text-center text-[#1E3A8A]">
              InterviewIQ AI
            </div>
            <div className="px-6 py-4 text-center text-[#64748B]">
              Generic prep
            </div>
          </div>
          {comparison.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 text-sm ${
                i !== comparison.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <div className="px-6 py-4 font-medium">{row.label}</div>
              <div className="px-6 py-4 flex justify-center">
                {row.us ? (
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#DC2626]" />
                )}
              </div>
              <div className="px-6 py-4 flex justify-center">
                {row.them ? (
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#DC2626]" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="bg-white py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-mono uppercase tracking-wider text-[#2563EB] mb-3">
              Outcomes
            </p>
            <h2 className="font-display text-4xl font-bold">
              Candidates who practiced their way in
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-[#F8FAFC] rounded-2xl p-7 border border-slate-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>
                <p className="text-[#0F172A] text-sm leading-relaxed mb-6">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-[#64748B]">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-[#1E3A8A] rounded-3xl px-8 py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/30 to-transparent" />
          <div className="relative max-w-2xl mx-auto">
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-white mb-5 tracking-tight">
              Your next interview starts here
            </h2>
            <p className="text-blue-100 text-lg mb-9">
              Upload your resume and run your first AI mock interview in
              under five minutes — free.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="bg-white text-[#1E3A8A] px-7 py-3.5 rounded-lg font-semibold hover:bg-slate-100 transition-colors flex items-center gap-2"
              >
                Get started free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="border border-white/30 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Log in
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#1E3A8A] flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-display font-bold">
                InterviewIQ <span className="text-[#2563EB]">AI</span>
              </span>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed">
              AI-powered mock interviews for technical and HR rounds —
              personalized to your resume.
            </p>
          </div>

          <div>
            <p className="font-display font-semibold text-sm mb-4">Product</p>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#features" className="hover:text-[#0F172A]">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[#0F172A]">How it works</a></li>
              <li><a href="#why-us" className="hover:text-[#0F172A]">Why InterviewIQ</a></li>
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-sm mb-4">Company</p>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#" className="hover:text-[#0F172A]">About</a></li>
              <li><a href="#" className="hover:text-[#0F172A]">Careers</a></li>
              <li><a href="#" className="hover:text-[#0F172A]">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-sm mb-4">Legal</p>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><a href="#" className="hover:text-[#0F172A]">Privacy policy</a></li>
              <li><a href="#" className="hover:text-[#0F172A]">Terms of service</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-100 text-center text-sm text-[#64748B] font-mono">
          © 2026 InterviewIQ AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;