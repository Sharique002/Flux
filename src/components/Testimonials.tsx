import { memo } from 'react';
import { Quote, Sparkles, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: 'FLUX resolved our distributed workflow bottlenecks overnight. We swapped out our complex Celery pipelines for FLUX serverless agents, reducing our core data ingestion latency by 84% while cutting node costs in half.',
    author: 'Sarah Jenkins',
    role: 'VP of Platform Infrastructure',
    company: 'Fintech Platform',
    rating: 5,
  },
  {
    id: 2,
    quote: 'The self-healing workflow logic is a game-changer. When third-party CRM webhooks drift or API connections drop, FLUX automatically retries and swaps fallback routes. We have not had a silent sync crash in six months.',
    author: 'Marcus Vance',
    role: 'Chief Technology Officer',
    company: 'SecureFintech Corp',
    rating: 5,
  },
  {
    id: 3,
    quote: 'With configuration-driven pipelines, our product teams build and deploy automated analytics loops without custom coding. The real-time telemetry console gives us perfect transparency over token spending and usage.',
    author: 'Elena Rostova',
    role: 'Director of Operations Engineering',
    company: 'Linear-like Tech',
    rating: 5,
  },
];

export const Testimonials = memo(function Testimonials() {
  return (
    <section className="section-wrapper" id="testimonials" style={{ backgroundColor: 'rgba(217, 232, 226, 0.1)' }}>
      <div className="max-container">
        
        {/* Section Header */}
        <div className="section-header-block">
          <span className="section-tag">CUSTOMER TRUST</span>
          <h2 className="section-title">Approved by Platform Engineers.</h2>
          <p className="section-desc">
            Billion-dollar tech enterprises trust FLUX to handle their mission-critical business automation. Here is what leading architects are saying.
          </p>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="testimonial-card"
            >
              {/* Quote details */}
              <div>
                
                {/* Quote Icon & Stars */}
                <div className="testimonial-card-hdr">
                  <div className="testimonial-quote-icon">
                    <Quote size={28} fill="currentColor" style={{ opacity: 0.3 }} />
                  </div>
                  
                  {/* Stars list */}
                  <div className="testimonial-stars" aria-label={`Rated ${t.rating} out of 5 stars`}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="testimonial-star-icon" />
                    ))}
                  </div>
                </div>

                {/* Quote text */}
                <p className="testimonial-quote">
                  "{t.quote}"
                </p>

              </div>

              {/* Author details */}
              <div className="testimonial-author-box">
                {/* Avatar */}
                <div className="testimonial-avatar">
                  {t.author.split(' ').map((n) => n[0]).join('')}
                </div>

                <div>
                  <div className="testimonial-author-name">
                    {t.author}
                  </div>
                  <div className="testimonial-author-role">
                    {t.role}, <span>{t.company}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Small trust caption */}
        <div className="testimonials-footer-note">
          <Sparkles size={14} className="testimonials-footer-note-sparkle" />
          <span>ZERO SPONSORED CONTENT. REAL PRODUCT FEEDBACK FROM THE FIELD.</span>
        </div>

      </div>
    </section>
  );
});
