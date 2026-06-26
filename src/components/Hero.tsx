import { memo } from 'react';
import { ArrowRight, Play, Cpu, Zap, BarChart2 } from 'lucide-react';

export const Hero = memo(function Hero() {
  const handleScrollToPricing = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#pricing');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToDashboard = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#dashboard');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="hero">
      {/* Background Radial Glow */}
      <div className="hero-glow" aria-hidden="true" />

      <div className="max-container">
        
        {/* Trust Badge */}
        <div className="hero-trust-badge animate-fade-in-up">
          <span className="pulse-dot-container">
            <span className="pulse-dot-ping hero-trust-badge-pulse" />
            <span className="pulse-dot-core hero-trust-badge-pulse" />
          </span>
          <span className="hero-trust-badge-text">
            FLUX V2.0 ENGINE IS NOW LIVE
          </span>
        </div>

        {/* Large Headline */}
        <h1 className="hero-title animate-fade-in-up">
          Where AI Workflows <br />
          <span className="hero-title-gradient">Flow Naturally.</span>
        </h1>

        {/* Subheading */}
        <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          Orchestrate intelligent agents, automate multi-app processes, and analyze live business telemetry. All built on a production-ready serverless engine.
        </p>

        {/* CTA Buttons */}
        <div className="hero-ctas animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          <a
            href="#pricing"
            onClick={handleScrollToPricing}
            className="btn btn-primary"
            style={{ gap: '0.5rem' }}
          >
            Start Automating
            <ArrowRight size={16} />
          </a>
          <a
            href="#dashboard"
            onClick={handleScrollToDashboard}
            className="btn btn-secondary"
            style={{ gap: '0.5rem' }}
          >
            <Play size={14} fill="currentColor" />
            Watch Console Demo
          </a>
        </div>

        {/* Dashboard Preview Frame */}
        <div 
          className="hero-dashboard-frame glass-dark animate-fade-in-up"
          style={{ animationDelay: '200ms' }}
        >
          {/* Header Bar */}
          <div className="dashboard-frame-header">
            <div className="dashboard-frame-dots">
              <span className="dashboard-frame-dot" style={{ backgroundColor: '#ef4444' }}></span>
              <span className="dashboard-frame-dot" style={{ backgroundColor: '#eab308' }}></span>
              <span className="dashboard-frame-dot" style={{ backgroundColor: '#22c55e' }}></span>
            </div>
            <div className="dashboard-frame-url">
              console.flux.ai/workflows/leads-enrichment
            </div>
            <div style={{ width: '40px' }}></div>
          </div>

          {/* Grid Layout inside Dashboard preview */}
          <div className="dashboard-frame-stats">
            <div className="dashboard-frame-statbox">
              <div className="dashboard-frame-statlbl">RUNNING AGENTS</div>
              <div className="dashboard-frame-statval">
                <span>14 Active Node Agents</span>
                <span className="pulse-dot-container">
                  <span className="pulse-dot-ping" style={{ backgroundColor: 'var(--accent-color)' }} />
                  <span className="pulse-dot-core" style={{ backgroundColor: 'var(--accent-color)' }} />
                </span>
              </div>
            </div>
            <div className="dashboard-frame-statbox">
              <div className="dashboard-frame-statlbl">AVERAGE EXECUTION SPEED</div>
              <div className="dashboard-frame-statval">124ms Response</div>
            </div>
            <div className="dashboard-frame-statbox">
              <div className="dashboard-frame-statlbl">TOTAL AUTOMATIONS RUN</div>
              <div className="dashboard-frame-statval">1,429,281 runs</div>
            </div>
          </div>

          {/* Large decorative mockup content */}
          <div className="dashboard-frame-canvas">
            <div className="dashboard-canvas-fade"></div>
            
            {/* Visual Node Flow Mockup */}
            <div className="dashboard-canvas-flow">
              <div className="dashboard-canvas-node">
                <Cpu size={16} className="text-accent" style={{ color: 'var(--accent-color)' }} />
                <span className="dashboard-canvas-node-txt">Webhooks Listener</span>
              </div>
              <div className="dashboard-canvas-line"></div>
              <div className="dashboard-canvas-node dashboard-canvas-node-active">
                <Zap size={16} className="text-highlight" style={{ color: 'var(--accent-color)' }} />
                <span className="dashboard-canvas-node-txt">AI Enrichment Node</span>
              </div>
              <div className="dashboard-canvas-line"></div>
              <div className="dashboard-canvas-node">
                <BarChart2 size={16} style={{ color: '#4ade80' }} />
                <span className="dashboard-canvas-node-txt">Slack & CRM Router</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating statistics cards */}
        <div className="floating-stat-container">
          {/* Stat 1 */}
          <div 
            className="floating-stat-card"
            style={{ top: '22%', left: '4%', animationDelay: '0s' }}
          >
            <div className="floating-stat-icon" style={{ color: 'var(--highlight-color)' }}>
              <Zap size={18} fill="currentColor" />
            </div>
            <div className="floating-stat-val">124ms</div>
            <div className="floating-stat-lbl">Avg Node Latency</div>
          </div>

          {/* Stat 2 */}
          <div 
            className="floating-stat-card"
            style={{ top: '28%', right: '4%', animationDelay: '1.5s' }}
          >
            <div className="floating-stat-icon" style={{ color: 'var(--accent-color)' }}>
              <Cpu size={18} />
            </div>
            <div className="floating-stat-val">99.99%</div>
            <div className="floating-stat-lbl">Engine Uptime SLA</div>
          </div>

          {/* Stat 3 */}
          <div 
            className="floating-stat-card"
            style={{ bottom: '25%', left: '3%', animationDelay: '3s' }}
          >
            <div className="floating-stat-icon" style={{ color: '#22c55e' }}>
              <BarChart2 size={18} />
            </div>
            <div className="floating-stat-val">$4.2M</div>
            <div className="floating-stat-lbl">Operational Savings</div>
          </div>
        </div>

      </div>
    </section>
  );
});
