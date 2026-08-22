import React from 'react';
import { ShieldCheck, Sparkles, PieChart, Calculator, Bot, ArrowRight } from 'lucide-react';

export default function Navbar({ onStartAnalysis, hasAnalyzed, onReset }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={onReset}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 font-sans">FinWise</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-wider">AI</span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">Explainable Financial Intelligence</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#overview" className="hover:text-emerald-600 transition-colors">Overview</a>
            <a href="#insights" className="hover:text-emerald-600 transition-colors">Insights</a>
            <a href="#debt-plan" className="hover:text-emerald-600 transition-colors">Debt Plan</a>
            <a href="#simulator" className="hover:text-emerald-600 transition-colors">Simulator</a>
            <a href="#ai-advisor" className="hover:text-emerald-600 transition-colors flex items-center gap-1.5 text-slate-700 font-semibold">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              AI Advisor
            </a>
          </nav>

          {/* Action CTA */}
          <div className="flex items-center gap-3">
            {hasAnalyzed ? (
              <button
                onClick={onReset}
                className="text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
              >
                New Profile
              </button>
            ) : null}

            <button
              onClick={onStartAnalysis}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-xl shadow-sm hover:shadow-emerald-500/20 hover:shadow-md transition-all active:scale-95"
            >
              <span>{hasAnalyzed ? "Re-Analyze" : "Check My Financial Health"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
