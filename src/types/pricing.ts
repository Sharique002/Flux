export type Currency = 'USD' | 'EUR' | 'INR';
export type BillingPeriod = 'monthly' | 'annual';
export type PlanTier = 'starter' | 'professional' | 'enterprise';

export interface PlanConfig {
  name: string;
  tagline: string;
  basePriceMonthly: number; // Base price in USD
  features: string[];
  ctaText: string;
  highlighted: boolean;
}

export interface CurrencyConfig {
  symbol: string;
  label: string;
  multiplier: number;
  locale: string;
  code: string;
}

export interface PricingMatrix {
  currencies: Record<Currency, CurrencyConfig>;
  plans: Record<PlanTier, PlanConfig>;
  annualDiscount: number; // e.g., 0.20 for 20% discount
}
