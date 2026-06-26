import { useState, memo, useEffect, useRef } from 'react';
import { pricingMatrix } from '../data/pricingData';
import type { Currency, BillingPeriod, PlanTier } from '../types/pricing';
import { Check, ShieldCheck, Zap } from 'lucide-react';

// Pub-Sub Pricing Store to completely isolate currency/billing states from component rendering
class PricingStore {
  private listeners = new Set<() => void>();
  private currency: Currency = 'USD';
  private billingPeriod: BillingPeriod = 'monthly';

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  getCurrency() {
    return this.currency;
  }

  setCurrency(c: Currency) {
    if (this.currency !== c) {
      this.currency = c;
      this.notify();
    }
  }

  getBillingPeriod() {
    return this.billingPeriod;
  }

  setBillingPeriod(p: BillingPeriod) {
    if (this.billingPeriod !== p) {
      this.billingPeriod = p;
      this.notify();
    }
  }
}

const pricingStore = new PricingStore();

// 2. Isolated PriceText Component (Only this component rerenders inside the card)
export const PriceText = memo(function PriceText({ planId }: { planId: PlanTier }) {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    return pricingStore.subscribe(() => {
      forceUpdate((prev) => prev + 1);
    });
  }, []);

  const currency = pricingStore.getCurrency();
  const billingPeriod = pricingStore.getBillingPeriod();

  const plan = pricingMatrix.plans[planId];
  const currencyConfig = pricingMatrix.currencies[currency];
  
  let price = plan.basePriceMonthly * currencyConfig.multiplier;
  
  if (billingPeriod === 'annual') {
    price = price * (1 - pricingMatrix.annualDiscount);
  }

  const formattedPrice = new Intl.NumberFormat(currencyConfig.locale, {
    style: 'currency',
    currency: currencyConfig.code,
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <div className="price-container">
      <div className="price-val-row">
        <span className="price-number">
          {formattedPrice}
        </span>
        <span className="price-period">
          / mo
        </span>
      </div>
      <span className="price-subtext">
        {billingPeriod === 'annual' ? `Billed Annually (-20% applied)` : 'Billed Monthly'}
      </span>
    </div>
  );
});

// 3. Isolated Currency Selector Component
const CurrencySelector = memo(function CurrencySelector() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleClick = (cur: Currency, e: React.MouseEvent<HTMLButtonElement>) => {
    pricingStore.setCurrency(cur);
    
    // Toggle active class inside DOM manually to bypass React render cycle completely
    if (containerRef.current) {
      const buttons = containerRef.current.querySelectorAll('.pricing-pill-btn');
      buttons.forEach((btn) => {
        btn.classList.remove('pricing-pill-btn-active');
        btn.setAttribute('aria-checked', 'false');
      });
    }
    const currentTarget = e.currentTarget;
    currentTarget.classList.add('pricing-pill-btn-active');
    currentTarget.setAttribute('aria-checked', 'true');
  };

  return (
    <div 
      ref={containerRef}
      className="pricing-pill-selector"
      role="radiogroup"
      aria-label="Currency option picker"
    >
      {(Object.keys(pricingMatrix.currencies) as Currency[]).map((cur) => (
        <button
          key={cur}
          role="radio"
          aria-checked={cur === 'USD'}
          onClick={(e) => handleClick(cur, e)}
          className={`pricing-pill-btn ${cur === 'USD' ? 'pricing-pill-btn-active' : ''}`}
        >
          {cur}
        </button>
      ))}
    </div>
  );
});

