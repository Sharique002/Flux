import { useState, memo } from 'react';
import { useWindowSize } from '../hooks/useWindowSize';
import { Route, BrainCircuit, Activity, ShieldAlert, Check, ChevronDown } from 'lucide-react';

interface FeatureItem {
  id: number;
  label: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gridClass: string;
  statValue: string;
  statLabel: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: 1,
    label: 'ROUTING',
    title: 'Intelligent Event Router',
    description: 'Inspect, filter, and dispatch JSON payloads to hundreds of downstream nodes with sub-millisecond execution times. Build conditional paths without maintaining custom code scripts.',
    icon: <Route className="text-[var(--primary-color)]" size={24} />,
    gridClass: 'md:col-span-2',
    statValue: '0.8ms',
    statLabel: 'Routing Latency',
  },
  {
    id: 2,
    label: 'REASONING',
    title: 'Deep Reasoning Nodes',
    description: 'Deploy specialized AI agents capable of recursive analysis, context fetching, and multi-model consensus checks.',
    icon: <BrainCircuit className="text-[var(--primary-color)]" size={24} />,
    gridClass: 'md:col-span-1',
    statValue: '14+',
    statLabel: 'LLM Models Integrated',
  },
  {
    id: 3,
    label: 'MONITORING',
    title: 'Sub-second Telemetry',
    description: 'Monitor throughput volumes, token consumption rates, execution histories, and error triggers instantly on a central dashboard.',
    icon: <Activity className="text-[var(--primary-color)]" size={24} />,
    gridClass: 'md:col-span-1',
    statValue: '10M+',
    statLabel: 'Daily Events Processed',
  },
  {
    id: 4,
    label: 'STABILITY',
    title: 'Self-Healing Workflows',
    description: 'Built-in fault-tolerance layers. Automatically retry failed webhook events, inspect schemas to prevent downstream failures, and execute alternate paths if systems are offline.',
    icon: <ShieldAlert className="text-[var(--primary-color)]" size={24} />,
    gridClass: 'md:col-span-2',
    statValue: '99.99%',
    statLabel: 'Process Delivery Guarantee',
  },
];

export const FeatureShowcase = memo(function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { width } = useWindowSize();

  const isMobile = width < 768;

  return (
    <section className="section-wrapper" id="features">
      <div className="max-container">
        
        {/* Section Header */}
        <div className="section-header-block">
          <span className="section-tag">PRODUCT CAPABILITIES</span>
          <h2 className="section-title">Engineered for High-Throughput Teams.</h2>
          <p className="section-desc">
            Everything you need to build secure, scale-ready AI automations. Custom-engineered node structures designed for speed, safety, and reliability.
          </p>
        </div>

        {/* Layout Switcher: Bento Grid (Desktop) vs Accordion (Mobile) */}
        {!isMobile ? (
          /* Desktop Bento Grid */
          <div 
            className="bento-grid-layout" 
            role="tablist"
            aria-label="FLUX Features Bento Grid"
          >
            {FEATURES.map((feature, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={feature.id}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveIndex(idx);
                    }
                  }}
                  tabIndex={0}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`feature-panel-${feature.id}`}
                  id={`feature-tab-${feature.id}`}
                  className={`bento-card ${feature.gridClass} ${isActive ? 'bento-card-active' : ''}`}
                >
                  {/* Decorative glowing dot if active */}
                  {isActive && <span className="bento-card-glow-dot" aria-hidden="true" />}

                  {/* Header: Label & Icon */}
                  <div
                    role="tabpanel"
                    id={`feature-panel-${feature.id}`}
                    aria-labelledby={`feature-tab-${feature.id}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <div className="bento-card-iconbox">
                        {feature.icon}
                      </div>
                      <span className="bento-card-lbl">
                        {feature.label}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="bento-card-title">{feature.title}</h3>
                    <p className="bento-card-desc">{feature.description}</p>
                  </div>

                  {/* Footer: Stat Badge */}
                  <div className="bento-card-footer">
                    <div>
                      <div className="bento-card-statlbl">{feature.statLabel}</div>
                      <div className="bento-card-statval">{feature.statValue}</div>
                    </div>

                    {/* Circle Checkmark indicator */}
                    <div className={`bento-card-check ${isActive ? 'bento-card-check-active' : ''}`}>
                      <Check size={14} strokeWidth={3} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Mobile Accordion */
          <div className="accordion-layout" role="presentation">
            {FEATURES.map((feature, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={feature.id}
                  className={`accordion-item ${isActive ? 'accordion-item-active' : ''}`}
                >
                  {/* Accordion Trigger */}
                  <button
                    onClick={() => setActiveIndex(idx)}
                    className="accordion-trigger"
                    aria-expanded={isActive}
                    aria-controls={`feature-panel-mobile-${feature.id}`}
                    id={`feature-tab-mobile-${feature.id}`}
                  >
                    <div className="accordion-trigger-left">
                      <div className="accordion-trigger-icon">
                        {feature.icon}
                      </div>
                      <div>
                        <span className="accordion-trigger-lbl">
                          {feature.label}
                        </span>
                        <span className="accordion-trigger-title">
                          {feature.title}
                        </span>
                      </div>
                    </div>
                    <ChevronDown 
                      size={18} 
                      className="faq-arrow" 
                      style={{ transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  </button>

                  {/* Accordion Content Container */}
                  <div
                    id={`feature-panel-mobile-${feature.id}`}
                    role="region"
                    aria-labelledby={`feature-tab-mobile-${feature.id}`}
                    className="accordion-content"
                    style={{
                      maxHeight: isActive ? '360px' : '0px',
                      opacity: isActive ? 1 : 0,
                    }}
                  >
                    <div className="accordion-content-inner">
                      <p className="accordion-content-desc">
                        {feature.description}
                      </p>

                      {/* Stat panel inside accordion */}
                      <div className="accordion-stat-panel">
                        <div>
                          <div className="bento-card-statlbl">{feature.statLabel}</div>
                          <div className="bento-card-statval" style={{ fontSize: '1.25rem' }}>{feature.statValue}</div>
                        </div>
                        <div className="bento-card-check bento-card-check-active">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
});
