import type { PricingMatrix } from '../types/pricing';

export const pricingMatrix: PricingMatrix = {
  currencies: {
    USD: {
      symbol: '$',
      label: 'USD ($)',
      multiplier: 1.0,
      locale: 'en-US',
      code: 'USD',
    },
    EUR: {
      symbol: '€',
      label: 'EUR (€)',
      multiplier: 0.92,
      locale: 'de-DE',
      code: 'EUR',
    },
    INR: {
      symbol: '₹',
      label: 'INR (₹)',
      multiplier: 83.0,
      locale: 'en-IN',
      code: 'INR',
    },
  },
  plans: {
    starter: {
      name: 'Starter',
      tagline: 'Orchestrate workflows and automate core tasks.',
      basePriceMonthly: 49,
      ctaText: 'Start Free Trial',
      highlighted: false,
      features: [
        '5 Active AI Agent nodes',
        '10,000 runs per month',
        'Standard workflow designer',
        'Core analytics dashboard',
        'Email & community support',
      ],
    },
    professional: {
      name: 'Professional',
      tagline: 'Advanced intelligence for scaling operations.',
      basePriceMonthly: 199,
      ctaText: 'Deploy Now',
      highlighted: true,
      features: [
        '25 Active AI Agent nodes',
        '100,000 runs per month',
        'Live business intelligence logs',
        'Custom Webhook integrations',
        'Priority Slack & email support',
        'Workflow version history (30 days)',
      ],
    },
    enterprise: {
      name: 'Enterprise',
      tagline: 'Dedicated infrastructure for mission-critical automation.',
      basePriceMonthly: 799,
      ctaText: 'Contact Sales',
      highlighted: false,
      features: [
        'Unlimited AI Agent nodes',
        'Unlimited monthly runs',
        'Custom LLM fine-tuning & RAG integrations',
        'Single Sign-On (SSO) & audit logs',
        'Dedicated Solutions Engineer support',
        '99.99% Uptime SLA agreement',
        'On-premise deployment options',
      ],
    },
  },
  annualDiscount: 0.20, // 20% off
};
