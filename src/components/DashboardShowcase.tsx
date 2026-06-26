import { useState, useEffect, memo, useRef } from 'react';
import { Terminal, Network, Cpu, AreaChart, Play, Pause, RefreshCw, Send, Shield, Zap } from 'lucide-react';

interface LogMessage {
  id: string;
  time: string;
  agent: string;
  status: 'info' | 'success' | 'warn';
  message: string;
}

interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle';
  efficiency: number;
}

export const DashboardShowcase = memo(function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orchestrator' | 'agents' | 'analytics'>('overview');
  
  const [logs, setLogs] = useState<LogMessage[]>([
    { id: '1', time: '15:23:33', agent: 'SysHook', status: 'info', message: 'Webhook listener registered on /v1/events' },
    { id: '2', time: '15:23:35', agent: 'LeadScout', status: 'info', message: 'LeadScout agent activated. Scanning incoming queue...' },
    { id: '3', time: '15:23:36', agent: 'LeadScout', status: 'success', message: 'Identified 3 qualified prospects (Vercel, Stripe, Linear)' },
    { id: '4', time: '15:23:37', agent: 'ReasoningEngine', status: 'info', message: 'Enriching prospect metadata via LinkedIn APIs' },
    { id: '5', time: '15:23:39', agent: 'ActionRouter', status: 'success', message: 'CRM records updated. HubSpot sync successful.' },
  ]);
  
  const [agents, setAgents] = useState<Agent[]>([
    { id: 'a1', name: 'LeadScout v2.1', role: 'Sales Enrichment', status: 'active', efficiency: 98.4 },
    { id: 'a2', name: 'InvoiceGen v1.0', role: 'Finance Automation', status: 'idle', efficiency: 100.0 },
    { id: 'a3', name: 'TriageBot v3.4', role: 'Support Routing', status: 'active', efficiency: 94.2 },
    { id: 'a4', name: 'SentiAnalyzer', role: 'Live Feedback loops', status: 'active', efficiency: 97.8 },
  ]);

  const [selectedNode, setSelectedNode] = useState<string>('node-1');
  const terminalLogboxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeTab !== 'overview') return;

    const agentsList = ['SysHook', 'LeadScout', 'ReasoningEngine', 'ActionRouter', 'TriageBot'];
    const messages = [
      'Ingested new payload from segment.io webhooks',
      'Optimizing query pathways for faster response times',
      'Generated summary vectors for unstructured feedback logs',
      'Dispatched Slack notify alert to sales-ops channels',
      'Synchronized Elasticsearch telemetry logs with backup node',
      'Analyzing live traffic density. Load balancer scale verified',
    ];
    const statuses: ('info' | 'success' | 'warn')[] = ['info', 'success', 'info', 'success', 'info', 'warn'];

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const newLog: LogMessage = {
        id: Math.random().toString(),
        time: timeStr,
        agent: agentsList[Math.floor(Math.random() * agentsList.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
      };

      setLogs((prev) => [...prev.slice(-14), newLog]);
    }, 2500);

    return () => clearInterval(interval);
  }, [activeTab]);

  useEffect(() => {
    const logbox = terminalLogboxRef.current;
    if (logbox) {
      logbox.scrollTop = logbox.scrollHeight;
    }
  }, [logs]);

  const toggleAgentStatus = (id: string) => {
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === id
          ? { ...agent, status: agent.status === 'active' ? 'idle' : 'active' }
          : agent
      )
    );
  };

  return (
    <section className="section-wrapper" id="dashboard">
      <div className="max-container">
        
        {/* Section Header */}
        <div className="section-header-block">
          <span className="section-tag">LIVE PLATFORM SHOWCASE</span>
          <h2 className="section-title">The Orchestrator at a Glance.</h2>
          <p className="section-desc">
            Explore the live console. Interact with our agent grid, construct workflow graph triggers, and observe the sub-second telemetry logs in real time.
          </p>
        </div>

        {/* Dashboard Shell */}
        <div className="dashboard-shell">
          
          {/* Top Panel - Tab Switcher */}
          <div className="dashboard-nav-panel">
            
            {/* Title / Status */}
            <div className="dashboard-status-indicator">
              <div className="dashboard-status-dot" />
              <span className="dashboard-status-lbl">
                FLUX_CLUSTER_01 // RUNNING
              </span>
            </div>

            {/* Navigation Tabs */}
            <div className="dashboard-tablist">
              <button
                onClick={() => setActiveTab('overview')}
                className={`dashboard-tab-btn ${activeTab === 'overview' ? 'dashboard-tab-btn-active' : ''}`}
              >
                <Terminal size={12} />
                Live Console
              </button>
              <button
                onClick={() => setActiveTab('orchestrator')}
                className={`dashboard-tab-btn ${activeTab === 'orchestrator' ? 'dashboard-tab-btn-active' : ''}`}
              >
                <Network size={12} />
                Orchestrator
              </button>
              <button
                onClick={() => setActiveTab('agents')}
                className={`dashboard-tab-btn ${activeTab === 'agents' ? 'dashboard-tab-btn-active' : ''}`}
              >
                <Cpu size={12} />
                Agent Grid
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`dashboard-tab-btn ${activeTab === 'analytics' ? 'dashboard-tab-btn-active' : ''}`}
              >
                <AreaChart size={12} />
                Analytics
              </button>
            </div>

            {/* Config Badge */}
            <div className="dashboard-meta-badges">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Shield size={12} className="dashboard-meta-badge-sec" /> 
                HIPAA SECURE
              </span>
              <span>v2.4.9</span>
            </div>

          </div>

          {/* Main Console Content */}
          <div className="dashboard-workspace">

            {/* TAB 1: OVERVIEW & TERMINAL LOGS */}
            {activeTab === 'overview' && (
              <div className="console-overview-grid">
                
                {/* Left Column - Live Terminal Feed */}
                <div className="console-terminal-card">
                  <div className="terminal-header">
                    <span className="terminal-header-title">
                      <Terminal size={12} style={{ color: 'var(--accent-color)' }} />
                      SUB-SECOND TELEMETRY FEED
                    </span>
                    <span className="terminal-header-live">
                      REALTIME FEED
                    </span>
                  </div>
                  
                  {/* Console scrollbox */}
                  <div 
                    className="terminal-logbox" 
                    ref={terminalLogboxRef}
                    aria-live="polite"
                    aria-atomic="false"
                  >
                    {logs.map((log) => (
                      <div key={log.id} className="log-line">
                        <span className="log-time">{log.time}</span>
                        <span className="log-agent">[{log.agent}]</span>
                        <span className={`log-badge log-badge-${log.status}`}>
                          {log.status}
                        </span>
                        <span className="log-txt">{log.message}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column - Status Cards */}
                <div className="console-sidebar">
                  {/* Card 1 */}
                  <div className="status-card">
                    <div className="status-card-header">
                      <span className="status-card-lbl">Engine Efficiency</span>
                      <Zap size={14} style={{ color: 'var(--highlight-color)' }} />
                    </div>
                    <div className="status-card-val">99.98%</div>
                    <p className="status-card-desc">Total uptime orchestration SLA over last 30 days.</p>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="status-card">
                    <div className="status-card-header">
                      <span className="status-card-lbl">Orchestration Savings</span>
                      <RefreshCw size={14} className="animate-spin" style={{ color: 'var(--accent-color)', animationDuration: '6s' }} />
                    </div>
                    <div className="status-card-val">$4,248.12</div>
                    <p className="status-card-desc">Calculated AI resource savings compared to linear workflows.</p>
                  </div>

                  {/* Quick trigger input */}
                  <div className="terminal-trigger-bar">
                    <label htmlFor="webhook-payload" className="sr-only">Webhook Input</label>
                    <input 
                      id="webhook-payload"
                      type="text" 
                      placeholder="Inject custom Webhook payload..." 
                      className="terminal-trigger-input"
                      disabled
                    />
                    <button className="terminal-trigger-btn">
                      <Send size={12} />
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: ORCHESTRATOR GRAPH */}
            {activeTab === 'orchestrator' && (
              <div className="orchestrator-workspace">
                
                {/* Node graph area */}
                <div className="orchestrator-canvas">
                  <div className="orchestrator-canvas-grid" />
                  
                  {/* Flow Map Visual SVG */}
                  <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '520px' }}>
                    <svg className="w-full" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Path lines */}
                      <path d="M100 120 L220 60" stroke="#FFC801" strokeWidth="2" className="data-flow-line" />
                      <path d="M100 120 L220 180" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                      <path d="M320 60 L440 120" stroke="#FF9932" strokeWidth="2" className="data-flow-line" />
                      <path d="M320 180 L440 120" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                      <path d="M480 120 L580 120" stroke="#4ade80" strokeWidth="2" className="data-flow-line-green" />

                      {/* Node Trigger */}
                      <g 
                        style={{ cursor: 'pointer' }} 
                        onClick={() => setSelectedNode('node-1')}
                      >
                        <circle cx="100" cy="120" r="28" fill="none" stroke="var(--accent-color)" strokeWidth="1" className="node-pulse-trigger" />
                        <circle cx="100" cy="120" r="28" fill="#114C5A" stroke={selectedNode === 'node-1' ? '#FFC801' : 'white'} strokeWidth="2" />
                        <text x="100" y="124" fill="white" fontFamily="monospace" fontSize="10" fontWeight="bold" textAnchor="middle">TRIGGER</text>
                      </g>

                      {/* Node Agent 1 */}
                      <g 
                        style={{ cursor: 'pointer' }} 
                        onClick={() => setSelectedNode('node-2')}
                      >
                        <rect x="220" y="32" width="100" height="56" rx="8" fill="#172B36" stroke={selectedNode === 'node-2' ? '#FFC801' : 'rgba(255,255,255,0.1)'} strokeWidth="2" className={selectedNode === 'node-2' ? '' : 'node-active-pulse'} />
                        <text x="270" y="56" fill="white" fontFamily="sans-serif" fontSize="11" fontWeight="bold" textAnchor="middle">LeadScout</text>
                        <text x="270" y="72" fill="#FFC801" fontFamily="sans-serif" fontSize="9" textAnchor="middle">Sales Agent</text>
                      </g>

                      {/* Node Agent 2 */}
                      <g 
                        style={{ cursor: 'pointer' }} 
                        onClick={() => setSelectedNode('node-3')}
                      >
                        <rect x="220" y="152" width="100" height="56" rx="8" fill="#172B36" stroke={selectedNode === 'node-3' ? '#FFC801' : 'rgba(255,255,255,0.1)'} strokeWidth="2" />
                        <text x="270" y="176" fill="white" fontFamily="sans-serif" fontSize="11" fontWeight="bold" textAnchor="middle">InvoiceGen</text>
                        <text x="270" y="192" fill="white/40" fontFamily="sans-serif" fontSize="9" textAnchor="middle">Idle</text>
                      </g>

                      {/* Node Router */}
                      <g 
                        style={{ cursor: 'pointer' }} 
                        onClick={() => setSelectedNode('node-4')}
                      >
                        <circle cx="460" cy="120" r="28" fill="none" stroke="var(--highlight-color)" strokeWidth="1" className="node-pulse-router" />
                        <circle cx="460" cy="120" r="28" fill="#114C5A" stroke={selectedNode === 'node-4' ? '#FFC801' : 'white'} strokeWidth="2" />
                        <text x="460" y="124" fill="white" fontFamily="monospace" fontSize="10" fontWeight="bold" textAnchor="middle">ROUTER</text>
                      </g>
                    </svg>
                  </div>
                  
                  {/* Legend helper */}
                  <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.3)' }}>
                    * Click nodes to inspect variables configuration
                  </div>
                </div>

                {/* Node details sidebar */}
                <div className="node-inspector-panel">
                  <div className="inspector-title">Node Inspector</div>
                  
                  {selectedNode === 'node-1' && (
                    <div className="inspector-content">
                      <div className="inspector-row">
                        <span className="inspector-lbl">TYPE:</span>
                        <span className="inspector-val-highlight">Webhook Listener</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">ENDPOINT:</span>
                        <span className="inspector-val">/v1/webhooks/prospects</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">METHOD:</span>
                        <span className="inspector-val">POST</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">AUTH SCHEMA:</span>
                        <span className="inspector-val">Bearer SHA256 HMAC</span>
                      </div>
                    </div>
                  )}

                  {selectedNode === 'node-2' && (
                    <div className="inspector-content">
                      <div className="inspector-row">
                        <span className="inspector-lbl">AGENT ID:</span>
                        <span className="inspector-val">lead_scout_agent_v21</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">MODEL DEPLOYED:</span>
                        <span className="inspector-val-alert">flux-core-ultra-2</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">PROMPT SYSTEM:</span>
                        <span className="inspector-val" style={{ opacity: 0.7 }}>"You are an elite prospecting agent..."</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">CONCURRENT NODES:</span>
                        <span className="inspector-val">4 running</span>
                      </div>
                    </div>
                  )}

                  {selectedNode === 'node-3' && (
                    <div className="inspector-content">
                      <div className="inspector-row">
                        <span className="inspector-lbl">AGENT ID:</span>
                        <span className="inspector-val">invoice_generator_v1</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">STATUS:</span>
                        <span className="inspector-val" style={{ color: '#facc15' }}>Suspended (Idle)</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">TRIGGER ROUTE:</span>
                        <span className="inspector-val">invoice.pay_intent.completed</span>
                      </div>
                    </div>
                  )}

                  {selectedNode === 'node-4' && (
                    <div className="inspector-content">
                      <div className="inspector-row">
                        <span className="inspector-lbl">ROUTING ENGINE:</span>
                        <span className="inspector-val">Conditional Matrix</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">BRANCH A (True):</span>
                        <span className="inspector-val">Dispatch Slack alert & Sync Salesforce CRM</span>
                      </div>
                      <div className="inspector-row">
                        <span className="inspector-lbl">BRANCH B (False):</span>
                        <span className="inspector-val">Archive payload to AWS S3 storage</span>
                      </div>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* TAB 3: AGENTS GRID CONTROLLER */}
            {activeTab === 'agents' && (
              <div className="agent-controller-grid">
                {agents.map((agent) => (
                  <div key={agent.id} className="agent-controller-card">
                    <div>
                      {/* Name / Badge */}
                      <div className="agent-card-header">
                        <span className="agent-card-title">{agent.name}</span>
                        <span className={`agent-card-status-pill agent-card-status-${agent.status}`}>
                          <span className="pulse-dot-container" style={{ marginRight: '0.25rem' }}>
                            <span className="pulse-dot-core" style={{ backgroundColor: agent.status === 'active' ? '#4ade80' : 'rgba(255,255,255,0.3)' }} />
                          </span>
                          {agent.status}
                        </span>
                      </div>
                      
                      <div className="agent-card-role">{agent.role}</div>
                    </div>

                    <div>
                      {/* Efficiency bar */}
                      <div className="agent-card-meter-lbl">
                        <span>AGENT RELIABILITY</span>
                        <span>{agent.efficiency}%</span>
                      </div>
                      <div className="agent-card-meter-bg">
                        <div 
                          className="agent-card-meter-bar"
                          style={{ width: `${agent.efficiency}%` }}
                        />
                      </div>

                      {/* Action toggle */}
                      <button
                        onClick={() => toggleAgentStatus(agent.id)}
                        className={`agent-card-toggle-btn ${agent.status === 'active' ? 'agent-btn-suspend' : 'agent-btn-deploy'}`}
                      >
                        {agent.status === 'active' ? (
                          <>
                            <Pause size={12} fill="currentColor" />
                            Suspend Agent
                          </>
                        ) : (
                          <>
                            <Play size={12} fill="currentColor" />
                            Deploy Agent
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: ANALYTICS MOCK */}
            {activeTab === 'analytics' && (
              <div className="analytics-workspace-grid">
                
                {/* Latency telemetry chart */}
                <div className="analytics-chart-card">
                  <div className="chart-card-title">
                    CLUSTER EXECUTION VOLUME (runs/hour)
                  </div>
                  
                  {/* Simulated Chart Bars */}
                  <div className="chart-bars-container">
                    {[34, 45, 68, 80, 52, 41, 62, 85, 95, 110, 78, 92, 120, 142, 118, 95, 104, 138, 148, 160].map((val, idx) => (
                      <div key={idx} className="chart-bar-wrapper">
                        <div 
                          className="chart-bar-core"
                          style={{
                            height: `${(val / 180) * 180}px`,
                          }}
                        >
                          <div className="chart-bar-tooltip">
                            {val}k runs
                          </div>
                        </div>
                        <span className="chart-bar-label">{10 + idx}h</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Efficiency metrics */}
                <div className="analytics-telemetry-stats-card">
                  <div>
                    <div className="chart-card-title">Live Telemetry Stats</div>
                    
                    <div className="telemetry-row">
                      <span className="telemetry-lbl">Active Pipelines</span>
                      <span className="telemetry-val">24 Running</span>
                    </div>
                    <div className="telemetry-row">
                      <span className="telemetry-lbl">Failures / Errors</span>
                      <span className="telemetry-val telemetry-val-alert">0.00% (Last 24h)</span>
                    </div>
                    <div className="telemetry-row">
                      <span className="telemetry-lbl">Token Throttle Rate</span>
                      <span className="telemetry-val">0.0% limits reached</span>
                    </div>
                    <div className="telemetry-row">
                      <span className="telemetry-lbl">Memory Allocation</span>
                      <span className="telemetry-val">1.82 GB / 8.00 GB</span>
                    </div>
                  </div>

                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '1.5rem', lineHeight: 1.4 }}>
                    * Analytics sync runs on sub-seconds websockets using cloudflare durable objects.
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Bottom Bar - Network Status Indicator */}
          <div className="dashboard-footer-status">
            <div className="dashboard-footer-pingbox">
              <span className="pulse-dot-container">
                <span className="pulse-dot-ping dashboard-footer-pulse" />
                <span className="pulse-dot-core" style={{ backgroundColor: '#4ade80' }} />
              </span>
              <span>WS_STREAM_OK // 284MS_PING</span>
            </div>
            <div>
              <span>AWS_REGION_US_EAST_1</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
});
