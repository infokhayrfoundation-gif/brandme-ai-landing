
import React, { useState, useCallback } from 'react';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { ProblemSolution } from './components/ProblemSolution';
import { WhatIsInside } from './components/WhatIsInside';
import { WhoThisIsFor } from './components/WhoThisIsFor';
import { Transformation } from './components/Transformation';
import { Pricing } from './components/Pricing';
import { FinalCTA } from './components/FinalCTA';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SuccessModal } from './components/SuccessModal';

const App: React.FC = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePaymentSuccess = useCallback(() => {
    setShowSuccess(true);
  }, []);

  const triggerGlobalPayment = useCallback(() => {
    if (window.PaystackPop) {
      const handler = window.PaystackPop.setup({
        key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        email: "customer@example.com",
        amount: 10000 * 100,
        currency: 'NGN',
        callback: (response: any) => handlePaymentSuccess(),
      });
      handler.openIframe();
    } else {
      const pricingSection = document.getElementById('pricing');
      pricingSection?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [handlePaymentSuccess]);

  return (
    <div className="min-h-screen flex flex-col antialiased bg-[#fdfdfd] selection:bg-brand-mid/20 selection:text-brand-mid">
      <Navbar onCtaClick={triggerGlobalPayment} />
      <main className="flex-grow">
        <Hero onCtaClick={triggerGlobalPayment} />
        <SocialProof />
        <div id="how-it-works">
          <ProblemSolution />
        </div>
        <div id="curriculum">
          <WhatIsInside />
        </div>
        <WhoThisIsFor />
        <Transformation />
        <div id="pricing">
          <Pricing onSuccess={handlePaymentSuccess} />
        </div>
        <FinalCTA onCtaClick={triggerGlobalPayment} />
      </main>
      <Footer />
      
      {showSuccess && (
        <SuccessModal onClose={() => setShowSuccess(false)} />
      )}
    </div>
  );
};

export default App;
