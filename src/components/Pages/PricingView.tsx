import React, { useState } from 'react';
import { Check, X, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { ThemeConfig, PageRoute } from '../../types';
import { PRICING_PLANS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';
import { useLocalization } from '../../context/LocalizationContext';

interface PricingViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const PricingView: React.FC<PricingViewProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal
}) => {
  const { formatPrice } = useLocalization();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div id="pricing-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Pricing Plans"
        subtitle="Choose a retainer or sprint package that scales alongside your digital footprint. No hidden setup fees."
        badge="Simple & Transparent"
        currentPageName="Pricing"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20 space-y-12">
        {/* Monthly vs Yearly Toggle */}
        <div className="flex items-center justify-center gap-3">
          <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-[#101828]' : 'text-gray-400'}`}>
            Billed Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-14 h-8 rounded-full bg-[#794AFF] p-1 relative transition-colors focus:outline-none"
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <span className={`text-sm font-bold ${billingCycle === 'yearly' ? 'text-[#101828]' : 'text-gray-400'}`}>
              Billed Annually
            </span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-[#00DF8E] uppercase">
              Save 20%
            </span>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : Math.round(plan.yearlyPrice / 12);

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.isPopular
                    ? 'bg-[#101828] text-white shadow-2xl scale-105 border-2 border-[#794AFF]'
                    : 'bg-white text-gray-900 border border-gray-100 shadow-sm hover:shadow-xl'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#794AFF] text-white text-xs font-bold shadow-md">
                    Most Popular Choice
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    <p className={`text-xs mt-1 ${plan.isPopular ? 'text-gray-400' : 'text-gray-500'}`}>
                      {plan.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">{formatPrice(price)}</span>
                    <span className={`text-xs font-medium ${plan.isPopular ? 'text-gray-400' : 'text-gray-500'}`}>
                      / month
                    </span>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-100/10">
                    <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Included Capabilities
                    </div>
                    {plan.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs font-medium">
                        {f.included ? (
                          <Check className="w-4 h-4 text-[#00DF8E] flex-shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-gray-400/50 flex-shrink-0" />
                        )}
                        <span className={!f.included ? 'opacity-40 line-through' : ''}>
                          {f.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    onClick={onOpenQuoteModal}
                    className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 ${
                      plan.isPopular
                        ? 'bg-[#794AFF] text-white hover:opacity-95'
                        : 'bg-[#101828] text-white hover:bg-black'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 text-center">
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <ShieldCheck className="w-8 h-8 text-[#00DF8E] mx-auto" />
            <h4 className="text-sm font-bold text-[#101828]">Guaranteed Satisfaction</h4>
            <p className="text-xs text-gray-500">Full 30-day money back guarantee if sprint milestones are missed.</p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <Sparkles className="w-8 h-8 text-[#794AFF] mx-auto" />
            <h4 className="text-sm font-bold text-[#101828]">No Lock-In Contracts</h4>
            <p className="text-xs text-gray-500">Upgrade, downgrade, or pause your subscription with 1-click notice.</p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <Check className="w-8 h-8 text-[#F2844D] mx-auto" />
            <h4 className="text-sm font-bold text-[#101828]">Custom Invoicing</h4>
            <p className="text-xs text-gray-500">Automated VAT invoices, PO billing, and wire transfer options available.</p>
          </div>
        </div>

      </div>
    </div>
  );
};
