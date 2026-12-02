import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Filter } from 'lucide-react';
import { ThemeConfig, PageRoute, ServiceItem } from '../../types';
import { SERVICES } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface ServicesViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenQuoteModal: () => void;
  services?: ServiceItem[];
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  currentTheme,
  onNavigate,
  onSelectService,
  onOpenQuoteModal,
  services = SERVICES
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'hosting' | 'services' | 'ai'>('all');

  const hostingServices = services.filter(s => s.category === 'Hosting');
  const otherServices = services.filter(s => s.category === 'Services');
  const aiServices = services.filter(s => s.category === 'AI Consultation');
  const actualServices = [...hostingServices, ...otherServices, ...aiServices];

  const displayedServices = activeTab === 'all'
    ? actualServices
    : activeTab === 'hosting'
      ? hostingServices
      : activeTab === 'services'
        ? otherServices
        : aiServices;

  return (
    <div id="services-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Our Services"
        subtitle="Explore our comprehensive suite of high-performance hosting solutions, end-to-end digital services, and cutting-edge AI consultation."
        badge="Enterprise Solutions"
        currentPageName="Services"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-14 lg:py-20 space-y-12">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            id="tab-all-services"
            onClick={() => setActiveTab('all')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#101828] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Offerings ({actualServices.length})
          </button>

          <button
            id="tab-hosting-services"
            onClick={() => setActiveTab('hosting')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'hosting'
                ? 'bg-[#1AB7DB] text-white shadow-md shadow-sky-500/20'
                : 'bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-100'
            }`}
          >
            <span>1. Hosting ({hostingServices.length})</span>
          </button>

          <button
            id="tab-digital-services"
            onClick={() => setActiveTab('services')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'services'
                ? 'bg-[#794AFF] text-white shadow-md shadow-purple-500/20'
                : 'bg-purple-50 text-[#794AFF] hover:bg-purple-100 border border-purple-100'
            }`}
          >
            <span>2. Services ({otherServices.length})</span>
          </button>

          <button
            id="tab-ai-services"
            onClick={() => setActiveTab('ai')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'ai'
                ? 'bg-[#10B981] text-white shadow-md shadow-emerald-500/20'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>3. AI Consultation ({aiServices.length})</span>
          </button>
        </div>

        {/* When 'All' is selected, display with 3 categorized sections */}
        {activeTab === 'all' ? (
          <div className="space-y-16">
            {/* Category 1: Hosting Section */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-gray-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-600 border border-sky-100 text-xs font-bold uppercase tracking-wider mb-2">
                    <span>Category 1</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
                    Hosting Solutions
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Application Hosting, Cloud Hosting, VPS Server, Dedicated Server, SSL Certificate & Domain Name
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-600 self-start sm:self-auto">
                  {hostingServices.length} Hosting Solutions
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {hostingServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onSelectService={onSelectService}
                    onNavigate={onNavigate}
                    onOpenQuoteModal={onOpenQuoteModal}
                    badgeColor="bg-sky-50 text-sky-700 border-sky-200"
                    accentColor="#1AB7DB"
                  />
                ))}
              </div>
            </div>

            {/* Category 2: Services Section */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-gray-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-[#794AFF] border border-purple-100 text-xs font-bold uppercase tracking-wider mb-2">
                    <span>Category 2</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
                    Professional Services
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Website Designing, App Developement, SEO, Digital Marketing, Adsense / Admob, Payment Gateway / Billing & Graphics Design
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-600 self-start sm:self-auto">
                  {otherServices.length} Digital Services
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onSelectService={onSelectService}
                    onNavigate={onNavigate}
                    onOpenQuoteModal={onOpenQuoteModal}
                    badgeColor="bg-purple-50 text-[#794AFF] border-purple-200"
                    accentColor="#794AFF"
                  />
                ))}
              </div>
            </div>

            {/* Category 3: AI Consultation Section */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-gray-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    <span>Category 3</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
                    AI Consultation
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Generative Engine Optimization (GEO), AI Marketing & Automation, Predictive Analytics, and Enterprise AI Strategy
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
                  {aiServices.length} AI Solutions
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {aiServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onSelectService={onSelectService}
                    onNavigate={onNavigate}
                    onOpenQuoteModal={onOpenQuoteModal}
                    badgeColor="bg-emerald-50 text-emerald-700 border-emerald-200"
                    accentColor="#10B981"
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Filtered View (Hosting, Services, or AI Consultation) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelectService={onSelectService}
                onNavigate={onNavigate}
                onOpenQuoteModal={onOpenQuoteModal}
                badgeColor={
                  service.category === 'Hosting'
                    ? 'bg-sky-50 text-sky-700 border-sky-200'
                    : service.category === 'AI Consultation'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-purple-50 text-[#794AFF] border-purple-200'
                }
                accentColor={
                  service.category === 'Hosting'
                    ? '#1AB7DB'
                    : service.category === 'AI Consultation'
                      ? '#10B981'
                      : '#794AFF'
                }
              />
            ))}
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#101828] to-[#161519] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Need a custom hosting or digital development package?</h3>
            <p className="text-xs sm:text-sm text-gray-400">Our engineers will construct a dedicated infrastructure & deliverables roadmap tailored to your business.</p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="px-8 py-4 rounded-full text-sm font-bold text-white shadow-md hover:opacity-95 flex-shrink-0 cursor-pointer"
            style={{ backgroundColor: currentTheme.primaryColor }}
          >
            Get Custom Proposal
          </button>
        </div>
      </div>
    </div>
  );
};

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (service: ServiceItem) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
  badgeColor: string;
  accentColor: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onSelectService,
  onNavigate,
  onOpenQuoteModal,
  badgeColor,
  accentColor
}) => {
  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="w-14 h-14 rounded-2xl bg-purple-50/60 flex items-center justify-center p-3 group-hover:scale-110 transition-transform">
            <img
              src={service.icon}
              alt={service.title}
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${badgeColor}`}>
            {service.category}
          </span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-[#101828] mb-2 group-hover:text-[#794AFF] transition-colors">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed line-clamp-3">
            {service.shortDesc}
          </p>
        </div>

        {/* Features checklist preview */}
        <div className="space-y-2 pt-2 border-t border-gray-100">
          {service.features.slice(0, 3).map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-gray-600 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00DF8E] flex-shrink-0" />
              <span className="truncate">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100 mt-6 flex items-center justify-between">
        <button
          onClick={() => {
            onSelectService(service);
            onNavigate('service-detail');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#794AFF] group-hover:gap-2.5 transition-all cursor-pointer"
        >
          <span>Learn Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onOpenQuoteModal}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 cursor-pointer"
        >
          Book Service
        </button>
      </div>
    </div>
  );
};
