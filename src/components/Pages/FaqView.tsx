import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Search, Sparkles } from 'lucide-react';
import { ThemeConfig, PageRoute } from '../../types';
import { FAQS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface FaqViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const FaqView: React.FC<FaqViewProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const categories = ['All', 'General', 'Services', 'Pricing', 'Security'];

  const filtered = FAQS.filter(faq => {
    const matchCat = selectedCat === 'All' || faq.category === selectedCat;
    const matchSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div id="faq-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="FAQ & Help Center"
        subtitle="Everything you need to know about our engineering standards, project onboarding, retainer models, and support SLAs."
        badge="Got Questions?"
        currentPageName="FAQ"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20 max-w-4xl space-y-10">
        
        {/* Search & Category Pills */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search frequently asked questions..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 text-sm focus:outline-none focus:border-[#794AFF]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCat === c
                    ? 'bg-[#794AFF] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filtered.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base font-bold text-[#101828]">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform ${isOpen ? 'bg-purple-50 text-[#794AFF] rotate-180' : 'bg-gray-100 text-gray-500'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="p-8 rounded-3xl bg-purple-50 border border-purple-100 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white text-[#794AFF] flex items-center justify-center mx-auto shadow-sm">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#101828]">Still have questions?</h3>
            <p className="text-xs text-gray-600">Can’t find the answer you’re looking for? Chat with our team.</p>
          </div>
          <button
            onClick={() => onNavigate('contact-us')}
            className="px-6 py-3 rounded-full bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95"
          >
            Contact Support Squad
          </button>
        </div>

      </div>
    </div>
  );
};
