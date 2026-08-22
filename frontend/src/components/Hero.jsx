import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  Flame, 
  Sliders, 
  Sparkles,
  Zap
} from 'lucide-react';

export default function Hero({ onAnalyzeClick, onDemoClick, onScrollToFeatures }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 border-b border-slate-100">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-emerald-100/40 via-teal-50/30 to-sky-100/40 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tagline */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI-Powered Financial Health & Debt Management</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
            Your money has a story. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              FinWise helps you understand it.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Analyze your financial health, uncover hidden risks, optimize expensive debt, and see how today's financial choices can shape tomorrow.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onAnalyzeClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 transition-all active:scale-95 text-sm sm:text-base"
            >
              <span>Analyze My Finances</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onDemoClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-emerald-700 font-semibold px-6 py-3.5 rounded-xl border border-emerald-200 shadow-sm hover:border-emerald-300 transition-all active:scale-95 text-sm sm:text-base"
            >
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>Use Demo Profile (Riya)</span>
            </button>
          </div>

          {/* Quick Pillars */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>100% Transparent Math</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>ML Risk Forecasting</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>RAG-Grounded AI Coach</span>
            </div>
          </div>
        </div>

        {/* 4 Feature Value Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-finwise hover:shadow-finwise-hover transition-all group">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Financial Health Score</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              One clear, transparent picture of your financial wellbeing scored across 5 verified pillars.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-finwise hover:shadow-finwise-hover transition-all group">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Smart Debt Optimizer</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Pay expensive high-APR liabilities strategically using the mathematically proven Avalanche method.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-finwise hover:shadow-finwise-hover transition-all group">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">What-If Simulator</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Test lifestyle spending tweaks and extra repayments before making real-world financial commitments.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-finwise hover:shadow-finwise-hover transition-all group">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">AI Financial Coach</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ask personalized questions grounded strictly in your verified financial metrics and domain guidance.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
