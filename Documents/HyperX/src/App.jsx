import React from 'react';
import useScrollAnimation from './hooks/useScrollAnimation';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import PortfolioIntro from './components/sections/PortfolioIntro';
import PortfolioGrid from './components/sections/PortfolioGrid';
import KineticType from './components/sections/KineticType';
import Vision from './components/sections/Vision';
import Footer from './components/sections/Footer';

function App() {
  // Trigger entry animations for all scroll-monitored (.reveal-fade-up) DOM elements
  useScrollAnimation();

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <PortfolioIntro />
      <PortfolioGrid />
      <KineticType />
      <Vision />
      <Footer />
    </>
  );
}

export default App;
