import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import { RIYA_DEMO_PROFILE } from './data/demoData';
import { analyzeFinances } from './services/api';

export default function App() {
  const [profile, setProfile] = useState(RIYA_DEMO_PROFILE);
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleAnalyze = async (inputProfile) => {
    setIsLoading(true);
    setProfile(inputProfile);

    try {
      const result = await analyzeFinances(inputProfile);
      setAnalysis(result);
      setHasAnalyzed(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Analysis request failed:", err);
      // Fallback calculation locally if backend has a network hiccup
      alert(`Backend Analysis Error: ${err.message}. Please ensure the FastAPI backend server is running.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoClick = () => {
    handleAnalyze(RIYA_DEMO_PROFILE);
  };

  const handleReset = () => {
    setHasAnalyzed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartAnalysis = () => {
    if (!hasAnalyzed) {
      document.getElementById('financial-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setHasAnalyzed(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans">
      <Navbar
        onStartAnalysis={handleStartAnalysis}
        hasAnalyzed={hasAnalyzed}
        onReset={handleReset}
      />

      {hasAnalyzed ? (
        <Dashboard
          profile={profile}
          analysis={analysis}
          onReset={handleReset}
        />
      ) : (
        <Home
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
          onDemoClick={handleDemoClick}
        />
      )}
    </div>
  );
}
