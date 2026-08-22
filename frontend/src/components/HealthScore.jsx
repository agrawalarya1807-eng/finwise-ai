import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle,
  Info
} from 'lucide-react';

export default function HealthScore({ score = 58, status = "Needs Attention", breakdown, explanation }) {
  const [showBreakdown, setShowBreakdown] = useState(true);

  // Status badge styling
  const getStatusColor = (s) => {
    switch (s) {
      case "Excellent":
        return {
          bg: "bg-emerald-100 text-emerald-800 border-emerald-300",
          ring: "text-emerald-500",
          stroke: "#10b981",
          track: "#d1fae5"
        };
      case "Good":
        return {
          bg: "bg-teal-100 text-teal-800 border-teal-300",
          ring: "text-teal-500",
          stroke: "#14b8a6",
          track: "#ccfbf1"
        };
      case "Needs Attention":
        return {
          bg: "bg-amber-100 text-amber-900 border-amber-300",
          ring: "text-amber-500",
          stroke: "#f59e0b",
          track: "#fef3c7"
        };
      case "Critical":
      default:
        return {
          bg: "bg-rose-100 text-rose-900 border-rose-300",
          ring: "text-rose-500",
          stroke: "#ef4444",
          track: "#fee2e2"
        };
    }
  };

  const statusStyle = getStatusColor(status);

  // Circular gauge calculations
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const defaultBreakdown = breakdown || {
    savings: 13,
    debt: 22,
    emergency: 16,
    spending: 8,
    credit: 5
  };

  const pillars = [
    { name: "Debt Burden", score: defaultBreakdown.debt, max: 25, desc: "EMI & debt liabilities as % of income" },
    { name: "Emergency Buffer", score: defaultBreakdown.emergency, max: 20, desc: "Liquid reserves for unexpected events" },
    { name: "Savings Rate", score: defaultBreakdown.savings, max: 25, desc: "Monthly savings relative to income" },
    { name: "Spending Behaviour", score: defaultBreakdown.spending, max: 15, desc: "Essential vs lifestyle expense ratio" },
    { name: "Credit Utilization", score: defaultBreakdown.credit, max: 15, desc: "Credit card balance relative to credit limit" },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Diagnosis & Scoring
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
            Your Financial Health Score
          </h2>
        </div>

        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border uppercase tracking-wider ${statusStyle.bg}`}>
          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
          <span>{status}</span>
        </div>
      </div>

      {/* Score Circle & Summary Message */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8">
        
        {/* Radial Circle */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              {/* Background Track */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-slate-100"
                strokeWidth="12"
                fill="transparent"
              />
              {/* Progress Circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke={statusStyle.stroke}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Center Score Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                {score}
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                out of 100
              </span>
            </div>
          </div>
        </div>

        {/* Diagnostic Assessment Text */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h4 className="text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-600" />
              <span>Overall Diagnostic Summary</span>
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {explanation || "Your finances are stable in some areas, but high-cost debt and low savings flexibility are limiting your financial health."}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
            <span>0-44 Critical</span>
            <span>45-64 Needs Attention</span>
            <span>65-79 Good</span>
            <span>80-100 Excellent</span>
          </div>
          
          <div className="w-full h-2 rounded-full bg-slate-100 flex overflow-hidden">
            <div className="w-[44%] bg-rose-400" />
            <div className="w-[20%] bg-amber-400" />
            <div className="w-[15%] bg-teal-400" />
            <div className="w-[21%] bg-emerald-500" />
          </div>
        </div>

      </div>

      {/* Expandable Score Breakdown (Explainability) */}
      <div className="mt-4 pt-6 border-t border-slate-100">
        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="w-full flex items-center justify-between text-left group py-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
              Why is my score {score}? (Pillar Breakdown)
            </span>
            <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-semibold">
              Explainability
            </span>
          </div>
          {showBreakdown ? (
            <ChevronUp className="w-4 h-4 text-slate-500 group-hover:text-emerald-700 transition" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-emerald-700 transition" />
          )}
        </button>

        {showBreakdown && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 animate-fadeIn">
            {pillars.map((pillar, idx) => {
              const pct = Math.round((pillar.score / pillar.max) * 100);
              const isOpportunity = pct < 60;

              return (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl border transition ${
                    isOpportunity ? "bg-amber-50/40 border-amber-200" : "bg-slate-50/60 border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900">{pillar.name}</span>
                    <span className="text-xs font-extrabold text-slate-800">
                      {pillar.score} <span className="text-slate-400 font-medium">/ {pillar.max}</span>
                    </span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 leading-tight">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-xl p-3.5 mt-4">
          💡 <span className="font-bold">Key Takeaway:</span> Your largest opportunities to boost your score to 75+ are reducing revolving credit card utilization and stepping up your monthly savings rate.
        </p>

      </div>

    </div>
  );
}
