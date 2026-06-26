import { memo } from 'react';

const COMPANIES = [
  {
    name: 'Vercel',
    logo: (
      <svg style={{ height: '1.25rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 22.525H0L12 1.475L24 22.525Z" />
      </svg>
    ),
  },
  {
    name: 'Stripe',
    logo: (
      <svg style={{ height: '1.25rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 40 18" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 9.255c0-4.636-2.28-6.953-6.527-6.953-4.225 0-6.797 2.457-6.797 6.953 0 4.887 2.476 7.022 6.845 7.022 1.944 0 3.738-.507 4.966-1.218l.05-.03.208-1.503-.058.026a11.1 11.1 0 01-4.25 1.042c-2.828 0-4.015-1.12-4.078-3.565h12.834c.038-.344.053-1.077.053-1.396v-.378zm-12.83-1.428c.088-2.15 1.15-3.078 3.498-3.078 2.215 0 3.328.91 3.328 3.078H27.17zM18.847 4.09c0-.756-.566-1.34-1.442-1.34h-4.385v13.064h3.76V8.349c0-1.895 1.488-2.607 2.067-2.607.72 0 1.258.423 1.258 1.144v8.928h3.763v-9.52c0-3.056-1.874-4.204-5.02-4.204-1.92 0-3.518.723-5.001 2.03V2.75h-3.76v13.064h3.763V8.895c0-1.96 1.472-2.736 2.064-2.736.723 0 1.258.426 1.258 1.144V15.8h3.763V7.2c0-1.933-1.082-3.11-3.348-3.11zM10.1 7.21c0-1.286-.943-2.072-2.61-2.072-1.135 0-2.308.28-3.075.698l-.05.029-.26-1.474.057-.024a10.87 10.87 0 013.918-.756c3.218 0 5.674 1.705 5.674 5.378V15.8h-3.65v-1.168h-.056c-.66.822-1.91 1.488-3.553 1.488C2.535 16.12 1 14.538 1 12.392c0-2.368 1.83-3.606 5.485-3.606h3.615V7.21zm-3.615 3.327c-1.92 0-2.522.613-2.522 1.63 0 .907.675 1.498 2.06 1.498 1.673 0 2.946-1.026 2.946-2.536V10.54h-2.484z" />
      </svg>
    ),
  },
  {
    name: 'Linear',
    logo: (
      <svg style={{ height: '1.25rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 8.586V5z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    name: 'Notion',
    logo: (
      <svg style={{ height: '1.25rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.17 2.22c.28-.2.7-.22.99-.05l14.85 8.7a.82.82 0 0 1 .42.71v9.64a.82.82 0 0 1-.41.7l-14.85 8.7a.82.82 0 0 1-1.24-.71V2.93c0-.29.17-.56.42-.71z" />
      </svg>
    ),
  },
  {
    name: 'Apple',
    logo: (
      <svg style={{ height: '1.25rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 170 170" xmlns="http://www.w3.org/2000/svg">
        <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.38.13-9.13-1.9-14.28-6.07-3.57-2.9-7.51-7.7-11.83-14.39-9.48-14.85-14.22-30.41-14.22-46.68 0-14.18 3.96-26.12 11.88-35.83 7.91-9.7 17.51-14.6 28.79-14.7 5.47 0 11.2 1.48 17.2 4.43 5.99 2.96 10.15 4.44 12.49 4.44 1.9 0 5.86-1.39 11.88-4.18 6.02-2.79 11.53-4.08 16.53-3.85 16.18 1.45 28.5 7.64 36.95 18.57-14.5 8.71-21.64 20.67-21.42 35.88.22 11.39 4.39 21.05 12.5 28.98 8.12 7.93 17.75 12.18 28.89 12.74-.78 2.87-1.89 6.23-3.32 10.06zM119.22 17.84c0-7.81 2.8-15.11 8.4-20.9 5.6-5.78 12.63-9.01 20.08-9.7 0.81 8.16-2.02 15.69-7.74 21.46-5.72 5.77-12.87 8.97-20.74 9.14z" />
      </svg>
    ),
  },
  {
    name: 'Google',
    logo: (
      <svg style={{ height: '1.25rem', width: 'auto', fill: 'currentColor' }} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.24 10.285V14.4h6.887c-.648 2.427-2.677 4.115-5.647 4.115-3.645 0-6.604-2.959-6.604-6.6s2.959-6.6 6.604-6.6c1.65 0 3.136.61 4.29 1.623l3.076-3.076C18.777 2.052 15.688 1 12.24 1c-6.075 0-11 4.925-11 11s4.925 11 11 11c6.353 0 10.56-4.469 10.56-10.75 0-.726-.065-1.426-.188-2.075H12.24Z" />
      </svg>
    ),
  },
];

export const TrustedCompanies = memo(function TrustedCompanies() {
  return (
    <section className="trusted-section" aria-labelledby="marquee-title">
      <div className="max-container" style={{ marginBottom: '1.5rem' }}>
        <p id="marquee-title" className="trusted-title">
          TRUSTED BY ELITE PLATFORM AND INFRASTRUCTURE TEAMS
        </p>
      </div>

      {/* Marquee Wrapper */}
      <div className="marquee-container">
        {/* Left/Right Fade Out Overlays */}
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />

        {/* Marquee Track */}
        <div className="marquee-track">
          {/* First set of logos */}
          {COMPANIES.map((company, index) => (
            <div 
              key={`logo-1-${index}`} 
              className="marquee-logo-item"
              title={company.name}
            >
              {company.logo}
              <span className="marquee-logo-txt">{company.name}</span>
            </div>
          ))}
          {/* Duplicate set of logos for infinite seamless loop */}
          {COMPANIES.map((company, index) => (
            <div 
              key={`logo-2-${index}`} 
              className="marquee-logo-item"
              title={company.name}
            >
              {company.logo}
              <span className="marquee-logo-txt">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
