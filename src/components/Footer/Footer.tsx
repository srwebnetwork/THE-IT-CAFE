import React, { useState } from 'react';
import { ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { PageRoute, ThemeConfig, ServiceItem } from '../../types';
import { COMPANY_INFO, SERVICES } from '../../data/qulandData';
import { GoogleBusinessMapModal } from '../Modals/GoogleBusinessMapModal';

interface FooterProps {
  currentTheme?: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onSelectService?: (service: ServiceItem) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectService
}) => {
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (serviceTitle: string) => {
    if (onSelectService) {
      const normalized = serviceTitle.toLowerCase();
      const matched = SERVICES.find(s => {
        const title = s.title.toLowerCase();
        if (title === normalized) return true;
        if (normalized.includes('vps') && (title.includes('vps') || title.includes('dedicated'))) return true;
        if (normalized.includes('ssl') && (title.includes('ssl') || title.includes('domain'))) return true;
        if (normalized.includes('seo') && (title.includes('seo') || title.includes('marketing'))) return true;
        if (normalized.includes('adsense') && title.includes('adsense')) return true;
        if (normalized.includes('payment') && (title.includes('payment') || title.includes('billing'))) return true;
        if (normalized.includes('logo') && title.includes('logo')) return true;
        if (normalized.includes('website') && title.includes('website')) return true;
        if (normalized.includes('app') && title.includes('app')) return true;
        if (normalized.includes('ai') && (s.category === 'AI Consultation' || title.includes('ai'))) return true;
        return false;
      });

      if (matched) {
        onSelectService(matched);
        return;
      }
    }
    onNavigate('services');
  };

  return (
    <footer id="main-footer" className="bg-white text-gray-700 pt-14 pb-0 border-t border-gray-100 relative">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Main Footer Body with Brand Area and 4 Parts */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-14">
          
          {/* Brand Info (Left Column) */}
          <div className="md:col-span-12 lg:col-span-4 xl:col-span-3 space-y-4">
            {/* Logo */}
            <button 
              onClick={() => onNavigate('home')} 
              className="flex items-center gap-3 focus:outline-none group"
            >
              <img
                src={COMPANY_INFO.logo}
                alt={COMPANY_INFO.name}
                referrerPolicy="no-referrer"
                className="h-[54px] sm:h-[58px] w-auto max-w-[265px] object-contain object-left transition-transform group-hover:scale-105 drop-shadow-xs"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.endsWith('.svg')) {
                    target.src = '/logo.png';
                  } else if (!target.src.includes('theitcafe.in')) {
                    target.src = 'https://theitcafe.in/wp-content/uploads/2025/04/LOGO-The-IT-Cafe.png';
                  } else {
                    target.style.display = 'none';
                    const fallback = document.getElementById('footer-fallback-brand-logo');
                    if (fallback) fallback.style.display = 'flex';
                  }
                }}
              />
              <div id="footer-fallback-brand-logo" className="hidden items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#794AFF] flex items-center justify-center text-white font-bold text-lg">
                  T
                </div>
                <span className="text-2xl font-extrabold text-[#101828] tracking-tight">
                  THE IT CAFE
                </span>
              </div>
            </button>

            {/* Copyright / Brand Label matching uploaded image */}
            <div className="text-xs text-gray-500 font-medium pt-1">
              <p>© 2026 All Rights Reserved :-</p>
              <a
                href="https://srwebnet.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-bold text-[#101828] hover:text-[#794AFF] hover:underline transition-colors mt-0.5"
              >
                SR WEB NETWORK
              </a>
            </div>

            {/* Real Social Media Icon Buttons - Same Dimensions & Consistent Size */}
            <div className="flex items-center gap-2 pt-2">
              {/* Facebook */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all shadow-2xs hover:shadow-xs active:scale-95"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Twitter / X */}
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="X (Twitter)"
                title="X (Twitter)"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:text-white hover:bg-black hover:border-black transition-all shadow-2xs hover:shadow-xs active:scale-95"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#E4405F] hover:border-[#E4405F] transition-all shadow-2xs hover:shadow-xs active:scale-95"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all shadow-2xs hover:shadow-xs active:scale-95"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#FF0000] hover:border-[#FF0000] transition-all shadow-2xs hover:shadow-xs active:scale-95"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* 4 Parts / Columns matching the uploaded image */}
          <div className="md:col-span-12 lg:col-span-8 xl:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            
            {/* Part 1: Services (Cleaned up to 6 core offerings, aligning height with Solutions) */}
            <div className="space-y-3.5 text-sm">
              <h4 
                onClick={() => onNavigate('services')} 
                className="text-base font-bold text-[#101828] cursor-pointer hover:text-[#794AFF] transition-colors h-7 flex items-center"
                title="View All Services"
              >
                Services
              </h4>
              <ul className="space-y-2.5 text-gray-600 text-sm">
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => handleServiceClick('Application Hosting')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    Application Hosting
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => handleServiceClick('Cloud Hosting')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    Cloud Hosting
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => handleServiceClick('VPS Server & Dedicated Server')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    VPS Server & Dedicated Server
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => handleServiceClick('SSL Certificate & Domain Name')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    SSL Certificate & Domain Name
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => handleServiceClick('Website Designing')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    Website Designing
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => handleServiceClick('App Developement')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    App Developement
                  </button>
                </li>
              </ul>
            </div>

            {/* Part 2: About */}
            <div className="space-y-3.5 text-sm">
              <h4 className="text-base font-bold text-[#101828] h-7 flex items-center">
                About
              </h4>
              <ul className="space-y-2.5 text-gray-600 text-sm">
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('about-us')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    About us
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('about-us')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    Affiliate
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('contact-us')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    Contact
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('terms-conditions')} className="hover:text-lime-600 transition-colors text-left cursor-pointer">
                    Legal
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('faq')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            {/* Part 3: Solutions */}
            <div className="space-y-3.5 text-sm">
              <h4 className="text-base font-bold text-[#101828] h-7 flex items-center">
                Solutions
              </h4>
              <ul className="space-y-2.5 text-gray-600 text-sm">
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('terms-conditions')} className="hover:text-lime-600 transition-colors text-left cursor-pointer">
                    Terms And Conditions
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('privacy-policy')} className="hover:text-lime-600 transition-colors text-left cursor-pointer">
                    Privacy Policy
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('terms-conditions')} className="hover:text-lime-600 transition-colors text-left cursor-pointer">
                    Refund Policy
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('services')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    Multiple Data Center
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('blogs')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    SSDs vs. HDDs
                  </button>
                </li>
                <li className="min-h-[28px] flex items-center">
                  <button onClick={() => onNavigate('portfolio')} className="hover:text-[#794AFF] transition-colors text-left cursor-pointer">
                    View Demo Server
                  </button>
                </li>
              </ul>
            </div>

            {/* Part 4: Contact */}
            <div className="space-y-3.5 text-sm">
              <h4 className="text-base font-bold text-[#101828] h-7 flex items-center">
                Contact
              </h4>
              <div className="space-y-2.5 text-gray-600 text-sm">
                <div 
                  onClick={() => setIsMapModalOpen(true)}
                  className="flex items-start gap-2 p-1.5 -ml-1.5 rounded-xl hover:bg-purple-50/80 transition-all cursor-pointer group"
                  title="Click to view embedded Google Business location"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsMapModalOpen(true);
                    }
                  }}
                >
                  <MapPin className="w-4 h-4 text-[#794AFF] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <p className="leading-snug group-hover:text-[#794AFF] transition-colors text-xs sm:text-sm">
                    Near PNB Alekhbazar, Siju, Kujang, Paradeep, Jagatsinghpur, Odisha, 754141
                  </p>
                </div>
                
                <div className="flex items-center gap-2 min-h-[28px] pl-0.5">
                  <Phone className="w-4 h-4 text-[#794AFF] flex-shrink-0" />
                  <a 
                    href={`tel:+91${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                    className="hover:text-[#794AFF] transition-colors font-medium text-xs sm:text-sm"
                    title={`Call ${COMPANY_INFO.phone}`}
                  >
                    +91 {COMPANY_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2 min-h-[28px] pl-0.5">
                  <Mail className="w-4 h-4 text-[#794AFF] flex-shrink-0" />
                  <a 
                    href={`mailto:${COMPANY_INFO.email}`} 
                    className="hover:text-[#794AFF] transition-colors font-medium break-all text-xs sm:text-sm"
                    title={`Email ${COMPANY_INFO.email}`}
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Full-width stretchable purple bottom bar */}
      <div className="w-full relative bg-[#794AFF] text-white">
        
        {/* Centered Floating Scroll-To-Top Button */}
        <button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="absolute left-1/2 -top-5 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#794AFF] flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform z-20 border-2 border-[#794AFF]"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-medium">
          
          {/* Left copyright */}
          <div className="text-center sm:text-left">
            <span>Copyright 2026, THE IT CAFE. All Rights Reserved.</span>
          </div>

          {/* Right policy links */}
          <div className="flex items-center gap-4 text-white/90 text-xs sm:text-sm">
            <button 
              onClick={() => onNavigate('terms-conditions')}
              className="hover:text-lime-300 transition-colors cursor-pointer"
            >
              Terms And Conditions
            </button>
            <span className="text-white/40">|</span>
            <button 
              onClick={() => onNavigate('privacy-policy')}
              className="hover:text-lime-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-white/40">|</span>
            <button 
              onClick={() => onNavigate('terms-conditions')}
              className="hover:text-lime-300 transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
          </div>

        </div>
      </div>

      {/* Google Business Location Interactive Embed Modal */}
      <GoogleBusinessMapModal 
        isOpen={isMapModalOpen} 
        onClose={() => setIsMapModalOpen(false)} 
      />

    </footer>
  );
};
