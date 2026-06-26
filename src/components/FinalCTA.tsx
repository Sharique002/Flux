import { useRef, useState, memo } from 'react';
import { ArrowRight, Sparkles, Send } from 'lucide-react';

export const FinalCTA = memo(function FinalCTA() {
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = buttonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      setCoords({
        x: x * 0.35,
        y: y * 0.35,
      });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    setCoords({ x: 0, y: 0 });
  };

  const handleScrollToPricing = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#pricing');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="cta-section" id="cta">
      {/* Background radial highlight glow */}
      <div className="cta-glow" aria-hidden="true" />

      {/* Background grid lines for depth */}
      <div className="cta-grid-lines" aria-hidden="true" />

      <div className="cta-content-container">
        
        {/* Sparkle badge */}
        <div className="cta-badge">
          <Sparkles size={14} className="cta-badge-icon" />
          <span className="cta-badge-text">
            Start Orchestrating Today
          </span>
        </div>

        {/* Headline */}
        <h2 className="cta-title">
          Deploy Your First Agent in Minutes.
        </h2>

        {/* Subtext */}
        <p className="cta-desc">
          Unlock sub-second AI automation, self-healing pipeline recovery, and direct regional integrations. Create a free account now or consult our engineers.
        </p>

        {/* Buttons Stack */}
        <div className="cta-buttons">
          
          {/* MAGNETIC BUTTON CONTAINER */}
          <div className="cta-magnetic-wrapper">
            <a
              ref={buttonRef}
              href="#pricing"
              onClick={handleScrollToPricing}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="magnetic-btn"
              style={{
                transform: `translate3d(${coords.x}px, ${coords.y}px, 0)`,
                transition: coords.x === 0 && coords.y === 0 ? 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
              }}
            >
              Start For Free
              <ArrowRight size={16} />
            </a>
          </div>

          <a
            href="#pricing"
            onClick={handleScrollToPricing}
            className="btn-secondary-dark"
          >
            <Send size={14} />
            Schedule Technical Demo
          </a>

        </div>

        {/* Operational disclaimer */}
        <div className="cta-footer-note">
          NO CREDIT CARD REQUIRED. 14-DAY TRIAL FOR ENTERPRISE NODES.
        </div>

      </div>
    </section>
  );
});
