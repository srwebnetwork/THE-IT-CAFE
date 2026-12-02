import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ThemeConfig, PageRoute, ServiceItem } from '../../types';
import { SERVICES } from '../../data/qulandData';

interface ServicesSectionProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceItem) => void;
  services?: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  currentTheme,
  onNavigate,
  onSelectService,
  services = SERVICES
}) => {
  const actualServices = services.filter(s => s.category === 'Hosting' || s.category === 'Services');
  
  // Select top 6 representative offerings across Hosting & Services
  const preferredIds = ['srv-web-design', 'host-app', 'srv-app-dev', 'host-cloud', 'srv-seo', 'host-vps'];
  const topServices = preferredIds
    .map(id => actualServices.find(s => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));
  
  const displayedServices = topServices.length === 6 ? topServices : actualServices.slice(0, 6);

  return (
    <section id="services-section" className="w-full py-16 lg:py-24 bg-[#F9F8FA] border-b border-gray-100">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-xs font-bold uppercase tracking-wider text-[#794AFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Offerings</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828] tracking-tight leading-tight">
              High-Performance Hosting & Professional Digital Services
            </h2>
            <p className="text-sm text-gray-500">
              Reliable cloud infrastructure, bare-metal servers, custom website & app development, and growth marketing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="view-all-services-btn"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#794AFF] hover:bg-[#6838EE] shadow-md shadow-purple-500/20 hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Services Grid (Top 6) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1.5"
            >
              <div>
                {/* Top Icon & Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center p-3 group-hover:scale-110 transition-transform">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {service.category.toLowerCase().includes('ai') && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30">
                        AI Powered
                      </span>
                    )}
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                      service.category === 'Hosting' 
                        ? 'bg-sky-50 text-sky-700 border-sky-200' 
                        : service.category === 'AI Consultation'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-purple-50 text-[#794AFF] border-purple-200'
                    }`}>
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#101828] mb-3 group-hover:text-[#794AFF] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-6">
                  {service.shortDesc}
                </p>
              </div>

              {/* Bottom Learn More Link */}
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                <button
                  onClick={() => {
                    onSelectService(service);
                    onNavigate('service-detail');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#794AFF] group-hover:gap-2.5 transition-all"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <span className="text-[11px] font-medium text-gray-400">
                  {service.features.length} deliverables
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to Explore All Services */}
        <div className="mt-14 pt-10 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white p-8 rounded-3xl border shadow-xs">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-[#101828]">
              Looking for our complete catalog of hosting & digital services?
            </h4>
            <p className="text-xs sm:text-sm text-gray-500">
              Explore all specialized offerings categorized into Hosting Solutions, Professional Digital Services, and AI Consultation.
            </p>
          </div>

          <button
            id="explore-all-services-bottom-btn"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-[#794AFF] hover:bg-[#6838EE] shadow-lg shadow-purple-500/25 hover:shadow-xl transition-all cursor-pointer whitespace-nowrap transform hover:-translate-y-0.5"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
