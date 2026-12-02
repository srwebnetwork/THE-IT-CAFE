import React, { useState } from 'react';
import { Sparkles, ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import { ThemeConfig, PageRoute, PortfolioItem } from '../../types';
import { PORTFOLIO_PROJECTS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface PortfolioViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal
}) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);

  const filters = ['All', 'Web Development', 'SEO & Marketing', 'AI Software', 'Cloud Solutions', 'UI/UX Design', 'Branding'];

  const filteredProjects = selectedFilter === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <div id="portfolio-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Our Portfolio"
        subtitle="A curated showcase of transformative enterprise web platforms, custom CMS portals, and high-velocity growth marketing campaigns."
        badge="Selected Works"
        currentPageName="Portfolio"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20 space-y-12">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedFilter === f
                  ? 'bg-[#794AFF] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer group transform hover:-translate-y-1"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full bg-white/95 text-[#101828] shadow-sm">
                  {project.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-400">
                    {project.client} • {project.year}
                  </div>
                  <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#794AFF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-50">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#101828] to-[#161519] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Have an innovative product in mind?</h3>
            <p className="text-xs sm:text-sm text-gray-400">Let’s engineer a tailored web solution and go-to-market strategy together.</p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="px-8 py-4 rounded-full text-sm font-bold text-white shadow-md hover:opacity-95 flex-shrink-0"
            style={{ backgroundColor: currentTheme.primaryColor }}
          >
            Start Your Project
          </button>
        </div>
      </div>

      {/* Project Quick View Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setActiveProject(null)} />
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6 sm:p-8 z-10 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#794AFF]">{activeProject.category}</span>
                <h3 className="text-2xl font-extrabold text-[#101828]">{activeProject.title}</h3>
              </div>
              <button onClick={() => setActiveProject(null)} className="p-2 text-gray-400 hover:text-black">
                ✕
              </button>
            </div>

            <div className="aspect-16/9 rounded-2xl overflow-hidden">
              <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#101828]">Project Summary</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{activeProject.summary}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-[#101828]">Deliverables Provided</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeProject.deliverables.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-[#00DF8E]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setActiveProject(null);
                onOpenQuoteModal();
              }}
              className="w-full py-3 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95"
            >
              Request Similar Project Scoping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
