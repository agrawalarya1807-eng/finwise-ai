import React from 'react';
import Hero from '../components/Hero';
import FinancialForm from '../components/FinancialForm';
import LoadingAnalysis from '../components/LoadingAnalysis';
import Footer from '../components/Footer';

export default function Home({ onAnalyze, isLoading, onDemoClick }) {
  const scrollToForm = () => {
    document.getElementById('financial-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        onAnalyzeClick={scrollToForm}
        onDemoClick={onDemoClick}
      />
      
      {isLoading ? (
        <LoadingAnalysis />
      ) : (
        <FinancialForm
          onAnalyze={onAnalyze}
          isLoading={isLoading}
        />
      )}

      <Footer />
    </div>
  );
}
