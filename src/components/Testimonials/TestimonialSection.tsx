import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';
import { ThemeConfig } from '../../types';
import { TESTIMONIALS, COMPANY_INFO } from '../../data/qulandData';

interface TestimonialSectionProps {
  currentTheme: ThemeConfig;
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({
  currentTheme: _currentTheme
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeItem = TESTIMONIALS[activeIndex] || TESTIMONIALS[0];

  const PREVIEW_COUNT = 6;

  // Window of exactly 6 avatars previewed on the page, dynamically synced with activeIndex
  const getVisibleThumbnails = () => {
    if (TESTIMONIALS.length <= PREVIEW_COUNT) {
      return TESTIMONIALS.map((item, idx) => ({ item, index: idx }));
    }

    let start = activeIndex - Math.floor(PREVIEW_COUNT / 2);
    if (start < 0) {
      start = 0;
    } else if (start + PREVIEW_COUNT > TESTIMONIALS.length) {
      start = TESTIMONIALS.length - PREVIEW_COUNT;
    }

    return TESTIMONIALS.slice(start, start + PREVIEW_COUNT).map((item, offset) => ({
      item,
      index: start + offset
    }));
  };

  return (
    <section id="testimonial-section" className="w-full pt-8 sm:pt-10 lg:pt-12 pb-14 lg:pb-18 bg-[#F9F8FA] border-b border-gray-100 overflow-hidden">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Section Header - Single line title & decreased upside padding */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-xs font-bold uppercase tracking-wider text-[#794AFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CLIENT ENDORSEMENTS</span>
            </div>
            <h2 className="text-2xl sm:text-[28px] md:text-3xl lg:text-[34px] font-extrabold text-[#101828] tracking-tight leading-snug sm:whitespace-nowrap">
              Customer Say About Our Services
            </h2>
          </div>

          {/* Right Navigation: Previous & Next Controls */}
          <div className="flex items-center gap-3">
            <button
              id="testimonial-prev-btn"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full bg-white text-gray-700 hover:text-[#794AFF] border border-gray-200 hover:border-[#794AFF] shadow-xs hover:shadow-md transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="testimonial-next-btn"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full bg-white text-gray-700 hover:text-[#794AFF] border border-gray-200 hover:border-[#794AFF] shadow-xs hover:shadow-md transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Testimonial Card & Visual Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Testimonial Card */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-gray-100/80 shadow-xl relative min-h-[340px] flex flex-col justify-between">
            {/* Decorative quotation icon in upper right */}
            <Quote className="w-16 h-16 text-[#794AFF]/10 absolute top-8 right-8 pointer-events-none select-none" />

            <div className="relative z-10 space-y-6">
              {/* Star Ratings (Accurately reflects user's actual rating, e.g. 3, 4, or 5 stars) & Verified Review text */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1" aria-label={`${activeItem.rating ?? 5} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((starNum) => {
                    const isFilled = starNum <= (activeItem.rating ?? 5);
                    return (
                      <Star
                        key={starNum}
                        className={`w-5 h-5 ${
                          isFilled
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-gray-100 text-gray-300'
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-500 tracking-wide">
                  Verified Client Review
                </span>
              </div>

              {/* Quote text */}
              <blockquote className="text-xl sm:text-2xl font-medium text-[#101828] leading-relaxed italic">
                "{activeItem.comment}"
              </blockquote>
            </div>

            {/* Author Info below divider */}
            <div className="relative z-10 pt-6 mt-6 border-t border-gray-100 flex items-center gap-4">
              <img
                src={activeItem.avatar}
                alt={activeItem.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-gray-100 flex-shrink-0"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80';
                }}
              />
              <div>
                <div className="text-lg font-bold text-[#101828]">
                  {activeItem.name}
                </div>
                <div className="text-xs sm:text-sm font-medium text-gray-500">
                  {activeItem.role} • <span className="text-[#794AFF] font-semibold">{activeItem.company}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Visual Image & Client Avatar Selector Row (Previewing exactly 6) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={COMPANY_INFO.testimonialMainImg}
                alt="Client Reviews"
                className="w-full h-[280px] sm:h-[320px] object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80';
                }}
              />
            </div>

            {/* Avatar thumbnail selector - exactly 6 previewed on page and fully synced */}
            <div className="flex items-center justify-center gap-2 sm:gap-2.5 pt-1">
              {getVisibleThumbnails().map(({ item, index }) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={item.id}
                    id={`testimonial-dot-${index}`}
                    onClick={() => setActiveIndex(index)}
                    className={`relative p-0.5 rounded-full transition-all cursor-pointer ${
                      isActive 
                        ? 'ring-3 ring-[#794AFF] ring-offset-2 scale-110 shadow-sm' 
                        : 'opacity-60 hover:opacity-100 hover:scale-105'
                    }`}
                    title={`${item.name} (${item.company})`}
                    aria-label={`Select review by ${item.name}`}
                  >
                    <img
                      src={item.avatar}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80';
                      }}
                    />
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

