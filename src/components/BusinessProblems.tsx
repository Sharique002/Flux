import { useState, memo } from 'react';
import { Clock, AlertTriangle, Zap, TrendingUp, Link, Network } from 'lucide-react';

interface ProblemCardProps {
  id: number;
  problemTitle: string;
  problemDesc: string;
  problemMetric: string;
  problemIcon: React.ReactNode;
  solutionTitle: string;
  solutionDesc: string;
  solutionMetric: string;
  solutionIcon: React.ReactNode;
}

const CARDS: ProblemCardProps[] = [
  {
    id: 1,
    problemTitle: 'Repetitive Manual Work',
    problemDesc: 'Teams spend hours daily copying data across tools, routing email inquiries, and copying spreadsheet reports manually.',
    problemMetric: '24+ Hours Lost / Week',
    problemIcon: <Clock className="text-[var(--highlight-color)]" size={32} />,
    solutionTitle: 'Autonomous Node Agents',
    solutionDesc: 'Autonomous agents monitor triggers, parse multi-format logs, fill systems of record, and alert key channels.',
    solutionMetric: '99% Task Automation',
    solutionIcon: <Zap className="text-[var(--accent-color)]" size={32} />,
  },
  {
    id: 2,
    problemTitle: 'Outdated & Slow Reporting',
    problemDesc: 'Decisions are based on stale intelligence. Extracting, converting, and plotting SQL tables takes days of manual effort.',
    problemMetric: '5-Day Insights Lag',
    problemIcon: <AlertTriangle className="text-[var(--highlight-color)]" size={32} />,
    solutionTitle: 'Real-time Telemetry BI',
    solutionDesc: 'Streams live operations metrics directly into centralized charts, triggering automated alerts the millisecond an anomaly occurs.',
    solutionMetric: 'Sub-second Analytics',
    solutionIcon: <TrendingUp className="text-[var(--accent-color)]" size={32} />,
  },
  {
    id: 3,
    problemTitle: 'Disconnected Tools & APIs',
    problemDesc: 'Brittle webhook integrations drift, API endpoints break without notice, and silent data mismatches halt downstream systems.',
    problemMetric: '12+ Sync Breakages / Month',
    problemIcon: <Link className="text-[var(--highlight-color)]" size={32} />,
    solutionTitle: 'Self-Healing Pipelines',
    solutionDesc: 'Custom validation layers inspect schemas, auto-retry node steps, and swap fallback APIs automatically without human action.',
    solutionMetric: 'Zero System Downtime',
    solutionIcon: <Network className="text-[var(--accent-color)]" size={32} />,
  },
];

export const BusinessProblems = memo(function BusinessProblems() {
  const [resolvedCards, setResolvedCards] = useState<Record<number, boolean>>({});

  const toggleResolution = (id: number) => {
    setResolvedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="section-wrapper" id="problems" style={{ backgroundColor: 'rgba(217, 232, 226, 0.1)' }}>
      <div className="max-container">
        
        {/* Header */}
        <div className="section-header-block">
          <span className="section-tag">THE ENTERPRISE GAP</span>
          <h2 className="section-title">Bridges Built Over Brittle Silos.</h2>
          <p className="section-desc">
            Traditional automation relies on fragile chains and slow sync runs. Here is how FLUX transforms core business friction into sub-second execution.
          </p>
        </div>

        {/* 3-Column Card Layout */}
        <div className="problems-grid">
          {CARDS.map((card) => {
            const isResolved = !!resolvedCards[card.id];
            
            return (
              <div 
                key={card.id}
                className={`problem-card-wrapper ${isResolved ? 'problem-card-wrapper-resolved' : ''}`}
              >
                {/* Inner Flip container */}
                <div className={`problem-card-inner ${isResolved ? 'problem-card-bg-solution' : 'problem-card-bg-problem'}`}>
                  
                  {/* Content Container */}
                  <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', flex: 1 }}>
                    
                    {/* Header: Icon & Toggler */}
                    <div className="problem-header">
                      <div className={`problem-iconbox ${isResolved ? 'problem-iconbox-resolved' : ''}`}>
                        {isResolved ? card.solutionIcon : card.problemIcon}
                      </div>
                      
                      <button
                        onClick={() => toggleResolution(card.id)}
                        className={`problem-toggle-btn ${isResolved ? 'problem-toggle-btn-resolved' : ''}`}
                        aria-label={isResolved ? "Switch back to Problem view" : "Switch to FLUX Solution view"}
                        aria-pressed={isResolved}
                      >
                        {isResolved ? 'FLUX ON' : 'RESOLVE'}
                      </button>
                    </div>

                    {/* Body Text */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      {isResolved ? (
                        <>
                          <h3 className="problem-card-title problem-card-title-resolved animate-fade-in-up" style={{ animationDuration: '300ms' }}>
                            {card.solutionTitle}
                          </h3>
                          <p className="problem-card-desc problem-card-desc-resolved animate-fade-in-up" style={{ animationDuration: '400ms' }}>
                            {card.solutionDesc}
                          </p>
                        </>
                      ) : (
                        <>
                          <h3 className="problem-card-title">{card.problemTitle}</h3>
                          <p className="problem-card-desc">{card.problemDesc}</p>
                        </>
                      )}
                    </div>

                    {/* Footer Metrics */}
                    <div className={`problem-footer ${isResolved ? 'problem-footer-resolved' : ''}`}>
                      <div className={`problem-footer-lbl ${isResolved ? 'problem-footer-lbl-resolved' : ''}`}>
                        {isResolved ? 'KEY PERFORMANCE METRIC' : 'ESTIMATED LOSS'}
                      </div>
                      <div className={`problem-footer-val ${isResolved ? 'problem-footer-val-resolved' : ''}`}>
                        {isResolved ? card.solutionMetric : card.problemMetric}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
});
