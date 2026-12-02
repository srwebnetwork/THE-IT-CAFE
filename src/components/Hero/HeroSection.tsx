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

            {/* Right Hero Graphic with Technical Cinematic Hover Animatic GIF & Bold Badges */}
            <div className="lg:col-span-6 relative flex justify-center items-center pt-8 lg:pt-0">
              <div className="relative w-full max-w-[480px] lg:max-w-[520px] xl:max-w-[580px] 2xl:max-w-[640px] flex items-center justify-center">
                
                {/* Ambient tech halo backdrop */}
                <div className="absolute w-[360px] sm:w-[420px] lg:w-[460px] xl:w-[520px] 2xl:w-[560px] h-[360px] sm:h-[420px] lg:h-[460px] xl:h-[520px] 2xl:h-[560px] rounded-full bg-gradient-to-tr from-purple-200/40 via-sky-100/30 to-emerald-100/30 border border-purple-100/50 -z-10 shadow-lg blur-xs" />

                {/* Rotating Cyber HUD Rings */}
                <div className="absolute w-[340px] sm:w-[400px] lg:w-[440px] xl:w-[500px] h-[340px] sm:h-[400px] lg:h-[440px] xl:h-[500px] rounded-full border border-dashed border-[#794AFF]/30 animate-hud-spin pointer-events-none -z-5" />
                <div className="absolute w-[280px] sm:w-[320px] lg:w-[360px] xl:w-[400px] h-[280px] sm:h-[320px] lg:h-[360px] xl:h-[400px] rounded-full border border-dashed border-[#00DF8E]/30 animate-hud-spin-rev pointer-events-none -z-5" />

                {/* Interactive Technical Container with Hover Cinematic FX */}
                <div className="group/tech relative w-full flex items-center justify-center cursor-pointer select-none">
                  
                  {/* Modern Tech Vector Hero Illustration */}
                  <img
                    src={COMPANY_INFO.heroMainImg}
                    alt="Digital Technology Agency Solutions"
                    referrerPolicy="no-referrer"
                    className="w-full max-w-[420px] lg:max-w-[460px] xl:max-w-[520px] 2xl:max-w-[580px] h-auto object-contain relative z-10 select-none drop-shadow-2xl transition-all duration-700 group-hover/tech:scale-[1.04] group-hover/tech:-translate-y-2 group-hover/tech:drop-shadow-[0_25px_40px_rgba(121,74,255,0.4)]"
                    onError={(e) => {
                      e.currentTarget.src = '/tech-vector-hero.jpg';
                    }}
                  />

                  {/* Technical Cinematic Animated GIF Overlay */}
                  <img
                    src="/tech-hud-cinematic.gif"
                    alt="Technical HUD Animation"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-55 group-hover/tech:opacity-100 group-hover/tech:scale-105 transition-all duration-500 z-15 select-none"
                  />

                  {/* Sweeping Laser Scan Line with Emerald Neon Glow */}
                  <div className="pointer-events-none absolute inset-x-8 sm:inset-x-12 z-20 overflow-hidden h-[90%] top-[5%]">
                    <div className="w-full animate-laser-sweep relative opacity-70 group-hover/tech:opacity-100 transition-opacity duration-300">
                      <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-[#00DF8E] to-transparent shadow-[0_0_16px_#00DF8E]" />
                      <div className="h-10 w-full bg-gradient-to-t from-transparent via-[#00DF8E]/15 to-transparent" />
                    </div>
                  </div>

                  {/* High-Tech Viewfinder HUD Corner Brackets */}
                  <div className="pointer-events-none absolute inset-4 sm:inset-6 z-20">
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#00DF8E] opacity-60 group-hover/tech:opacity-100 group-hover/tech:w-7 group-hover/tech:h-7 group-hover/tech:border-cyan-400 transition-all duration-300" />
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#00DF8E] opacity-60 group-hover/tech:opacity-100 group-hover/tech:w-7 group-hover/tech:h-7 group-hover/tech:border-cyan-400 transition-all duration-300" />
                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#00DF8E] opacity-60 group-hover/tech:opacity-100 group-hover/tech:w-7 group-hover/tech:h-7 group-hover/tech:border-cyan-400 transition-all duration-300" />
                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#00DF8E] opacity-60 group-hover/tech:opacity-100 group-hover/tech:w-7 group-hover/tech:h-7 group-hover/tech:border-cyan-400 transition-all duration-300" />
                  </div>

                  {/* Cinematic Glare / Shimmer Pass on Hover */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl z-25">
                    <div className="w-[180%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full skew-x-[-25deg] group-hover/tech:translate-x-full transition-transform duration-1000 ease-out" />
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
