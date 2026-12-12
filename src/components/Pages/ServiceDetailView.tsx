import React from 'react';
import { ArrowLeft, CheckCircle2, Sparkles, Phone, Mail, ArrowRight } from 'lucide-react';
import { ThemeConfig, PageRoute, ServiceItem } from '../../types';
import { SERVICES, COMPANY_INFO } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface ServiceDetailViewProps {
  currentTheme: ThemeConfig;
  service: ServiceItem | null;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenQuoteModal: (serviceTitle?: string) => void;
  services?: ServiceItem[];
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  currentTheme,
  service,
  onNavigate,
  onSelectService,
  onOpenQuoteModal,
  services = SERVICES
}) => {
  const currentService = service || services[0];

  const relatedServices = services
    .filter(s => s.id !== currentService.id && (s.category === currentService.category || s.category === 'Hosting' || s.category === 'Services'))
    .slice(0, 3);

  return (
    <div id="service-detail-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title={currentService.title}
        subtitle={currentService.shortDesc}
        badge={currentService.category}
        currentPageName={currentService.title}
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Services', page: 'services' },
          { label: currentService.title }
        ]}
        onNavigate={onNavigate}
      />

      {/* Main Detail Body */}
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Hero Image */}
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-16/9 bg-gray-100">
              <img
                src={currentService.image}
                alt={currentService.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
                Service Architecture & Strategic Capabilities
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                {currentService.fullDesc}
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                {currentService.shortDesc}
              </p>
            </div>

            {/* Core Deliverables */}
            <div className="p-8 rounded-3xl bg-[#F9F8FA] border border-gray-100 space-y-4">
              <h3 className="text-xl font-bold text-[#101828]">
                What You Receive With This Service
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentService.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-gray-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#00DF8E] flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Services */}
            <div className="space-y-4 pt-6 border-t border-gray-100">
              <h3 className="text-xl font-bold text-[#101828]">
                Related Agency Solutions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedServices.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      onSelectService(rel);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-[#794AFF] shadow-xs hover:shadow-md cursor-pointer transition-all space-y-2"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center p-2">
                      <img src={rel.icon} alt={rel.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="text-sm font-bold text-[#101828] line-clamp-1">{rel.title}</div>
                    <div className="text-xs text-[#794AFF] font-semibold flex items-center gap-1">
                      <span>View details</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Action Card */}
            <div className="p-7 rounded-3xl bg-white border border-gray-100 shadow-xl space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#794AFF]">Consultation</span>
                <h3 className="text-xl font-extrabold text-[#101828]">Ready to Accelerate?</h3>
                <p className="text-xs text-gray-500">Book an upfront scoping call with our technical director.</p>
              </div>

              <button
                onClick={() => onOpenQuoteModal(service.title)}
                className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white shadow-md hover:opacity-95 flex items-center justify-center gap-2"
                style={{ backgroundColor: currentTheme.primaryColor }}
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-4 border-t border-gray-100 space-y-3 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#00DF8E]" />
                  <span>
                    Direct Hotline:{' '}
                    <a 
                      href={`tel:+91${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                      className="font-semibold text-gray-800 hover:text-[#794AFF] transition-colors"
                      title={`Call ${COMPANY_INFO.phone}`}
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#794AFF]" />
                  <a 
                    href={`mailto:${COMPANY_INFO.email}`} 
                    className="font-semibold text-gray-800 hover:text-[#794AFF] transition-colors"
                    title={`Email ${COMPANY_INFO.email}`}
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Service Navigation List Categorized */}
            <div className="p-6 rounded-3xl bg-[#F9F8FA] border border-gray-100 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    Hosting Solutions ({services.filter(s => s.category === 'Hosting').length})
                  </h4>
                </div>
                <div className="space-y-1">
                  {services.filter(s => s.category === 'Hosting').map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        onSelectService(s);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full text-left p-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                        currentService.id === s.id
                          ? 'bg-white text-sky-600 font-bold shadow-xs border-l-2 border-sky-500'
                          : 'text-gray-700 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">{s.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200/60">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#794AFF]">
                    Digital Services ({services.filter(s => s.category === 'Services').length})
                  </h4>
                </div>
                <div className="space-y-1">
                  {services.filter(s => s.category === 'Services').map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        onSelectService(s);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full text-left p-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                        currentService.id === s.id
                          ? 'bg-white text-[#794AFF] font-bold shadow-xs border-l-2 border-[#794AFF]'
                          : 'text-gray-700 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">{s.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200/60">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    AI Consultation ({services.filter(s => s.category === 'AI Consultation').length})
                  </h4>
                </div>
                <div className="space-y-1">
                  {services.filter(s => s.category === 'AI Consultation').map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        onSelectService(s);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full text-left p-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                        currentService.id === s.id
                          ? 'bg-white text-emerald-700 font-bold shadow-xs border-l-2 border-emerald-500'
                          : 'text-gray-700 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">{s.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
