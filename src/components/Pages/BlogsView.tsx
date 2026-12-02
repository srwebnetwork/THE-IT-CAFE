import React, { useState, useEffect, useRef } from 'react';
import { Calendar, User, ArrowRight, Search, Sparkles, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { ThemeConfig, PageRoute, BlogPostItem } from '../../types';
import { BLOG_POSTS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface BlogsViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onSelectBlog: (post: BlogPostItem) => void;
  blogs?: BlogPostItem[];
}

const ITEMS_PER_PAGE = 10;

export const BlogsView: React.FC<BlogsViewProps> = ({
  currentTheme,
  onNavigate,
  onSelectBlog,
  blogs = BLOG_POSTS
}) => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const categories = [
    'All',
    'IT Design Solutions',
    'Web Design & Development',
    'Business & Strategy',
    'SEO & Marketing'
  ];

  // Filter posts
  const filtered = blogs.filter((post) => {
    const matchCat = selectedCat === 'All' || post.category.toLowerCase().includes(selectedCat.toLowerCase());
    const matchSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  // Reset to page 1 on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCat, searchQuery]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentArticles = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      if (gridTopRef.current) {
        gridTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div id="blogs-page" className="w-full bg-[#FAFAFC]">
      {/* Header Banner */}
      <PageBanner
        title="News & Articles"
        subtitle="Explore our latest strategic insights, architectural guides, software performance tactics, and growth experiments."
        badge="Agency Publication"
        currentPageName="Blogs"
        onNavigate={onNavigate}
      />

      {/* Full Page Content Container - No Sidebar */}
      <div 
        ref={gridTopRef} 
        className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10 lg:py-16 space-y-10"
      >
        {/* Horizontal Filter & Search Toolbar */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Categories Horizontal Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#794AFF] text-white shadow-sm shadow-purple-500/25'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & Count */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <span className="text-xs font-semibold text-gray-500 whitespace-nowrap hidden sm:inline-block">
              {filtered.length} {filtered.length === 1 ? 'Article' : 'Articles'}
            </span>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-xs focus:bg-white focus:outline-none focus:border-[#794AFF] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2 Horizontal Lines Grid: 5 Articles per Line (10 Total per Page) */}
        {currentArticles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 xl:gap-6">
            {currentArticles.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100/80 shadow-xs hover:shadow-xl hover:border-purple-200 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="aspect-16/10 overflow-hidden bg-gray-100 relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&auto=format&fit=crop&q=80';
                      }}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[#101828] text-[11px] font-bold shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-2.5">
                    {/* Meta Info */}
                    <div className="flex items-center gap-2 text-[11px] text-gray-500 font-medium">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#794AFF]" />
                        <span>{post.date}</span>
                      </div>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    {/* Article Title */}
                    <h3 className="text-sm xl:text-[15px] font-bold text-[#101828] group-hover:text-[#794AFF] transition-colors leading-snug line-clamp-2">
                      <button
                        onClick={() => {
                          onSelectBlog(post);
                          onNavigate('blog-detail');
                        }}
                        className="text-left w-full cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h3>

                    {/* Short Excerpt */}
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-4 pb-4 pt-3 border-t border-gray-50 flex items-center justify-between mt-2">
                  <button
                    onClick={() => {
                      onSelectBlog(post);
                      onNavigate('blog-detail');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#794AFF] group-hover:gap-2 transition-all cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {post.tags[0] && (
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-gray-50 text-gray-600 font-medium">
                      #{post.tags[0]}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-20 text-center space-y-4 bg-white rounded-3xl border border-gray-100 p-8">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-[#101828]">No articles found</h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              We couldn't find any articles matching your search query "{searchQuery}". Try selecting a different category or clearing your search.
            </p>
            <button
              onClick={() => {
                setSelectedCat('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#794AFF] shadow-sm hover:bg-[#683bdf] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Paging Controls */}
        {totalPages > 1 && (
          <div className="pt-4 border-t border-gray-200/70 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Range Counter */}
            <div className="text-xs text-gray-500 font-medium">
              Showing <span className="font-bold text-[#101828]">{startIndex + 1}</span>–
              <span className="font-bold text-[#101828]">{Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)}</span> of{' '}
              <span className="font-bold text-[#101828]">{filtered.length}</span> articles (Page {currentPage} of {totalPages})
            </div>

            {/* Pagination Navigation */}
            <div className="flex items-center gap-2">
              {/* Previous Button */}
              <button
                id="blog-pagination-prev"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  currentPage === 1
                    ? 'text-gray-300 bg-gray-100 cursor-not-allowed'
                    : 'text-gray-700 bg-white border border-gray-200 hover:border-[#794AFF] hover:text-[#794AFF] hover:shadow-xs cursor-pointer'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              {/* Numbered Page Buttons */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    id={`blog-page-btn-${page}`}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      currentPage === page
                        ? 'bg-[#794AFF] text-white shadow-sm shadow-purple-500/30'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-[#794AFF] hover:text-[#794AFF]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              {/* Next Button */}
              <button
                id="blog-pagination-next"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  currentPage === totalPages
                    ? 'text-gray-300 bg-gray-100 cursor-not-allowed'
                    : 'text-gray-700 bg-white border border-gray-200 hover:border-[#794AFF] hover:text-[#794AFF] hover:shadow-xs cursor-pointer'
                }`}
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

