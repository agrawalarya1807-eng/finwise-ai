import React, { useState } from 'react';
import { 
  AlertCircle, 
  AlertTriangle, 
  CheckCircle2, 
  Flame, 
  CreditCard, 
  PiggyBank, 
  TrendingDown, 
  ChevronDown, 
  ChevronUp, 
  Lightbulb, 
  ArrowRight
} from 'lucide-react';

export default function SmartInsights({ risks = [] }) {
  const [expandedInsightId, setExpandedInsightId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedInsightId(prev => (prev === id ? null : id));
  };

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case "CRITICAL":
        return {
          badge: "bg-rose-100 text-rose-900 border-rose-200",
          icon: AlertCircle,
          border: "border-rose-200 bg-rose-50/30",
          iconBg: "bg-rose-100 text-rose-700"
        };
      case "HIGH":
        return {
          badge: "bg-amber-100 text-amber-900 border-amber-200",
          icon: AlertTriangle,
          border: "border-amber-200 bg-amber-50/20",
          iconBg: "bg-amber-100 text-amber-700"
        };
      case "MEDIUM":
        return {
          badge: "bg-sky-100 text-sky-900 border-sky-200",
          icon: Lightbulb,
          border: "border-sky-200 bg-sky-50/20",
          iconBg: "bg-sky-100 text-sky-700"
        };
      case "POSITIVE":
      default:
        return {
          badge: "bg-emerald-100 text-emerald-900 border-emerald-200",
          icon: CheckCircle2,
          border: "border-emerald-200 bg-emerald-50/30",
          iconBg: "bg-emerald-100 text-emerald-700"
        };
    }
  };

  return (
    <div id="insights" className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Automated Rule Engine
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
            What's Affecting Your Financial Health?
          </h3>
        </div>
        <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full w-fit">
          {risks.length} Insights Identified
        </span>
      </div>

      {risks.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-sm">
          No active financial risk flags detected. Your profile exhibits sound discipline!
        </div>
      ) : (
        <div className="space-y-4">
          {risks.map((risk) => {
            const style = getSeverityBadge(risk.severity);
            const Icon = style.icon;
            const isExpanded = expandedInsightId === risk.id;

            return (
              <div
                key={risk.id}
                className={`rounded-2xl border p-5 transition-all duration-200 ${style.border}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${style.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h4 className="text-sm font-bold text-slate-900">{risk.title}</h4>
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${style.badge}`}>
                          {risk.severity} Priority
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {risk.explanation}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recommended Action Pill */}
                <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <span className="font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">Action:</span>
                    <span className="font-semibold">{risk.recommendation}</span>
                  </div>

                  {/* Why this recommendation button */}
                  {risk.why_explanation && (
                    <button
                      onClick={() => toggleExpand(risk.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 transition flex-shrink-0"
                    >
                      <span>Why this recommendation?</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>

                {/* Expandable Why Box */}
                {isExpanded && risk.why_explanation && (
                  <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-600 leading-relaxed animate-fadeIn">
                    <span className="font-bold text-slate-900">Mathematical Rationale: </span>
                    {risk.why_explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
