import React from 'react';
import { Bot, Sparkles, ShieldCheck, AlertCircle, Info } from 'lucide-react';
import { formatPercent } from '../utils/formatters';

export default function MLRiskCard({ mlData }) {
  const data = mlData || {
    available: true,
    risk_probability: 68.4,
    risk_level: "High",
    risk_factors: [
      "Revolving credit card utilization exceeds 50%",
      "High interest 36% APR on credit balance",
      "Liquid emergency runway under 3 months"
    ],
    disclaimer: "This ML estimate complements — rather than replaces — the transparent Financial Health Score."
  };

  const getRiskColor = (level) => {
    switch (level) {
      case "Low":
        return {
          badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
          bar: "bg-emerald-500",
          text: "text-emerald-700"
        };
      case "Moderate":
        return {
          badge: "bg-teal-100 text-teal-800 border-teal-300",
          bar: "bg-teal-500",
          text: "text-teal-700"
        };
      case "High":
        return {
          badge: "bg-amber-100 text-amber-900 border-amber-300",
          bar: "bg-amber-500",
          text: "text-amber-700"
        };
      case "Very High":
      default:
        return {
          badge: "bg-rose-100 text-rose-900 border-rose-300",
          bar: "bg-rose-500",
          text: "text-rose-700"
        };
    }
  };

  const colors = getRiskColor(data.risk_level);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Machine Learning Model
            </span>
            <h3 className="text-xl font-extrabold text-slate-900">
              AI Financial Risk Assessment
            </h3>
          </div>
        </div>

        <span className="text-[11px] font-bold px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100 uppercase tracking-wider">
          XGBoost Classifier
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Risk Probability Score Highlight */}
        <div className="lg:col-span-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/80 text-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Financial Stress Probability
          </span>
          <div className="text-4xl font-extrabold text-slate-900 tracking-tight my-2">
            {formatPercent(data.risk_probability, 0)}
          </div>
          <span className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border ${colors.badge}`}>
            {data.risk_level} Stress Risk
          </span>

          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mt-4">
            <div
              className={`h-full rounded-full transition-all duration-700 ${colors.bar}`}
              style={{ width: `${Math.min(100, Math.max(5, data.risk_probability))}%` }}
            />
          </div>
        </div>

        {/* Description & Contributing Factors */}
        <div className="lg:col-span-8 space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            Based on patterns across your income, spending, savings, credit limits, and debt burden.
          </p>

          {data.risk_factors && data.risk_factors.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-bold text-slate-800">Primary ML Feature Drivers:</span>
              <ul className="space-y-1 text-xs text-slate-600">
                {data.risk_factors.map((factor, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Critical Architecture Disclaimer */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 flex items-start gap-2 mt-2">
            <Info className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Architectural Note:</strong> This ML estimate complements — rather than replaces — the transparent Financial Health Score.
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
