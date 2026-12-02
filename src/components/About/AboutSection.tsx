import React from 'react';
import { ArrowRight, CheckCircle, Award, Users, Clock, ThumbsUp, ShieldCheck, BadgeCheck, Star } from 'lucide-react';
import { ThemeConfig, PageRoute } from '../../types';
import { COMPANY_INFO, FUN_FACTS } from '../../data/qulandData';

interface AboutSectionProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  currentTheme,
  onNavigate
}) => {
  return (
    <section id="about-section" className="w-full py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Thumbnail Images Area */}
          <div className="lg:col-span-6 relative mb-8 sm:mb-12 lg:mb-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Main About Photo */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-50 bg-gray-100">
                <img
                  src={COMPANY_INFO.aboutMainImg}
                  alt="About THE IT CAFE Digital Agency"
                  referrerPolicy="no-referrer"
                  className="w-full h-[380px] sm:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = '/corporate-it-floor.webp';
                  }}
                />
              </div>

              {/* Floating Overlay Client Card with Trust Seal on Profile Pic (Fully Responsive) */}
              <div className="absolute -bottom-6 right-2 xs:right-4 sm:-bottom-8 sm:-right-6 md:-right-8 bg-white/95 sm:bg-white backdrop-blur-sm sm:backdrop-blur-none p-3.5 sm:p-4 md:p-5 rounded-2xl shadow-xl sm:shadow-2xl border border-gray-100/90 max-w-[275px] xs:max-w-[295px] sm:max-w-[320px] z-10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-3xl">
                
                {/* Header: Profile Pic with Trust Seal & Info */}
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="relative flex-shrink-0">
                    <img
                      src={COMPANY_INFO.aboutClientImg}
                      alt="Client Showcase"
                      className="w-12 h-12 sm:w-13 sm:h-13 rounded-full object-cover ring-2 ring-purple-100 shadow-sm"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80';
                      }}
                    />
                    {/* Trust Seal on Profile Pic */}
                    <div 
                      className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-300 text-white flex items-center justify-center ring-2 ring-white shadow-md"
                      title="Verified Trust Seal"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-white drop-shadow-xs" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#101828] truncate">
                      Marketing & Growth
                    </div>
                    <div className="text-xs text-[#00DF8E] font-semibold flex items-center gap-1">
                      <span>Trusted Clients</span>
                    </div>
                  </div>
                </div>

                {/* Subtitle / Ranking Description */}
                <p className="text-xs text-gray-500 leading-relaxed">
                  Consistently ranking in the top 1% of agency partner satisfaction indexes globally.
                </p>

                {/* Guarantee & Rating Row */}
                <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between gap-1.5 text-[10px] sm:text-[11px]">
                  <div className="flex items-center gap-1 text-emerald-700 font-bold">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>Verified Agency Partner</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-700 font-semibold bg-amber-50/90 px-1.5 py-0.5 rounded border border-amber-200/50">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500 flex-shrink-0" />
                    <span>5.0 (Top 1%)</span>
                  </div>
                </div>

              </div>

              {/* Decorative Pill Badge */}
              <div 
                className="absolute -top-4 -left-4 px-4 py-2 rounded-full text-xs font-bold text-white shadow-lg"
                style={{ backgroundColor: currentTheme.primaryColor }}
              >
                16+ Years in Web World
              </div>

            </div>
          </div>

          {/* Right Text & Feature Checklist */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-xs font-bold uppercase tracking-wider text-[#794AFF]">
              <span>About THE IT CAFE</span>
            </div>

            {/* Section Headline */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828] tracking-tight leading-tight">
              One Stop Solution Provider Which Fulfils All Your IT Needs
            </h2>

            {/* Description */}
            <p className="text-base text-gray-600 leading-relaxed">
              Local To Global — We present in all your IT needs. In the web world since <strong>16+ years</strong>, we work on assignments keeping your deadlines in mind and deliver before cutoffs. Powered by <em>SR Web Network — Where Trust Never Compromises</em>.
            </p>

            {/* 4 Feature Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                'One-stop solution for web, apps & hosting',
                'Guaranteed early delivery before deadlines',
                '16+ Years trusted Odisha & global track record',
                '99.9% uptime & 30-day money back guarantee'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm font-semibold text-[#101828]">
                  <CheckCircle className="w-5 h-5 text-[#794AFF] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Learn More Button */}
            <div className="pt-4">
              <button
                id="about-learn-more-btn"
                onClick={() => onNavigate('about-us')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white shadow-md transition-all hover:shadow-lg hover:opacity-95"
                style={{ backgroundColor: currentTheme.primaryColor }}
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Fun Facts Row */}
        <div className="mt-20 pt-12 border-t border-gray-100">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#794AFF] bg-purple-50 px-3 py-1 rounded-full">
              Our Fun Facts
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#101828] mt-2">
              We worked with diverse clients and industries
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FUN_FACTS.map((fact, idx) => {
              const icons = [
                <CheckCircle key="1" className="w-6 h-6 text-[#794AFF]" />,
                <ThumbsUp key="2" className="w-6 h-6 text-[#00DF8E]" />,
                <Clock key="3" className="w-6 h-6 text-[#F2844D]" />,
                <Award key="4" className="w-6 h-6 text-[#007AFF]" />
              ];

              return (
                <div 
                  key={idx}
                  className="bg-[#F9F8FA] hover:bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs hover:shadow-lg transition-all text-center space-y-2 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white mx-auto flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                    {icons[idx % icons.length]}
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#101828] tracking-tight">
                    {fact.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-gray-500">
                    {fact.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
