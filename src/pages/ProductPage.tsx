import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductHero } from '../components/ProductHero';
import { ProductDetails } from '../components/ProductDetails';
import { FitAnalysisPopup } from '../components/FitAnalysisPopup';
export function ProductPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  useEffect(() => {
    // Show popup after a short delay on first load
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);
  const handleAnalysisComplete = () => {
    setShowPopup(false);
    setHasAnalyzed(true);
  };
  return <div className="min-h-screen bg-white font-sans selection:bg-brand-red-bright/20 selection:text-brand-red-deep">
      <Header />

      <main>
        <ProductHero showSmartSize={hasAnalyzed} />
        <ProductDetails />
      </main>

      <Footer />

      <FitAnalysisPopup isOpen={showPopup} onComplete={handleAnalysisComplete} onClose={() => setShowPopup(false)} />
    </div>;
}