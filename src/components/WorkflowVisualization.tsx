import { memo } from 'react';
import type { ReactNode } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { DownloadCloud, Compass, Brain, Zap, Server, Sliders } from 'lucide-react';

interface Step {
  id: number;
  name: string;
  tagline: string;
  description: string;
  icon: ReactNode;
}

const STEPS: Step[] = [
  {
    id: 1,
    name: 'Collect',
    tagline: 'Ingest raw multi-source telemetry.',
    description: 'Listen to webhook triggers, fetch DB tables, stream logs, or ingest unstructured email payloads in real-time. Schemas are parsed and structured in sub-seconds.',
    icon: <DownloadCloud size={18} />,
  },
  {
    id: 2,
    name: 'Analyze',
    tagline: 'Run schema checks and sanitize data.',
    description: 'FLUX parses content vectors, checks validation parameters, sanitizes sensitive tokens, and normalizes values to prepare workflows for semantic interpretation.',
    icon: <Compass size={18} />,
  },
  {
    id: 3,
    name: 'Reason',
    tagline: 'Invoke deep reasoning agent logic.',
    description: 'Specialized node models verify permissions, perform semantic lookups, review histories, and outline concrete execution instructions dynamically.',
    icon: <Brain size={18} />,
  },
  {
    id: 4,
    name: 'Automate',
    tagline: 'Dispatch transactions and sync CRM logs.',
    description: 'Execute actions across your stack: write back to your databases, update customer metrics in HubSpot, trigger Stripe payments, and notify Slack channels.',
    icon: <Zap size={18} />,
  },
  {
    id: 5,
    name: 'Deploy',
    tagline: 'Compile serverless edge deployments.',
    description: 'Each workflow compiles into optimized WebAssembly modules distributed across globally replicated edge clusters for zero cold-start delivery.',
    icon: <Server size={18} />,
  },
  {
    id: 6,
    name: 'Optimize',
    tagline: 'Audit cost limits and auto-tune models.',
    description: 'Trace individual token expenditure, profile latency bottlenecks, analyze debug histories, and automatically refine prompt vectors for continuous efficiency.',
    icon: <Sliders size={18} />,
  },
];

interface WorkflowStepProps {
  step: Step;
  isLast: boolean;
}

const WorkflowStep = memo(function WorkflowStep({ step, isLast }: WorkflowStepProps) {
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.35,
    rootMargin: '-15% 0px -25% 0px',
  });

  return (
    <div 
      ref={ref}
      className="pipeline-step"
    >
      {/* Center axis line & circle indicator */}
      <div className="pipeline-axis">
        
        {/* Step circle node indicator */}
        <div className={`pipeline-node ${isVisible ? 'pipeline-node-active' : ''}`}>
          {step.icon}
        </div>

        {/* Vertical connector line */}
        {!isLast && (
          <div 
            className="pipeline-line"
            style={{
              background: isVisible 
                ? 'linear-gradient(to bottom, var(--accent-color), var(--border-light))' 
                : 'var(--border-light)',
            }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Text Detail card container */}
      <div className={`pipeline-card-container ${isVisible ? 'pipeline-card-container-active' : 'pipeline-card-container-standby'}`}>
        <div className={`pipeline-card ${isVisible ? 'pipeline-card-active' : ''}`}>
          <div className="pipeline-card-hdr">
            <span className="pipeline-card-tag">
              STAGE 0{step.id}
            </span>
            <span className={`pipeline-card-status ${isVisible ? 'pipeline-status-active' : 'pipeline-status-standby'}`}>
              {isVisible ? 'ACTIVE_RUN' : 'STANDBY'}
            </span>
          </div>

          <h3 className="pipeline-card-title">
            {step.name}
          </h3>

          <div className="pipeline-card-tagline">
            {step.tagline}
          </div>

          <p className="pipeline-card-desc">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
});

export const WorkflowVisualization = memo(function WorkflowVisualization() {
  return (
    <section className="section-wrapper" id="workflow" style={{ backgroundColor: 'rgba(217, 232, 226, 0.1)' }}>
      <div className="max-container" style={{ maxWidth: '800px' }}>
        
        {/* Section Header */}
        <div className="section-header-block" style={{ marginBottom: '5rem' }}>
          <span className="section-tag">EXECUTION PIPELINE</span>
          <h2 className="section-title">Intelligent Steps, Automated.</h2>
          <p className="section-desc">
            From the millisecond a payload enters the cluster to the moment model prompts are dynamically optimized. Observe the life cycle of a FLUX run.
          </p>
        </div>

        {/* Steps Stack */}
        <div className="pipeline-stack">
          {STEPS.map((step, index) => (
            <WorkflowStep 
              key={step.id} 
              step={step} 
              isLast={index === STEPS.length - 1} 
            />
          ))}
        </div>

      </div>
    </section>
  );
});
