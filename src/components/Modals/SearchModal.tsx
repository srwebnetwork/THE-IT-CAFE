import React, { useState } from 'react';
import { Search, X, ArrowRight, Tag, BookOpen, ShoppingBag, Briefcase } from 'lucide-react';
import { PageRoute, ServiceItem, BlogPostItem, ProductItem, PortfolioItem } from '../../types';
import { SERVICES, BLOG_POSTS, PRODUCTS, PORTFOLIO_PROJECTS } from '../../data/qulandData';
import { useLocalization } from '../../context/LocalizationContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectBlog: (post: BlogPostItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectService,
  onSelectBlog
}) => {
  const { formatPrice } = useLocalization();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredServices = q ? SERVICES.filter(s => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)) : [];
  const filteredBlogs = q ? BLOG_POSTS.filter(b => b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q)) : [];
  const filteredProducts = q ? PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) : [];
  const filteredProjects = q ? PORTFOLIO_PROJECTS.filter(p => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)) : [];

  const totalResults = filteredServices.length + filteredBlogs.length + filteredProducts.length + filteredProjects.length;

  return (
    <div id="search-modal-overlay" className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 lg:p-20 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Search Modal Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Search Header Input */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <input
            id="global-search-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, blog articles, store products, projects..."
            className="w-full text-base sm:text-lg text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 space-y-6">
          {!query ? (
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Popular Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {['Website Development', 'SEO Audit', 'UI Design System', 'Cloud Solutions', 'Keyword Research', 'Human Capital'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-[#794AFF] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-10 space-y-2">
              <p className="text-sm font-semibold text-gray-700">No results found for "{query}"</p>
              <p className="text-xs text-gray-500">Try searching for keywords like development, seo, cloud, or ui kit.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Services Results */}
              {filteredServices.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <Tag className="w-3.5 h-3.5 text-[#794AFF]" />
                    <span>Services ({filteredServices.length})</span>
                  </div>
                  <div className="space-y-1">
                    {filteredServices.map(s => (
                      <button
                        key={s.id}
                        onClick={() => {
                          onSelectService(s);
                          onNavigate('service-detail');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-purple-50 flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 group-hover:text-[#794AFF]">{s.title}</div>
                          <div className="text-xs text-gray-500 line-clamp-1">{s.shortDesc}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#794AFF] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Products Results */}
              {filteredProducts.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#00DF8E]" />
                    <span>Store Products ({filteredProducts.length})</span>
                  </div>
                  <div className="space-y-1">
                    {filteredProducts.map(p => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onNavigate('shop');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-emerald-50 flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 group-hover:text-[#00DF8E]">{p.name}</div>
                          <div className="text-xs text-gray-500">{formatPrice(p.price)} — {p.category}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#00DF8E] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Blog Results */}
              {filteredBlogs.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5 text-[#F2844D]" />
                    <span>News & Blogs ({filteredBlogs.length})</span>
                  </div>
                  <div className="space-y-1">
                    {filteredBlogs.map(b => (
                      <button
                        key={b.id}
                        onClick={() => {
                          onSelectBlog(b);
                          onNavigate('blog-detail');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-orange-50 flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 group-hover:text-[#F2844D]">{b.title}</div>
                          <div className="text-xs text-gray-500">{b.date} • {b.category}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#F2844D] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects Results */}
              {filteredProjects.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5 text-[#007AFF]" />
                    <span>Projects & Works ({filteredProjects.length})</span>
                  </div>
                  <div className="space-y-1">
                    {filteredProjects.map(pr => (
                      <button
                        key={pr.id}
                        onClick={() => {
                          onNavigate('portfolio');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 group-hover:text-[#007AFF]">{pr.title}</div>
                          <div className="text-xs text-gray-500">{pr.client} — {pr.category}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#007AFF] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
