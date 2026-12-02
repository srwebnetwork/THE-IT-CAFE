import React from 'react';
import { Sparkles, ArrowRight, Bot, Cpu, TrendingUp } from 'lucide-react';
import { PageRoute, ServiceItem } from '../../types';
import { SERVICES } from '../../data/qulandData';

interface AiServicesSectionProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService?: (service: ServiceItem) => void;
  onOpenQuoteModal?: () => void;
}

export const AiServicesSection: React.FC<AiServicesSectionProps> = ({
  onNavigate,
  onSelectService,
  onOpenQuoteModal
}) => {
  // 3 focused, practical AI-enhanced agency services (10% lighter color tones)
  const aiOfferings = [
    {
      id: 's7',
      icon: Bot,
      iconBg: 'bg-emerald-50/70 text-emerald-500 border border-emerald-100/80',
      badge: 'AI Search',
      title: 'Generative Engine Optimization (GEO)',
      desc: 'Optimizing your brand to be cited and recommended across ChatGPT, Gemini, and AI search engines.',
      tag: 'Search & Visibility'
    },
    {
      id: 's8',
      icon: Cpu,
      iconBg: 'bg-purple-50/70 text-[#8B62FF] border border-purple-100/80',
      badge: 'Smart Workflows',
      title: 'AI-Assisted Marketing & Automation',
      desc: 'Deploying smart automation for faster ad testing, campaign optimization, and lead qualification.',
      tag: 'Growth Automation'
    },
    {
      id: 's9',
      icon: TrendingUp,
      iconBg: 'bg-amber-50/70 text-amber-500 border border-amber-100/80',
      badge: 'Data & Insights',
      title: 'Predictive Analytics & Lead Scoring',
      desc: 'Leveraging intelligent behavioral models to identify high-intent prospects and improve campaign ROI.',
      tag: 'Analytics'
    }
  ];

  return (
    <section id="ai-services-compact" className="w-full py-7 lg:py-10 bg-[#FCFBFE] border-y border-gray-100/90">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Compact Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 lg:mb-7 pb-3.5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-500 border border-purple-100/60 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  AI-Powered Solutions
                </h3>
                <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50/80 text-emerald-600 border border-emerald-200/50">
                  Agency Integrated
                </span>
              </div>
              <p className="text-xs text-gray-500">
                We incorporate practical AI tools into our search, creative, and analytics workflows to accelerate results.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B62FF] hover:text-[#794AFF] transition-colors shrink-0 group self-start sm:self-center"
          >
            <span>View All Agency Services</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* 3 Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {aiOfferings.map((item) => {
            const Icon = item.icon;
            const fullService = SERVICES.find(s => s.id === item.id);

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (fullService && onSelectService) {
                    onSelectService(fullService);
                    onNavigate('service-detail');
                  }
                }}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-purple-200/80 hover:shadow-xs transition-all duration-200 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${item.iconBg} flex items-center justify-center`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-gray-50 text-gray-500 border border-gray-100">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-[#794AFF] transition-colors mb-1.5 leading-snug">
                    {item.title}
                  </h4>

                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-gray-50 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium text-gray-400">
                    {item.tag}
                  </span>
                  <span className="font-medium text-[#8B62FF] group-hover:text-[#794AFF] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-[11px]">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
