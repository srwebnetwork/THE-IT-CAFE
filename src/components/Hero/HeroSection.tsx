import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import Swiper from 'swiper';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { ThemeConfig, PageRoute } from '../../types';
import { COMPANY_INFO, PARTNER_LOGOS } from '../../data/qulandData';
import { InteractiveGrid } from './InteractiveGrid';

interface HeroSectionProps {
  currentTheme?: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenAuditModal?: () => void;
  onRunAudit?: (domain: string) => void;
  onOpenQuoteModal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenQuoteModal
}) => {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiperInstance = new Swiper(swiperRef.current, {
      modules: [Autoplay],
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: false,
      navigation: false,
      breakpoints: {
        640: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 5,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 6,
          spaceBetween: 50,
        },
      },
    });

    return () => {
      swiperInstance.destroy(true, true);
    };
  }, []);
  return (
    <section id="hero-section" className="relative w-full bg-white border-b border-gray-100">
      
      {/* Upper Hero Header area - strictly contains the interactive modern grid */}
      <div className="relative overflow-hidden pt-8 sm:pt-12 pb-4 sm:pb-6 lg:pb-8">
        
        {/* Clickable Interactive Background Grid - only covers upper hero header */}
        <InteractiveGrid className="z-0" />

        {/* Subtle ambient lavender glow behind hero */}
        <div 
          className="absolute top-1/4 right-1/4 w-[480px] h-[480px] rounded-full blur-3xl opacity-30 pointer-events-none -z-0 bg-purple-200/50"
        />

        <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-6 space-y-6 xl:space-y-8 text-left">
              
              {/* Bold Colored Text Background Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {/* 10% Lighter Styled Green, Cherry Red, Yellow Highlight Text Backgrounds */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#10B981]/90 text-white shadow-xs shadow-emerald-500/20 hover:scale-105 transition-transform cursor-default">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse" />
                  Website Engineering
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E11D48]/90 text-white shadow-xs shadow-rose-500/20 hover:scale-105 transition-transform cursor-default">
                  ★ Top Agency
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#F59E0B]/90 text-gray-950 shadow-xs shadow-amber-500/20 hover:scale-105 transition-transform cursor-default">
                  ⚡ High Speed 99+
                </span>
              </div>

              {/* Main H1 Headline with WEB badge and italic development agency */}
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] xl:text-[62px] 2xl:text-[70px] font-extrabold text-[#101828] tracking-tight leading-[1.1]">
                We're Modern &<br />
                effective{' '}
                <span className="bg-gradient-to-r from-[#794AFF] via-[#6366F1] to-[#0284C7] text-white px-3.5 py-0.5 rounded-xl inline-block my-1 shadow-md border border-white/20 font-black">
                  WEB
                </span>
                <br />
                <span className="italic font-bold text-[#101828]">development agency</span>
              </h1>

              {/* Subtitle with vertical blue left accent border and 10% lighter styled text backgrounds */}
              <div className="border-l-2 border-[#0080FF] pl-4 max-w-xl xl:max-w-2xl">
                <p className="text-sm sm:text-base xl:text-lg text-gray-600 leading-relaxed font-normal">
                  Here, We craft <span className="px-2.5 py-0.5 rounded-md bg-[#10B981]/90 text-white font-medium shadow-xs inline-block">custom web platforms</span> & leverage <span className="px-2.5 py-0.5 rounded-md bg-[#E11D48]/90 text-white font-medium shadow-xs inline-block">modern engineering stacks</span> to propel brands towards exponential growth.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-6 pt-2">
                <div className="relative inline-flex items-center group">
                  {/* Calmed slow-blinking background gradient aura */}
                  <div 
                    aria-hidden="true" 
                    className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] animate-quote-glow -z-10 pointer-events-none" 
                  />

                  <button
                    id="hero-primary-cta"
                    onClick={() => {
                      if (onOpenQuoteModal) {
                        onOpenQuoteModal();
                      } else {
                        onNavigate('contact');
                      }
                    }}
                    className="relative inline-flex items-center gap-2 px-5 py-2.5 xl:px-6 xl:py-3 rounded-full text-xs xl:text-sm font-bold text-white animate-quote-gradient border border-white/25 shadow-[0_8px_22px_-4px_rgba(79,70,229,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_12px_28px_-4px_rgba(6,182,212,0.4)] active:scale-95 cursor-pointer overflow-hidden"
                  >
                    {/* Calmed slow-blinking glowing beacon */}
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40 duration-1000" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white shadow-xs" />
                    </span>
                    <span className="tracking-wide">Get A Quote</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />

                    {/* Subtle sweeping light sheen */}
                    <span className="absolute inset-0 w-1/2 h-full bg-white/15 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                  </button>
                </div>

                <button
                  id="hero-secondary-cta"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm xl:text-base font-semibold text-[#101828] hover:text-[#794AFF] transition-colors group"
                >
                  <span className="underline decoration-transparent group-hover:decoration-current transition-all">Our Services</span>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-[#794AFF] transition-colors" />
                </button>
              </div>

            </div>

            {/* Right Hero Graphic with Clean Barcode-Style Scan Effect */}
            <div className="lg:col-span-6 relative flex justify-center items-center pt-6 lg:pt-0">
              <div className="relative w-full max-w-[460px] lg:max-w-[500px] xl:max-w-[560px] 2xl:max-w-[620px] aspect-square flex items-center justify-center">
                
                {/* Static ambient tech halo backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 sm:inset-8 rounded-full bg-gradient-to-tr from-purple-200/40 via-sky-100/30 to-emerald-100/30 border border-purple-100/50 z-0 shadow-lg blur-xs"
                />

                {/* Static Technical Container with Barcode-Style Scanner Overlay */}
                <div className="relative w-full h-full flex items-center justify-center select-none z-10">
                  
                  {/* Modern Tech Vector Hero Illustration (Static, No Auto-Motion, No Hover Zoom) */}
                  <img
                    src="/tech-vector-hero.png?v=2"
                    alt="Digital Technology Agency Solutions"
                    referrerPolicy="no-referrer"
                    className="w-[92%] h-[92%] object-contain relative z-10 select-none drop-shadow-[0_18px_32px_rgba(15,23,42,0.16)]"
                    onError={(e) => {
                      e.currentTarget.src = COMPANY_INFO.heroMainImg;
                    }}
                  />

                  {/* Barcode-Style Laser Scan Beam */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 sm:inset-x-14 inset-y-8 z-20 overflow-hidden rounded-2xl"
                  >
                    <div className="absolute inset-x-0 top-0 animate-laser-sweep">
                      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#00DF8E] to-transparent shadow-[0_0_12px_2px_rgba(0,223,142,0.85)]" />
                      <div className="h-7 w-full bg-gradient-to-b from-[#00DF8E]/20 to-transparent" />
                    </div>
                  </div>

                  {/* Static Barcode Scanner Viewfinder Corner Brackets */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-5 sm:inset-7 z-20">
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#00DF8E]/70" />
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#00DF8E]/70" />
                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#00DF8E]/70" />
                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#00DF8E]/70" />
                  </div>

                </div>

              </div>
            </div>


          </div>
        </div>
      </div>

      {/* Todo: clients - Home One Client Slider matching beta.theitcafe.in */}
      <section id="home-one-client" className="relative z-10 bg-white border-t border-gray-100">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto 2xl:px-[152px] md:px-10 py-6 sm:py-8 lg:py-9 px-5 overflow-x-hidden">
          <p className="text-sm sm:text-base text-gray-500 font-medium mb-3 sm:mb-4 text-center tracking-normal">
            We’ve more than 1250+ global clients
          </p>

          <div ref={swiperRef} className="w-full h1-partner_slider swiper overflow-hidden">
            <div className="swiper-wrapper flex items-center">
              {PARTNER_LOGOS.map((logo, idx) => (
                <div key={idx} className="swiper-slide client-item flex justify-center items-center">
                  <a 
                    href="#" 
                    onClick={(e) => e.preventDefault()} 
                    aria-label={`partner-${idx + 1}`}
                    className="flex items-center justify-center transition-all duration-300 hover:scale-105"
                  >
                    <img
                      src={logo}
                      alt={`Partner ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="max-h-8 sm:max-h-9 md:max-h-10 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="text-xs font-bold text-gray-400 tracking-wider">PARTNER 0${idx + 1}</span>`;
                        }
                      }}
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </section>
  );
};
