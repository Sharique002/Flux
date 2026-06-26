import { useState, memo } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'What is the difference between a static node and an autonomous agent?',
    answer: 'A static node executes a fixed, predefined logic command or API request under precise settings. An autonomous agent uses model reasoning to evaluate unstructured payload context dynamically and make real-time decisions on which paths or nodes to trigger next.',
  },
  {
    id: 2,
    question: 'Does FLUX support SAML/SSO and enterprise security policies?',
    answer: 'Yes. The FLUX console supports SAML, OIDC, and custom Single Sign-On (SSO) protocols. Our platform compiles pipelines into isolated sandboxes with detailed audit trails, role-based access controls (RBAC), and encryption at rest, keeping workflows SOC2 and HIPAA compliant.',
  },
  {
    id: 3,
    question: 'How does self-healing pipeline recovery operate during API failures?',
    answer: 'When a target node or third-party API fails or returns a 5xx error, FLUX halts the immediate chain step. It verifies your validation schema, attempts exponential backoff retries, and, if unresolved, seamlessly routes data to fallback systems while logging notifications to your Slack ops channel.',
  },
  {
    id: 4,
    question: 'Is there a cold-start delay for serverless edge deployments?',
    answer: 'None. Workflows are compiled into highly optimized WebAssembly modules and distributed globally on Cloudflare edge clusters. This ensures execution latency under 124ms with 0ms cold starts, even during massive traffic spikes.',
  },
];

export const FAQ = memo(function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section-wrapper" id="faq">
      <div className="max-container" style={{ maxWidth: '840px' }}>
        
        {/* Section Header */}
        <div className="section-header-block">
          <span className="section-tag">KNOWLEDGE BASE</span>
          <h2 className="section-title">Frequently Asked Questions.</h2>
          <p className="section-desc">
            Everything you need to know about the architecture, security infrastructure, and serverless runtime.
          </p>
        </div>

        {/* Collapsible FAQ Accordion List */}
        <div className="faq-list" role="presentation">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            
            return (
              <div 
                key={faq.id} 
                className={`faq-item ${isOpen ? 'faq-item-active' : ''}`}
              >
                {/* FAQ Header button trigger */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  id={`faq-tab-${faq.id}`}
                >
                  <div className="faq-trigger-left">
                    <HelpCircle size={18} className="faq-trigger-icon" aria-hidden="true" />
                    <span className="faq-question">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className="faq-arrow" 
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>

                {/* FAQ Content Panel */}
                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-tab-${faq.id}`}
                  className="faq-content"
                  style={{
                    maxHeight: isOpen ? '240px' : '0px',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="faq-content-inner">
                    <p className="faq-answer">
                      {faq.answer}
                    </p>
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
