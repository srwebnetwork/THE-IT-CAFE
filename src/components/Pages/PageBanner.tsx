import React from 'react';
import { PageRoute } from '../../types';

interface BreadcrumbItem {
  label: string;
  page?: PageRoute;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  badge?: string;
  currentPageName?: string;
  breadcrumbs?: BreadcrumbItem[];
  onNavigate?: (page: PageRoute) => void;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  title,
  subtitle,
  badge,
  currentPageName,
  breadcrumbs,
  onNavigate
}) => {
  // Default breadcrumbs if not explicitly passed
  const activeTrail: BreadcrumbItem[] = breadcrumbs || [
    { label: 'Home', page: 'home' },
    { label: currentPageName || title }
  ];

  return (
    <div id="h1-breadcrumb" className="relative w-full bg-[#0A0E1A] text-white overflow-hidden border-b border-white/10">
      
      {/* Background Texture & Ambient Lighting from beta.theitcafe.in */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://beta.theitcafe.in/frontend/assets/images/breadcrumb-bg.png"
          alt="Page banner background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-85"
        />
        {/* Modern Radial Glow */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 20%, rgba(121, 74, 255, 0.28) 0%, rgba(10, 14, 26, 0.75) 65%, #0A0E1A 100%)'
          }}
        />
        {/* Subtle decorative grid lines overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      {/* Main Banner Content */}
      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-14 sm:py-18 lg:py-22 text-center flex flex-col items-center justify-center">
        
        {/* Optional Badge */}
        {badge && (
          <div className="mb-3.5 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-[#00DF8E] shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00DF8E] animate-pulse" />
            {badge}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-extrabold text-white tracking-tight leading-tight max-w-4xl drop-shadow-xs">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-3.5 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
            {subtitle}
          </p>
        )}

        {/* Breadcrumb Trail Matching beta.theitcafe.in */}
        <nav aria-label="Breadcrumb" className="mt-5 sm:mt-6 inline-flex items-center gap-2.5 sm:gap-3 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs sm:text-sm font-medium">
          {activeTrail.map((item, idx) => {
            const isLast = idx === activeTrail.length - 1;
            return (
              <React.Fragment key={idx}>
                {item.page && onNavigate && !isLast ? (
                  <button
                    onClick={() => onNavigate(item.page!)}
                    className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span className={isLast ? 'text-[#00DF8E] font-semibold' : 'text-gray-300'}>
                    {item.label}
                  </span>
                )}

                {!isLast && (
                  <svg 
                    width="6" 
                    height="12" 
                    viewBox="0 0 6 12" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-gray-400 opacity-70"
                  >
                    <path 
                      d="M1 1L5 6L1 11" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                  </svg>
                )}
              </React.Fragment>
            );
          })}
        </nav>

      </div>

      {/* Luminous Bottom Border Accent Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/5 sm:w-1/3 h-[1px] bg-gradient-to-r from-transparent via-[#794AFF] to-transparent opacity-90 pointer-events-none" />
    </div>
  );
};
