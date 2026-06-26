import { useState, memo } from 'react';
import { Activity, Mail, CheckCircle } from 'lucide-react';

export const Footer = memo(function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" aria-label="Site Footer">
      <div className="max-container">
        
        {/* Main Grid */}
        <div className="footer-grid">
          
          {/* Brand Info */}
          <div className="footer-brand">
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, '#')}
              className="footer-brand-logo"
              aria-label="FLUX home"
            >
              <div className="footer-brand-logo-icon">
                <Activity size={18} />
              </div>
              <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800 }}>FLUX</span>
            </a>
            
            <p className="footer-brand-desc">
              The enterprise AI orchestration runtime. We enable high-throughput platform teams to design, audit, and deploy autonomous agent pipelines at sub-second speeds.
            </p>

            {/* Status indicator */}
            <div className="footer-status-pill">
              <span className="pulse-dot-container" style={{ marginRight: '0.25rem' }}>
                <span className="pulse-dot-ping footer-status-pulse" />
                <span className="pulse-dot-core" style={{ backgroundColor: '#4ade80' }} />
              </span>
              <span>ALL EDGE SYSTEMS OPERATIONAL</span>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', alignItems: 'center' }}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="GitHub">
                <svg style={{ height: '1rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Twitter">
                <svg style={{ height: '0.85rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn">
                <svg style={{ height: '0.9rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav Links Column 1 - Product */}
          <div className="footer-links-col">
            <h3 className="footer-links-title">Product</h3>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#features" onClick={(e) => handleNavClick(e, '#features')}>Features</a></li>
              <li className="footer-link-item"><a href="#dashboard" onClick={(e) => handleNavClick(e, '#dashboard')}>Console Logs</a></li>
              <li className="footer-link-item"><a href="#workflow" onClick={(e) => handleNavClick(e, '#workflow')}>Pipeline Flow</a></li>
              <li className="footer-link-item"><a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')}>Pricing Engine</a></li>
            </ul>
          </div>

          {/* Nav Links Column 2 - Company */}
          <div className="footer-links-col">
            <h3 className="footer-links-title">Company</h3>
            <ul className="footer-links">
              <li className="footer-link-disabled">About Us</li>
              <li className="footer-link-disabled">Careers (Hiring!)</li>
              <li className="footer-link-disabled">Brand Press</li>
              <li className="footer-link-disabled">Contact Sales</li>
            </ul>
          </div>

          {/* Nav Links Column 3 - Resources */}
          <div className="footer-links-col">
            <h3 className="footer-links-title">Resources</h3>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#faq" onClick={(e) => handleNavClick(e, '#faq')}>FAQ & Support</a></li>
              <li className="footer-link-disabled">API docs (coming soon)</li>
              <li className="footer-link-disabled">Developer Guide</li>
              <li className="footer-link-disabled">Changelog</li>
            </ul>
          </div>

          {/* Newsletter subscription form */}
          <div className="footer-newsletter">
            <h3 className="footer-links-title">Newsletter</h3>
            <p className="footer-newsletter-desc">
              Subscribe to receive updates on edge engine deployments and AI research.
            </p>
            
            <form onSubmit={handleSubmit} className="footer-newsletter-form">
              <div className="footer-newsletter-input-box">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  type="email"
                  id="newsletter-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="footer-newsletter-input"
                  required
                />
                <button
                  type="submit"
                  className="footer-newsletter-btn"
                  aria-label="Subscribe"
                >
                  <Mail size={16} />
                </button>
              </div>
              
              {/* Subscription feedback */}
              {subscribed && (
                <div className="footer-newsletter-success animate-fade-in-up" style={{ animationDuration: '300ms' }}>
                  <CheckCircle size={12} />
                  <span>Subscribed! Check inbox.</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} FLUX AI. Engineered by Sharique. All rights reserved.
          </div>
          <div className="footer-legal">
            <span className="footer-legal-item">Terms of Service</span>
            <span className="footer-legal-item">Privacy Policy</span>
            <span className="footer-legal-item">Trust Center</span>
          </div>
        </div>

      </div>
    </footer>
  );
});
