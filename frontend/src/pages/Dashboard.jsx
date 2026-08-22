import React, { useState, useEffect } from 'react';
import { ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';
import HealthScore from '../components/HealthScore';
import FinancialSummary from '../components/FinancialSummary';
import VitalMetrics from '../components/VitalMetrics';
import ExpenseChart from '../components/ExpenseChart';
import SmartInsights from '../components/SmartInsights';
import MLRiskCard from '../components/MLRiskCard';
import DebtOptimizer from '../components/DebtOptimizer';
import Simulator from '../components/Simulator';
import BeforeAfter from '../components/BeforeAfter';
import ProjectionChart from '../components/ProjectionChart';
import ActionPlan from '../components/ActionPlan';
import AIAdvisor from '../components/AIAdvisor';
import Footer from '../components/Footer';

import { 
  predictRisk, 
  getDebtPlan, 
  simulateChanges, 
  getProjections 
} from '../services/api';

export default function Dashboard({ profile, analysis, onReset }) {
  const [mlData, setMlData] = useState(null);
  const [debtPlan, setDebtPlan] = useState(null);
  const [simulationData, setSimulationData] = useState(null);
  const [projectionData, setProjectionData] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // Initial load of supplementary tier 2, 3, and 4 models
  useEffect(() => {
    if (!profile) return;

    // 1. Fetch ML Risk
    predictRisk(profile).then(setMlData).catch(console.error);

    // 2. Fetch Debt Plan
    getDebtPlan(profile).then(setDebtPlan).catch(console.error);

    // 3. Fetch Projections
    getProjections(profile).then(setProjectionData).catch(console.error);

    // 4. Initial Simulation run with baseline defaults (5k lifestyle cut, 5k debt pay)
    simulateChanges(profile, {
      reduce_lifestyle_spending: 5000,
      extra_debt_payment: 5000,
      additional_savings: 0
    }).then(setSimulationData).catch(console.error);

  }, [profile]);

  const handleSimulate = (changes) => {
    if (!profile) return;
    setIsSimulating(true);
    simulateChanges(profile, changes)
      .then((res) => {
        setSimulationData(res);
        setIsSimulating(false);
      })
      .catch((err) => {
        console.error("Simulation error:", err);
        setIsSimulating(false);
      });
  };

  return (
    <div id="overview" className="min-h-screen bg-[#f8fafc] flex flex-col">
      
      {/* Top Banner with Profile Switcher */}
      <div className="bg-slate-900 text-white py-3 px-4 sm:px-8 text-xs font-semibold flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Active Profile: <strong>Riya (₹80k/mo, ₹60k Credit Card @ 36% APR)</strong></span>
        </div>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Edit Financial Inputs</span>
        </button>
      </div>

      {/* Main Dashboard Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        
        {/* Section 1: Financial Health Score */}
        <section>
          <HealthScore
            score={analysis?.health_score || 58}
            status={analysis?.status || "Needs Attention"}
            breakdown={analysis?.score_breakdown}
            explanation={analysis?.score_explanation}
          />
        </section>

        {/* Section 2: Summary Cards */}
        <section>
          <FinancialSummary summary={analysis?.summary} />
        </section>

        {/* Section 3: Vital Signs */}
        <section>
          <VitalMetrics metrics={analysis?.metrics} />
        </section>

        {/* Section 4: Donut Expense Breakdown & ML Risk Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6">
            <ExpenseChart profile={profile} metrics={analysis?.metrics} />
          </div>
          <div className="lg:col-span-6">
            <MLRiskCard mlData={mlData} />
          </div>
        </section>

        {/* Section 5: Smart Risk Insights */}
        <section>
          <SmartInsights risks={analysis?.risks || []} />
        </section>

        {/* Section 6: Smart Debt Optimizer */}
        <section>
          <DebtOptimizer debtPlan={debtPlan} />
        </section>

        {/* Section 7: What-If Simulator & Before vs After Transformation */}
        <section className="space-y-8">
          <Simulator
            onSimulate={handleSimulate}
            currentProfile={profile}
          />
          <BeforeAfter simulationData={simulationData} />
        </section>

        {/* Section 8: 12-Month Financial Trajectory Projection */}
        <section>
          <ProjectionChart projectionData={projectionData} />
        </section>

        {/* Section 9: Action Plan */}
        <section>
          <ActionPlan
            recommendations={analysis?.recommendations}
            profile={profile}
            debtPlan={debtPlan}
          />
        </section>

        {/* Section 10: RAG AI Financial Assistant */}
        <section>
          <AIAdvisor profile={profile} analysis={analysis} />
        </section>

      </main>

      <Footer />
    </div>
  );
}
