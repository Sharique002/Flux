import { useState, useEffect, memo } from 'react';
import { Menu, X, Activity } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar = memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    const sections = ['features', 'dashboard', 'workflow', 'pricing', 'faq'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div 
        id="scroll-progress" 
        style={{ width: `${scrollProgress}%` }} 
        aria-hidden="true" 
      />

      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : 'navbar-unscrolled'}`}>
        <div className="navbar-container">
          
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, '#')}
            className="navbar-logo-link"
            aria-label="FLUX home"
          >
            <div className="navbar-logo-icon">
              <Activity size={18} className="animate-pulse" />
            </div>
            <span className="navbar-logo-txt">FLUX</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="navbar-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`navbar-link ${isActive ? 'navbar-link-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Launch Console CTA */}
          <a
            href="#pricing"
            onClick={(e) => handleNavClick(e, '#pricing')}
            className="btn btn-primary navbar-desktop-cta"
          >
            Launch Console
          </a>

          {/* Mobile Hamburguer trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="navbar-mobile-toggle"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="mobile-drawer animate-fade-in-up" style={{ animationDuration: '300ms' }}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`mobile-drawer-link ${isActive ? 'mobile-drawer-link-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mobile-drawer-cta">
              <a
                href="#pricing"
                onClick={(e) => handleNavClick(e, '#pricing')}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Launch Console
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
});
