import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-extrabold text-white">FinWise AI</span>
              <p className="text-xs text-slate-400">Explainable Financial Intelligence System</p>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex items-center gap-6 text-xs text-slate-400 font-medium">
            <a href="#overview" className="hover:text-emerald-400 transition">Diagnose</a>
            <a href="#insights" className="hover:text-emerald-400 transition">Explain</a>
            <a href="#debt-plan" className="hover:text-emerald-400 transition">Prescribe</a>
            <a href="#simulator" className="hover:text-emerald-400 transition">Simulate</a>
            <a href="#ai-advisor" className="hover:text-emerald-400 transition">AI Advisor</a>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="pt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="max-w-2xl leading-relaxed">
            <strong>Disclaimer:</strong> FinWise AI is a hackathon prototype intended for financial education and planning. Its outputs are estimates and should not be considered professional financial or investment advice.
          </p>
          <div className="flex items-center gap-1.5 flex-shrink-0 text-slate-400">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Hackathon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
