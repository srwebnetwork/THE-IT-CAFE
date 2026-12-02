import React from 'react';
import { Mail, Twitter, Linkedin, Github, Sparkles, ArrowRight } from 'lucide-react';
import { ThemeConfig, PageRoute } from '../../types';
import { TEAM_MEMBERS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface TeamsViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const TeamsView: React.FC<TeamsViewProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal
}) => {
  return (
    <div id="teams-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Our Team"
        subtitle="A world-class collective of engineers, designers, researchers, and growth strategists dedicated to your digital success."
        badge="World-Class Specialists"
        currentPageName="Team"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20 space-y-16">
        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-100 shadow-xs hover:shadow-xl hover:border-purple-200 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gray-50 relative border border-gray-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = '/team-rrs.webp';
                  }}
                />
              </div>

              <div className="pt-4 pb-1 text-center space-y-1.5 flex-1 flex flex-col justify-start">
                <h3 className="text-base sm:text-lg font-bold text-[#101828] group-hover:text-[#794AFF] transition-colors">
                  {member.name}
                </h3>
                <div className="text-xs font-bold text-[#794AFF]">
                  {member.role}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed pt-1">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Join our team banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-purple-50 border border-purple-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-bold text-[#794AFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>We're Hiring</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
              Want to build the future of digital software with us?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We offer remote-first flexibility, competitive equity packages, and dedicated continuous learning stipends.
            </p>
          </div>

          <button
            onClick={() => onNavigate('contact-us')}
            className="px-7 py-3.5 rounded-full bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95 flex-shrink-0 flex items-center gap-2"
          >
            <span>View Open Positions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
