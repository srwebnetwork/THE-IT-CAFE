import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Globe, Activity, Zap } from 'lucide-react';
import { ThemeConfig } from '../../types';

interface AuditCtaSectionProps {
  currentTheme: ThemeConfig;
  onRunAudit: (url: string) => void;
}

export const AuditCtaSection: React.FC<AuditCtaSectionProps> = ({
  currentTheme,
  onRunAudit
}) => {
  const [websiteUrl, setWebsiteUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = websiteUrl.trim();
    if (clean) {
      onRunAudit(clean);
    }
  };

  const handleQuickDomain = (domain: string) => {
    setWebsiteUrl(domain);
    onRunAudit(domain);
  };

  return (
    <section id="audit-cta-section" className="w-full pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-11 lg:pb-13 bg-gradient-to-br from-[#0D121F] via-[#121524] to-[#0A0718] text-white relative overflow-hidden border-t border-b border-gray-800/60">
      
      {/* Background Ambient Glow Effects */}
      <div 
        className="absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: currentTheme.primaryColor }}
      />
      <div 
        className="absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ backgroundColor: currentTheme.accentColor }}
      />
      
      {/* Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4 sm:space-y-4.5">
        
        {/* Top Badge (Single clean badge) */}
        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-bold text-white border border-white/15 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#00DF8E]" />
            <span>Instant Full-Stack Audit Engine</span>
          </div>
        </div>

        {/* Headline adjusted to 1 single line on desktop */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[2.15rem] xl:text-[2.45rem] font-extrabold text-white tracking-tight leading-snug max-w-5xl lg:max-w-6xl mx-auto whitespace-normal lg:whitespace-nowrap">
          Get your free website development audit & speed roadmap
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Input your business domain below to calculate Domain Authority (DA), Technical Authority (TA), Google Core Web Vitals, and full-stack code optimizations.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 p-1.5 sm:p-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6)] focus-within:border-white/40 focus-within:ring-2 focus-within:ring-[#794AFF]/40 transition-all">
            <div className="flex items-center gap-2 pl-3 w-full">
              <Globe className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                id="audit-website-url-input"
                type="text"
                required
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="Enter domain (e.g. theitcafe.in, stripe.com)"
                className="w-full py-2.5 bg-transparent text-white placeholder-gray-400 text-sm focus:outline-none"
              />
            </div>
            <button
              id="audit-submit-btn"
              type="submit"
              className="w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-xl text-sm font-bold text-white shadow-lg transition-all hover:opacity-95 transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: currentTheme.primaryColor }}
            >
              <span>Audit Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Quick Sample Domain Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-400 pt-0.5">
          <span className="text-gray-500 font-medium">Quick sample:</span>
          {['theitcafe.in', 'srwebnet.in', 'jobswallah.online'].map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => handleQuickDomain(domain)}
              className="px-2.5 py-0.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer text-xs"
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Metric Highlights & Guarantees */}
        <div className="pt-2 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto text-left">
          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold mb-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>DA Score</span>
            </div>
            <p className="text-[11px] text-gray-400">Domain Authority & link equity analysis</p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-purple-400 font-bold mb-0.5">
              <Zap className="w-3.5 h-3.5" />
              <span>TA Architecture</span>
            </div>
            <p className="text-[11px] text-gray-400">Technical authority, crawl & server speed</p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold mb-0.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Core Web Vitals</span>
            </div>
            <p className="text-[11px] text-gray-400">LCP, INP, CLS & TTFB benchmarks</p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
            <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-bold mb-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SSL & Schema</span>
            </div>
            <p className="text-[11px] text-gray-400">100% free with instant PDF export</p>
          </div>
        </div>

      </div>
    </section>
  );
};
