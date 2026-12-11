import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { ThemeConfig, PageRoute } from '../../types';
import { WORKING_PROCESS, COMPANY_INFO } from '../../data/qulandData';

interface WorkingProcessSectionProps {
  currentTheme: ThemeConfig;
  onNavigate?: (page: PageRoute) => void;
  onOpenQuoteModal?: () => void;
}

export const WorkingProcessSection: React.FC<WorkingProcessSectionProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal
}) => {
  return (
    <section id="working-process-section" className="w-full py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-xs font-bold uppercase tracking-wider text-[#794AFF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Working Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828] tracking-tight leading-tight">
            Efficiency in Motion Navigating the Working Process
          </h2>
          <p className="text-base text-gray-500">
            A battle-tested methodology designed to mitigate risk, accelerate sprint delivery, and guarantee measurable business ROI.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: 3 Process Steps */}
          <div className="lg:col-span-7 space-y-8 relative">
            
            {/* Step Cards */}
            {WORKING_PROCESS.map((item, idx) => (
              <div 
                key={idx}
                className="relative bg-[#F9F8FA] hover:bg-white p-6 sm:p-7 rounded-3xl border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-start gap-5 group"
              >
                {/* Step Number Badge */}
                <div 
                  className="w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center font-extrabold text-xl text-white shadow-md group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: idx === 0 ? currentTheme.primaryColor : idx === 1 ? '#101828' : '#00DF8E' }}
                >
                  {item.step}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#101828] group-hover:text-[#794AFF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('contact-us');
                  } else if (onOpenQuoteModal) {
                    onOpenQuoteModal();
                  }
                }}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#794AFF] hover:gap-3 transition-all"
              >
                <span>Discuss Your Project Process With Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right: Graphic Card with Stats */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-50 bg-gray-100">
                <img
                  src={COMPANY_INFO.workingProcessImg}
                  alt="Working Process Illustration"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80';
                  }}
                />
              </div>

              {/* Floating Quality Assurance Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 hidden sm:flex items-center gap-3 moving-anim">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#00DF8E] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400">Quality Standard</div>
                  <div className="text-sm font-extrabold text-[#101828]">100% Code Tested</div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
