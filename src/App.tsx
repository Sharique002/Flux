import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedCompanies } from './components/TrustedCompanies';
import { FeatureShowcase } from './components/FeatureShowcase';
import { DashboardShowcase } from './components/DashboardShowcase';
import { BusinessProblems } from './components/BusinessProblems';
import { WorkflowVisualization } from './components/WorkflowVisualization';
import { PricingEngine } from './components/PricingEngine';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { useEffect } from 'react';
import { streamController, MetricsPanel } from './core';

function App() {
  useEffect(() => {
    streamController.start();
    return () => {
      streamController.stop();
    };
  }, []);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      {/* Sticky Top Navbar */}
      <Navbar />


      {/* Ambient background glow elements */}
      <div className="ambient-glow-wrapper" aria-hidden="true">
        <div className="glow-blob glow-blob-1"></div>
        <div className="glow-blob glow-blob-2"></div>
        <div className="glow-blob glow-blob-3"></div>
      </div>

      <main id="main-content">
        {/* Hero Section */}
        <Hero />

        {/* Scrolling Partner Logos Banner */}
        <TrustedCompanies />

        {/* Toggleable Business Problems to Solutions cards (Problem & Pain -> How FLUX Solves It) */}
        <BusinessProblems />

        {/* Live Interactive Dashboard / Console mockup */}
        <DashboardShowcase />

        {/* Feature Bento Grid (Syncs to Accordion on Mobile) */}
        <FeatureShowcase />

        {/* Scroll-lighting Pipeline Steps */}
        <WorkflowVisualization />

        {/* Config-driven Isolated Pricing Matrix Engine */}
        <PricingEngine />

        {/* User Testimonials layout */}
        <Testimonials />

        {/* Accessible FAQ Section */}
        <FAQ />

        {/* Final CTA with Custom Magnetic Hover Button */}
        <FinalCTA />
      </main>

      {/* Footer Container */}
      <Footer />

      {/* Development Diagnostics HUD */}
      <MetricsPanel />
    </>
  );
}

export default App;

