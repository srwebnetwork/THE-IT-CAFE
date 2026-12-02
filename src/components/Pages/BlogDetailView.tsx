import React, { useState } from 'react';
import { ArrowLeft, Calendar, User, Tag, Share2, MessageSquare, CheckCircle2 } from 'lucide-react';
import { ThemeConfig, PageRoute, BlogPostItem } from '../../types';
import { BLOG_POSTS } from '../../data/qulandData';

interface BlogDetailViewProps {
  currentTheme: ThemeConfig;
  post: BlogPostItem | null;
  onNavigate: (page: PageRoute) => void;
  onSelectBlog: (post: BlogPostItem) => void;
}

export const BlogDetailView: React.FC<BlogDetailViewProps> = ({
  currentTheme,
  post,
  onNavigate,
  onSelectBlog
}) => {
  const currentPost = post || BLOG_POSTS[0];
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<Array<{ name: string; date: string; text: string }>>([
    {
      name: 'Jennifer Miller',
      date: 'October 12, 2025',
      text: 'Super insightful read! The breakdown of labor expense optimization and design token consistency directly aligns with the challenges our engineering department faced.'
    }
  ]);
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentName.trim() && commentText.trim()) {
      setComments([
        ...comments,
        {
          name: commentName,
          date: 'Just now',
          text: commentText
        }
      ]);
      setCommentSubmitted(true);
      setCommentName('');
      setCommentText('');
      setTimeout(() => setCommentSubmitted(false), 3000);
    }
  };

  return (
    <div id="blog-detail-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <div className="relative w-full bg-[#0A0E1A] text-white py-16 lg:py-22 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <img
            src="https://beta.theitcafe.in/frontend/assets/images/breadcrumb-bg.png"
            alt="Breadcrumb background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 20%, rgba(121, 74, 255, 0.28) 0%, rgba(10, 14, 26, 0.75) 65%, #0A0E1A 100%)'
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 text-center">
          <button
            onClick={() => onNavigate('blogs')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-gray-200 hover:text-white transition-all backdrop-blur-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#00DF8E]" />
            <span>Back to All Articles</span>
          </button>
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/30 text-[#794AFF] text-xs font-bold">
              {currentPost.category}
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {currentPost.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-xs text-gray-300 font-medium pt-1">
            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#00DF8E]" /> {currentPost.author}</span>
            <span className="text-gray-500">•</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#794AFF]" /> {currentPost.date}</span>
            <span className="text-gray-500">•</span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-gray-300 text-[11px]">{currentPost.readTime}</span>
          </div>
        </div>

        {/* Ambient bottom divider */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-[#794AFF] to-transparent opacity-90 pointer-events-none" />
      </div>

      {/* Main Blog Post Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-xl aspect-16/9 bg-gray-100">
          <img
            src={currentPost.image}
            alt={currentPost.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Post Paragraphs */}
        <div className="space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
          {currentPost.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Tags and Share */}
        <div className="pt-6 pb-6 border-y border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-700">Tags:</span>
            {currentPost.tags.map((t, i) => (
              <span key={i} className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
                #{t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-700">Share:</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Article link copied to clipboard!');
              }}
              className="text-xs text-[#794AFF] font-bold hover:underline"
            >
              Copy Link
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-[#101828] flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#794AFF]" />
            <span>Discussion ({comments.length})</span>
          </h3>

          <div className="space-y-4">
            {comments.map((c, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-900">{c.name}</span>
                  <span className="text-gray-400">{c.date}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-4">
            <h4 className="text-lg font-bold text-[#101828]">Leave a Reply</h4>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Your Name</label>
              <input
                type="text"
                required
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder="Marcus Aurelius"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Your Comment</label>
              <textarea
                rows={4}
                required
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts on this article..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95"
            >
              Post Comment
            </button>

            {commentSubmitted && (
              <div className="flex items-center gap-2 text-xs text-[#00DF8E] font-medium pt-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you! Your comment has been posted.</span>
              </div>
            )}
          </form>
        </div>

      </div>
    </div>
  );
};
