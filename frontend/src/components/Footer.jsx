import { Link } from "react-router-dom";
import { Brain } from "lucide-react";

/**
 * Footer — InterviewIQ AI
 *
 * Minimal, professional. Matches the deep-blue / off-white brand palette.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">

        {/* Brand mark */}
        <div className="flex items-center gap-2 text-[#64748B]">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center">
            <Brain className="w-3 h-3 text-white" />
          </div>
          <span className="text-xs">
            © {year}{" "}
            <span className="font-medium text-[#0F172A]">InterviewIQ AI</span>.
            All rights reserved.
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-5" aria-label="Footer navigation">
          {[
            { label: "Privacy", to: "/privacy" },
            { label: "Terms", to: "/terms" },
            { label: "Support", to: "/support" },
          ].map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-xs text-[#64748B] hover:text-[#1E3A8A] transition-colors duration-150"
            >
              {label}
            </Link>
          ))}
        </nav>

      </div>
    </footer>
  );
}