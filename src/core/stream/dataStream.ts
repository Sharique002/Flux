import type { IStreamSource, IncomingBatch, IncomingRow } from '../types/telemetry';

export class DataStream implements IStreamSource {
  private timerId: ReturnType<typeof setInterval> | null = null;
  private onBatchCallback: ((batch: IncomingBatch) => void) | null = null;
  private intervalMs = 200;
  private isStreamActive = false;

  private agents = ['SysHook', 'LeadScout', 'ReasoningEngine', 'ActionRouter', 'TriageBot', 'SentiAnalyzer'];
  private statuses = ['info', 'success', 'warn'];
  private countries = ['US', 'DE', 'IN', 'GB', 'JP', 'CA', 'FR', 'AU', 'SG', 'BR'];
  private departments = ['Engineering', 'Sales', 'Support', 'Finance', 'Legal', 'Marketing'];
  
  private messages: Record<string, string[]> = {
    SysHook: [
      'Webhook listener registered on /v1/events',
      'Ingested new payload from segment.io webhooks',
      'Dispatched Slack notify alert to sales-ops channels',
      'API gateway received authentication request from client_id: ext_812',
      'Resolved CORS handshake for external gateway validation'
    ],
    LeadScout: [
      'LeadScout agent activated. Scanning incoming queue...',
      'Identified 3 qualified prospects (Vercel, Stripe, Linear)',
      'Enriching prospect metadata via LinkedIn APIs',
      'Prospect evaluation metric score calculated at 0.94',
      'Scraped company size and funding details for prospect Stripe'
    ],
    ReasoningEngine: [
      'Optimizing query pathways for faster response times',
      'Generated summary vectors for unstructured feedback logs',
      'Analyzing cognitive tree branches for decision logic',
      'Executed semantic similarity lookup on vector database',
      'Refining model context bounds for system orchestrator'
    ],
    ActionRouter: [
      'CRM records updated. HubSpot sync successful.',
      'Synchronized Elasticsearch telemetry logs with backup node',
      'Routed incoming support ticket to high-priority queue',
      'Triggered automated email sequence for starter tier upgrade',
      'Completed database transaction commit for billing update'
    ],
    TriageBot: [
      'TriageBot scan completed. Ticket routing initialized.',
      'Detected billing anomaly in incoming ticket #9821',
      'Assigned ticket to tech-support-tier-3 channel',
      'Extracted keywords: [invoice, billing, payment_failure]',
      'Auto-replied with standard enterprise SLA guarantee response'
    ],
    SentiAnalyzer: [
      'Analyzing live traffic density. Load balancer scale verified',
      'Feedback logs classified: Sentiment score +0.88 (Positive)',
      'Identified frustration pattern in pricing page interaction',
      'Aggregating hourly NPS sentiment metrics',
      'Real-time customer feedback analysis completed'
    ]
  };

  public start(onBatch: (batch: IncomingBatch) => void): void {
    if (this.isStreamActive) return;
    
    this.onBatchCallback = onBatch;
    this.isStreamActive = true;
    
    this.timerId = setInterval(() => {
      this.tick();
    }, this.intervalMs);
  }

  public stop(): void {
    if (!this.isStreamActive) return;
    
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isStreamActive = false;
  }

  public isActive(): boolean {
    return this.isStreamActive;
  }

  private tick(): void {
    if (!this.onBatchCallback) return;

    // Generate between 1 to 8 logs per batch
    const count = Math.floor(Math.random() * 8) + 1;
    const data: IncomingRow[] = [];
    const timestamp = Date.now();

    for (let i = 0; i < count; i++) {
      const agent = this.agents[Math.floor(Math.random() * this.agents.length)];
      const agentMessages = this.messages[agent];
      const message = agentMessages[Math.floor(Math.random() * agentMessages.length)];
      const status = this.statuses[Math.floor(Math.random() * this.statuses.length)];
      const country = this.countries[Math.floor(Math.random() * this.countries.length)];
      const department = this.departments[Math.floor(Math.random() * this.departments.length)];
      
      const metricValue = Math.random() * 100;
      const revenue = Math.random() > 0.4 ? Math.round(Math.random() * 150 * 100) / 100 : 0.0;

      data.push({
        timestamp,
        agent,
        status,
        message,
        metricValue,
        country,
        department,
        revenue
      });
    }

    const batch: IncomingBatch = {
      batchId: `batch-${timestamp}-${Math.floor(Math.random() * 1000)}`,
      timestamp,
      data
    };

    try {
      this.onBatchCallback(batch);
    } catch (e) {
      console.error('DataStream Callback Error:', e);
    }
  }
}
