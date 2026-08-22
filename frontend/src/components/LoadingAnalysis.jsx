import React, { useState, useEffect } from 'react';
import { ShieldCheck, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';

const LOADING_STEPS = [
  "Understanding your cash flow...",
  "Measuring your debt exposure...",
  "Checking emergency readiness...",
  "Calculating your Financial Health Score...",
  "Preparing personalized insights..."
];

export default function LoadingAnalysis() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex(prev => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-20 flex flex-col items-center justify-center text-center px-4">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-3xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 shadow-lg shadow-emerald-500/10">
          <ShieldCheck className="w-10 h-10 animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
        </div>
      </div>

      <h3 className="text-xl font-extrabold text-slate-900 mb-2">
        FinWise Financial Engine at Work
      </h3>
      
      <p className="text-sm font-semibold text-emerald-700 h-6 transition-all duration-300">
        {LOADING_STEPS[currentStepIndex]}
      </p>

      {/* Progress Dots */}
      <div className="flex items-center gap-2 mt-6">
        {LOADING_STEPS.map((step, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx <= currentStepIndex ? "w-6 bg-emerald-500" : "w-2 bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
