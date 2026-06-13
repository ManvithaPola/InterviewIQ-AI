import { Link } from "react-router-dom";
import { Brain, Shield } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center shadow group-hover:shadow-md transition-all">
            <Brain className="w-5 h-5 text-white" />
          </div>

          <div>
            <h1 className="text-[#0F172A] font-bold text-lg leading-none">
              InterviewIQ{" "}
              <span className="text-[#2563EB]">AI</span>
            </h1>

            <p className="text-[11px] text-[#64748B] hidden sm:block">
              Practice Smarter. Interview Better.
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-4">

          <Link
            to="/"
            className="text-[#64748B] hover:text-[#1E3A8A] font-medium transition-colors"
          >
            Home
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-[#64748B] text-sm">
            <Shield className="w-4 h-4" />
            <span>Enterprise-grade security</span>
          </div>

        </div>

      </div>
    </header>
  );
}