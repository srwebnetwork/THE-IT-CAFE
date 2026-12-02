import React from 'react';
import { Calendar, User, ArrowRight, Sparkles } from 'lucide-react';
import { ThemeConfig, PageRoute, BlogPostItem } from '../../types';
import { BLOG_POSTS } from '../../data/qulandData';

interface BlogSectionProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onSelectBlog: (post: BlogPostItem) => void;
  blogs?: BlogPostItem[];
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  currentTheme,
  onNavigate,
  onSelectBlog,
  blogs = BLOG_POSTS
}) => {
  const homeArticles = blogs.slice(0, 4);

  return (
    <section id="blog-section" className="w-full py-16 lg:py-20 bg-white border-b border-gray-100">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-xs font-bold uppercase tracking-wider text-[#794AFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>News & Insights</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101828] tracking-tight leading-tight">
              Read and explore Our latest news
            </h2>
          </div>

          <div>
            <button
              id="view-all-blogs-btn"
              onClick={() => onNavigate('blogs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#101828] bg-white border border-gray-200 hover:border-purple-300 hover:text-[#794AFF] hover:bg-gray-50 shadow-xs transition-all cursor-pointer group"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#794AFF] group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>

        {/* 4 Articles in 1 Horizontal Line on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {homeArticles.map((post) => (
            <article
              key={post.id}
              className="bg-[#F9F8FA] rounded-2xl overflow-hidden border border-gray-100/90 shadow-xs hover:shadow-xl hover:border-purple-200 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail with Category Pill */}
                <div className="relative aspect-16/10 overflow-hidden bg-gray-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&auto=format&fit=crop&q=80';
                    }}
                  />
                  <span className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/95 text-[#101828] shadow-xs">
                    {post.category}
                  </span>
                </div>

                {/* Content Body */}
                <div className="p-5 space-y-3">
                  {/* Meta: Author & Date */}
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 font-medium">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3 text-[#794AFF]" />
                      <span className="truncate max-w-[90px]">{post.author}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  {/* Title with hover color */}
                  <h3 className="text-sm xl:text-base font-bold text-[#101828] leading-snug group-hover:text-[#794AFF] transition-colors cursor-pointer line-clamp-2">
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

                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More link */}
              <div className="px-5 pb-5 pt-3 border-t border-gray-100/90 flex items-center justify-between mt-auto">
                <button
                  onClick={() => {
                    onSelectBlog(post);
                    onNavigate('blog-detail');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#794AFF] group-hover:gap-2 transition-all cursor-pointer"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {post.tags[0] && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-gray-100 text-gray-500 font-medium">
                    #{post.tags[0]}
                  </span>
                )}
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