// 4. Isolated Billing Selector Component
const BillingSelector = memo(function BillingSelector() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleClick = (period: BillingPeriod, e: React.MouseEvent<HTMLButtonElement>) => {
    pricingStore.setBillingPeriod(period);
    
    // Toggle active class inside DOM manually to bypass React render cycle completely
    if (containerRef.current) {
      const buttons = containerRef.current.querySelectorAll('.pricing-pill-btn');
      buttons.forEach((btn) => {
        btn.classList.remove('pricing-pill-btn-active');
        btn.setAttribute('aria-checked', 'false');
      });
    }
    const currentTarget = e.currentTarget;
    currentTarget.classList.add('pricing-pill-btn-active');
    currentTarget.setAttribute('aria-checked', 'true');
  };

  return (
    <div 
      ref={containerRef}
      className="pricing-pill-selector"
      role="radiogroup"
      aria-label="Billing frequency options"
    >
      <button
        role="radio"
        aria-checked="true"
        onClick={(e) => handleClick('monthly', e)}
        className="pricing-pill-btn pricing-pill-btn-active"
      >
        Monthly
      </button>
      <button
        role="radio"
        aria-checked="false"
        onClick={(e) => handleClick('annual', e)}
        className="pricing-pill-btn"
      >
        Annual
        <span className="pricing-pill-discount">
          -20%
        </span>
      </button>
    </div>
  );
});

// 5. Pricing Card Component (Completely Static Props! Never rerenders on state change)
interface PricingCardProps {
  planId: PlanTier;
}

const PricingCard = memo(function PricingCard({ planId }: PricingCardProps) {
  const plan = pricingMatrix.plans[planId];

  return (
    <div className={`pricing-card ${plan.highlighted ? 'pricing-card-highlighted' : ''}`}>
      {/* Popular Highlight Ribbon */}
      {plan.highlighted && (
        <span className="pricing-card-ribbon">
          RECOMMENDED
        </span>
      )}

      {/* Header Info */}
      <div>
        <div className="pricing-card-hdr">
          <h3 className="pricing-card-name">
            {plan.name}
          </h3>
          {planId === 'enterprise' && <ShieldCheck size={20} className="text-[var(--highlight-color)]" style={{ color: 'var(--highlight-color)' }} />}
          {planId === 'professional' && <Zap size={18} fill="var(--accent-color)" className="text-[var(--accent-color)]" style={{ color: 'var(--accent-color)' }} />}
        </div>
        <p className="pricing-card-tagline">
          {plan.tagline}
        </p>

        {/* Price display (ISOLATED CONSUMER) */}
        <PriceText planId={planId} />

        {/* Features List */}
        <ul className="pricing-features-list" aria-label={`Features of FLUX ${plan.name} plan`}>
          {plan.features.map((feature, index) => (
            <li key={index} className="pricing-feature-item">
              <span className="pricing-feature-check" aria-hidden="true">
                <Check size={12} strokeWidth={3} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <a
        href="#pricing"
        className={`pricing-card-cta ${plan.highlighted ? 'pricing-cta-highlighted' : 'pricing-cta-standard'}`}
      >
        {plan.ctaText}
      </a>

    </div>
  );
});

// 6. PricingEngine Container Component
export const PricingEngine = memo(function PricingEngine() {
  return (
    <PricingProviderWrapper>
      <section className="section-wrapper" id="pricing">
        <div className="max-container">
          
          {/* Section Title */}
          <div className="section-header-block">
            <span className="section-tag">TRANSPARENT PRICING</span>
            <h2 className="section-title">Flexible Plans, Zero Complexities.</h2>
            <p className="section-desc">
              Choose the tier that matches your scale. Save 20% by deploying annual instances. Dynamic regional pricing automatically adjusted based on local exchange rates.
            </p>
          </div>

          {/* Selectors Bar */}
          <div className="pricing-selectors-bar">
            <div className="pricing-select-col">
              <span className="pricing-select-lbl">Select Billing Cycle</span>
              <BillingSelector />
            </div>
            <div className="pricing-select-col">
              <span className="pricing-select-lbl">Select Currency</span>
              <CurrencySelector />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="pricing-cards-grid">
            <PricingCard planId="starter" />
            <PricingCard planId="professional" />
            <PricingCard planId="enterprise" />
          </div>

        </div>
      </section>
    </PricingProviderWrapper>
  );
});

// Wrapper to satisfy the configuration driven matrix provider
function PricingProviderWrapper({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
