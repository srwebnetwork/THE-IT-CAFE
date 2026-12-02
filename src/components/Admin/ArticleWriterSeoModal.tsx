import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Sparkles,
  Search,
  Globe,
  Share2,
  Code,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Smartphone,
  Monitor,
  Copy,
  Check,
  Tag,
  Clock,
  User,
  Image as ImageIcon,
  FileText,
  Sliders,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { BlogPostItem, ArticleSeoConfig } from '../../types';
import { analyzeArticleSeo, generateSmartSeoSuggestions, countWords } from '../../utils/seoAnalyzer';

interface ArticleWriterSeoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (article: BlogPostItem) => void;
  initialArticle?: BlogPostItem | null;
  authorName?: string;
}

export const ArticleWriterSeoModal: React.FC<ArticleWriterSeoModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialArticle,
  authorName = 'Super Admin'
}) => {
  // Tabs: 'editorial' | 'seo' | 'audit' | 'social' | 'schema'
  const [activeTab, setActiveTab] = useState<'editorial' | 'seo' | 'audit' | 'social' | 'schema'>('editorial');
  const [serpViewMode, setSerpViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedSchema, setCopiedSchema] = useState(false);

  // Article Base State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Engineering');
  const [readTime, setReadTime] = useState('5 min read');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80');
  const [author, setAuthor] = useState(authorName);
  const [excerpt, setExcerpt] = useState('');
  const [bodyContent, setBodyContent] = useState('');
  const [tagsInput, setTagsInput] = useState('Engineering, Architecture, Technology');

  // SEO Fields State
  const [focusKeyword, setFocusKeyword] = useState('');
  const [secondaryKeywords, setSecondaryKeywords] = useState<string[]>([]);
  const [secondaryInput, setSecondaryInput] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [slug, setSlug] = useState('');
  const [canonicalUrl, setCanonicalUrl] = useState('');
  const [robots, setRobots] = useState<'index, follow' | 'noindex, follow' | 'index, nofollow' | 'noindex, nofollow'>('index, follow');
  const [schemaType, setSchemaType] = useState<'BlogPosting' | 'TechArticle' | 'NewsArticle' | 'Article'>('TechArticle');
  const [ogImage, setOgImage] = useState('');

  // Hydrate on open or change of initialArticle
  useEffect(() => {
    if (initialArticle) {
      setTitle(initialArticle.title || '');
      setCategory(initialArticle.category || 'Engineering');
      setReadTime(initialArticle.readTime || '5 min read');
      setImage(initialArticle.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80');
      setAuthor(initialArticle.author || authorName);
      setExcerpt(initialArticle.excerpt || '');
      setBodyContent(Array.isArray(initialArticle.content) ? initialArticle.content.join('\n\n') : (initialArticle.content || ''));
      setTagsInput(initialArticle.tags ? initialArticle.tags.join(', ') : 'Engineering, Technology');

      const seo = initialArticle.seo;
      if (seo) {
        setFocusKeyword(seo.focusKeyword || '');
        setSecondaryKeywords(seo.secondaryKeywords || []);
        setMetaTitle(seo.metaTitle || initialArticle.title || '');
        setMetaDescription(seo.metaDescription || initialArticle.excerpt || '');
        setSlug(seo.slug || initialArticle.slug || '');
        setCanonicalUrl(seo.canonicalUrl || `https://theitcafe.com/insights/${initialArticle.slug}`);
        setRobots(seo.robots || 'index, follow');
        setSchemaType(seo.schemaType || 'TechArticle');
        setOgImage(seo.ogImage || initialArticle.image || '');
      } else {
        // Auto initialize smart SEO defaults
        const smart = generateSmartSeoSuggestions(initialArticle.title, initialArticle.excerpt, initialArticle.category);
        setFocusKeyword(smart.focusKeyword || '');
        setSecondaryKeywords(smart.secondaryKeywords || []);
        setMetaTitle(smart.metaTitle || initialArticle.title);
        setMetaDescription(smart.metaDescription || initialArticle.excerpt);
        setSlug(smart.slug || initialArticle.slug);
        setCanonicalUrl(smart.canonicalUrl || `https://theitcafe.com/insights/${initialArticle.slug}`);
        setRobots('index, follow');
        setSchemaType('TechArticle');
        setOgImage(initialArticle.image);
      }
    } else {
      // New article defaults
      setTitle('');
      setCategory('Engineering');
      setReadTime('6 min read');
      setImage('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80');
      setAuthor(authorName);
      setExcerpt('');
      setBodyContent('');
      setTagsInput('Full-Stack, Cloud Architecture, SEO');
      setFocusKeyword('');
      setSecondaryKeywords([]);
      setMetaTitle('');
      setMetaDescription('');
      setSlug('');
      setCanonicalUrl('');
      setRobots('index, follow');
      setSchemaType('TechArticle');
      setOgImage('');
    }
  }, [initialArticle, isOpen, authorName]);

  // Real-time Live SEO Analysis
  const seoAnalysis = useMemo(() => {
    return analyzeArticleSeo({
      title,
      excerpt,
      content: bodyContent,
      category,
      author,
      image,
      focusKeyword,
      secondaryKeywords,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      canonicalUrl,
      robots,
      schemaType
    });
  }, [title, excerpt, bodyContent, category, author, image, focusKeyword, secondaryKeywords, metaTitle, metaDescription, slug, canonicalUrl, robots, schemaType]);

  // Keep read time updated automatically based on word count
  useEffect(() => {
    if (seoAnalysis.readTime && !initialArticle) {
      setReadTime(seoAnalysis.readTime);
    }
  }, [seoAnalysis.readTime, initialArticle]);

  if (!isOpen) return null;

  // Handler: Smart SEO Auto-Generate
  const handleAutoGenerateSeo = () => {
    if (!title.trim()) {
      alert('Please enter an Article Headline first to generate SEO recommendations.');
      return;
    }
    const smart = generateSmartSeoSuggestions(title, excerpt, category);
    if (smart.focusKeyword) setFocusKeyword(smart.focusKeyword);
    if (smart.secondaryKeywords) setSecondaryKeywords(smart.secondaryKeywords);
    if (smart.metaTitle) setMetaTitle(smart.metaTitle);
    if (smart.metaDescription) setMetaDescription(smart.metaDescription);
    if (smart.slug) setSlug(smart.slug);
    if (smart.canonicalUrl) setCanonicalUrl(smart.canonicalUrl);
    setRobots('index, follow');
    setSchemaType('TechArticle');
    if (!ogImage && image) setOgImage(image);
  };

  // Add secondary keyword
  const handleAddSecondaryKw = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    if (!secondaryInput.trim()) return;
    if (!secondaryKeywords.includes(secondaryInput.trim())) {
      setSecondaryKeywords([...secondaryKeywords, secondaryInput.trim()]);
    }
    setSecondaryInput('');
  };

  const handleRemoveSecondaryKw = (kw: string) => {
    setSecondaryKeywords(secondaryKeywords.filter(k => k !== kw));
  };

  // Submit & Save Article
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalSlug = slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const paragraphs = bodyContent.trim()
      ? bodyContent.split('\n\n').map(p => p.trim()).filter(Boolean)
      : [excerpt || 'Technical guide from THE IT CAFE.'];

    const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    const seoConfig: ArticleSeoConfig = {
      focusKeyword: focusKeyword.trim(),
      secondaryKeywords,
      metaTitle: (metaTitle.trim() || title.trim()),
      metaDescription: (metaDescription.trim() || excerpt.trim()),
      slug: finalSlug,
      canonicalUrl: canonicalUrl.trim() || `https://theitcafe.com/insights/${finalSlug}`,
      robots,
      schemaType,
      ogTitle: metaTitle.trim() || title.trim(),
      ogDescription: metaDescription.trim() || excerpt.trim(),
      ogImage: ogImage.trim() || image.trim(),
      seoScore: seoAnalysis.seoScore,
      readabilityScore: seoAnalysis.readabilityScore,
      keywordDensity: seoAnalysis.keywordDensity,
      wordCount: seoAnalysis.wordCount,
      checks: seoAnalysis.checks
    };

    const finalArticle: BlogPostItem = {
      id: initialArticle?.id || `blog-${Date.now()}`,
      title: title.trim(),
      slug: finalSlug,
      category,
      date: initialArticle?.date || 'Just Now',
      author: author.trim() || 'Super Admin',
      image: image.trim() || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
      readTime: readTime || seoAnalysis.readTime,
      excerpt: excerpt.trim() || 'Comprehensive industry guide and technical blueprint.',
      content: paragraphs,
      tags: tagsArray.length > 0 ? tagsArray : ['Engineering', 'Technology'],
      seo: seoConfig
    };

    onSave(finalArticle);
    onClose();
  };

  // Copy Schema JSON
  const handleCopySchema = () => {
    navigator.clipboard.writeText(seoAnalysis.jsonLd);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-150 flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* ========================================================
            HEADER & LIVE SEO SCORE BAR
        ======================================================== */}
        <div className="px-6 py-4 bg-gray-900 text-white border-b border-gray-800 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#794AFF]/20 border border-[#794AFF]/40 flex items-center justify-center text-[#9f7cfc]">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9f7cfc] bg-[#794AFF]/10 px-2 py-0.5 rounded border border-[#794AFF]/30">
                  SEO Publishing Engine
                </span>
                <span className="text-xs text-gray-400">Article CMS & Live Audit</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white line-clamp-1">
                {title || (initialArticle ? 'Edit Article' : 'Draft New Thought Leadership')}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live SEO Score Pill */}
            <div className="flex items-center gap-2.5 bg-gray-800/90 px-3 py-1.5 rounded-xl border border-gray-700/80">
              <div className="text-right">
                <div className="text-[9px] uppercase font-bold text-gray-400">SEO Health</div>
                <div className="text-xs font-black flex items-center gap-1.5">
                  <span className={
                    seoAnalysis.seoScore >= 80 ? 'text-emerald-400' :
                    seoAnalysis.seoScore >= 60 ? 'text-amber-400' : 'text-rose-400'
                  }>
                    {seoAnalysis.seoScore}/100
                  </span>
                  <span className="text-[10px] font-medium text-gray-400">({seoAnalysis.rating})</span>
                </div>
              </div>

              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg className="w-8 h-8 transform -rotate-90">
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke="#374151"
                    strokeWidth="3"
                    fill="transparent"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke={
                      seoAnalysis.seoScore >= 80 ? '#10B981' :
                      seoAnalysis.seoScore >= 60 ? '#F59E0B' : '#EF4444'
                    }
                    strokeWidth="3"
                    strokeDasharray={75.4}
                    strokeDashoffset={75.4 - (75.4 * seoAnalysis.seoScore) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
              </div>
            </div>

            {/* Smart AI Auto-Fill SEO Button */}
            <button
              type="button"
              onClick={handleAutoGenerateSeo}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#794AFF] to-[#5b2ce0] hover:from-[#6c3bed] hover:to-[#4e1fd5] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              title="Auto-generate optimized focus keywords, meta title, description, and slug"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Smart SEO Generate</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ========================================================
            NAVIGATION TABS
        ======================================================== */}
        <div className="px-6 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2 overflow-x-auto flex-shrink-0">
          <div className="flex items-center gap-1 py-2">
            <button
              type="button"
              onClick={() => setActiveTab('editorial')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'editorial'
                  ? 'bg-white text-[#794AFF] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>1. Article Content</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('seo')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'seo'
                  ? 'bg-white text-[#794AFF] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>2. SEO & SERP Simulator</span>
              <span className={`px-1.5 py-0.2 rounded text-[10px] font-black ${
                seoAnalysis.seoScore >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {seoAnalysis.seoScore}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'audit'
                  ? 'bg-white text-[#794AFF] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>3. Live Audit ({seoAnalysis.checks.filter(c => c.status === 'pass').length}/{seoAnalysis.checks.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('social')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'social'
                  ? 'bg-white text-[#794AFF] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>4. Social Cards (OG)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('schema')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'schema'
                  ? 'bg-white text-[#794AFF] shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>5. Schema JSON-LD</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
            <span>Words: <strong className="text-gray-800">{seoAnalysis.wordCount}</strong></span>
            <span>•</span>
            <span>Density: <strong className="text-gray-800">{seoAnalysis.keywordDensity}%</strong></span>
          </div>
        </div>

        {/* ========================================================
            MODAL BODY CONTENT BY TAB
        ======================================================== */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: EDITORIAL & CONTENT */}
          {activeTab === 'editorial' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              
              {/* Title */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                    <span>Article Headline (H1)</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-gray-400">{title.length} characters</span>
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next-Generation Cloud Architecture & Core Web Vitals Optimization"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#794AFF] focus:ring-2 focus:ring-[#794AFF]/10 shadow-2xs"
                />
              </div>

              {/* Category, Read Time, Author */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium text-gray-800 focus:outline-none focus:border-[#794AFF]"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="SEO & Growth">SEO & Growth</option>
                    <option value="Cloud Architecture">Cloud Architecture</option>
                    <option value="IT Design Solutions">IT Design Solutions</option>
                    <option value="Business & Strategy">Business & Strategy</option>
                    <option value="Web Design & Development">Web Design & Development</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Estimated Read Time</label>
                  <div className="relative">
                    <Clock className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={readTime}
                      onChange={(e) => setReadTime(e.target.value)}
                      placeholder="e.g. 6 min read"
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Author / Byline</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Principal Architect"
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>
                </div>
              </div>

              {/* Cover Image URL */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-gray-400" />
                    <span>Featured Hero Image URL</span>
                  </label>
                  <span className="text-[11px] text-gray-400">1200x630 recommended for Social Graph</span>
                </div>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              {/* Excerpt / Summary */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-700">
                    Lead Excerpt / Executive Summary
                  </label>
                  <span className={`text-[11px] font-medium ${excerpt.length > 200 ? 'text-amber-600' : 'text-gray-400'}`}>
                    {excerpt.length} chars (used as fallback description)
                  </span>
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="Concise overview highlighting key architectural takeaways..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              {/* Body Content */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-gray-400" />
                    <span>Full Article Content (Paragraphs)</span>
                  </label>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <span>{countWords(bodyContent)} words</span>
                    <span>•</span>
                    <span>{bodyContent.split('\n\n').filter(Boolean).length} paragraphs</span>
                  </div>
                </div>
                <textarea
                  rows={8}
                  placeholder="Draft your in-depth technical guide. Use double line breaks between paragraphs. For best SEO ranking, include your focus keyword naturally across the body..."
                  value={bodyContent}
                  onChange={(e) => setBodyContent(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs leading-relaxed text-gray-800 focus:outline-none focus:border-[#794AFF] font-mono bg-gray-50/40"
                />
              </div>

              {/* Tags */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Tags (Comma-separated)</label>
                <div className="relative">
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Full-Stack, Cloud, React, Node.js, Performance"
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: SEO ENGINE & SERP SIMULATOR */}
          {activeTab === 'seo' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              
              {/* Focus Keyword & Secondary Keywords */}
              <div className="bg-gradient-to-br from-gray-50 to-purple-50/30 p-5 rounded-2xl border border-gray-200 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5 text-[#794AFF]" />
                      <span>Primary Focus Keyword</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[11px] font-semibold text-[#794AFF]">
                      Occurrences in text: {seoAnalysis.keywordCount} ({seoAnalysis.keywordDensity}%)
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cloud Architecture, Core Web Vitals, Enterprise Laravel"
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#794AFF] bg-white shadow-2xs"
                    />
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    The core search term you want this article to rank for on Google, Bing, and AI search engines.
                  </p>
                </div>

                {/* Secondary Keywords */}
                <div>
                  <label className="text-xs font-bold text-gray-800 block mb-1">
                    Secondary Keywords / LSI Semantic Synonyms
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={secondaryInput}
                      onChange={(e) => setSecondaryInput(e.target.value)}
                      onKeyDown={handleAddSecondaryKw}
                      placeholder="Add secondary keyword and press Enter..."
                      className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:border-[#794AFF]"
                    />
                    <button
                      type="button"
                      onClick={handleAddSecondaryKw}
                      className="px-3.5 py-2 rounded-xl bg-gray-800 hover:bg-gray-900 text-white text-xs font-bold"
                    >
                      Add
                    </button>
                  </div>

                  {secondaryKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {secondaryKeywords.map((kw, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white px-2.5 py-1 rounded-lg border border-purple-200 text-[#794AFF] shadow-2xs">
                          {kw}
                          <button
                            type="button"
                            onClick={() => handleRemoveSecondaryKw(kw)}
                            className="hover:text-red-500 cursor-pointer"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* LIVE GOOGLE SERP PREVIEW BOX */}
              <div className="bg-white rounded-2xl border border-gray-300 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">
                      G
                    </div>
                    <span className="text-xs font-bold text-gray-900">Google Search Engine Results Preview</span>
                  </div>

                  {/* Desktop / Mobile switcher */}
                  <div className="flex items-center bg-gray-100 p-0.5 rounded-lg text-xs">
                    <button
                      type="button"
                      onClick={() => setSerpViewMode('desktop')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-all ${
                        serpViewMode === 'desktop' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500'
                      }`}
                    >
                      <Monitor className="w-3 h-3" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setSerpViewMode('mobile')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-all ${
                        serpViewMode === 'mobile' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500'
                      }`}
                    >
                      <Smartphone className="w-3 h-3" />
                      Mobile
                    </button>
                  </div>
                </div>

                {/* Actual SERP Card Simulation */}
                <div className={`p-4 rounded-xl bg-white border border-gray-150 ${serpViewMode === 'mobile' ? 'max-w-md mx-auto shadow-xs' : ''}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-4 h-4 rounded bg-[#794AFF] flex items-center justify-center text-[9px] text-white font-black">
                      C
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] font-medium text-gray-800 leading-tight">THE IT CAFE</span>
                      <span className="text-[11px] text-gray-500 font-mono leading-tight">
                        https://theitcafe.com › insights › {slug || 'modern-architecture'}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg text-[#1a0dab] font-normal hover:underline cursor-pointer line-clamp-1">
                    {metaTitle || title || 'Article Headline Goes Here - Recommended 55 Chars'}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4d5156] mt-1 leading-relaxed line-clamp-2">
                    <span className="text-gray-400 font-normal mr-1">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} —</span>
                    {metaDescription || excerpt || 'This is how your article summary and meta description will display in Google search queries. Ensure your focus keyword is included naturally.'}
                  </p>
                </div>
              </div>

              {/* SEO Meta Title Input & Character Counter */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-800">
                    SEO Meta Title (Title Tag)
                  </label>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className={
                      (metaTitle || title).length >= 40 && (metaTitle || title).length <= 60
                        ? 'text-emerald-600 font-bold'
                        : (metaTitle || title).length > 60
                        ? 'text-amber-600 font-bold'
                        : 'text-gray-400'
                    }>
                      {(metaTitle || title).length} / 60 characters
                    </span>
                    {(metaTitle || title).length >= 40 && (metaTitle || title).length <= 60 && (
                      <span className="text-emerald-600 text-[10px] font-bold">✓ Optimal</span>
                    )}
                  </div>
                </div>

                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder={title || 'Primary Title Tag for Search Engines'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#794AFF]"
                />

                {/* Character Bar */}
                <div className="w-full bg-gray-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      (metaTitle || title).length > 60 ? 'bg-amber-500' :
                      (metaTitle || title).length >= 40 ? 'bg-emerald-500' : 'bg-blue-400'
                    }`}
                    style={{ width: `${Math.min(100, (((metaTitle || title).length) / 60) * 100)}%` }}
                  />
                </div>
              </div>

              {/* SEO Meta Description */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-800">
                    SEO Meta Description
                  </label>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className={
                      (metaDescription || excerpt).length >= 120 && (metaDescription || excerpt).length <= 160
                        ? 'text-emerald-600 font-bold'
                        : (metaDescription || excerpt).length > 160
                        ? 'text-amber-600 font-bold'
                        : 'text-gray-400'
                    }>
                      {(metaDescription || excerpt).length} / 160 characters
                    </span>
                    {(metaDescription || excerpt).length >= 120 && (metaDescription || excerpt).length <= 160 && (
                      <span className="text-emerald-600 text-[10px] font-bold">✓ Optimal</span>
                    )}
                  </div>
                </div>

                <textarea
                  rows={3}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder={excerpt || 'Meta description for Google search snippet (130-160 chars optimal)'}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#794AFF]"
                />

                {/* Character Bar */}
                <div className="w-full bg-gray-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      (metaDescription || excerpt).length > 160 ? 'bg-amber-500' :
                      (metaDescription || excerpt).length >= 120 ? 'bg-emerald-500' : 'bg-blue-400'
                    }`}
                    style={{ width: `${Math.min(100, (((metaDescription || excerpt).length) / 160) * 100)}%` }}
                  />
                </div>
              </div>

              {/* URL Slug & Canonical */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-800 block mb-1">
                    URL Permaslug (/insights/...)
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    placeholder="modern-fullstack-architecture"
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-mono text-gray-800 focus:outline-none focus:border-[#794AFF]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-800 block mb-1">
                    Canonical URL Override
                  </label>
                  <input
                    type="url"
                    value={canonicalUrl}
                    onChange={(e) => setCanonicalUrl(e.target.value)}
                    placeholder="https://theitcafe.com/insights/..."
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              {/* Robots Directives & Schema Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-800 block mb-1">
                    Robots Meta Tag Directives
                  </label>
                  <select
                    value={robots}
                    onChange={(e) => setRobots(e.target.value as any)}
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                  >
                    <option value="index, follow">index, follow (Standard Public Indexation)</option>
                    <option value="noindex, follow">noindex, follow (Prevent Search, Follow Links)</option>
                    <option value="index, nofollow">index, nofollow (Index, Don't Follow Links)</option>
                    <option value="noindex, nofollow">noindex, nofollow (Full Exclusion)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-800 block mb-1">
                    Schema.org Structured Data Type
                  </label>
                  <select
                    value={schemaType}
                    onChange={(e) => setSchemaType(e.target.value as any)}
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                  >
                    <option value="TechArticle">TechArticle (Engineering & Deep Tech)</option>
                    <option value="BlogPosting">BlogPosting (Standard Blog Content)</option>
                    <option value="NewsArticle">NewsArticle (Press & Industry Release)</option>
                    <option value="Article">Article (General Evergreen Guide)</option>
                  </select>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: LIVE AUDIT CHECKLIST */}
          {activeTab === 'audit' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              
              {/* Summary Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">SEO Score</span>
                  <div className="text-2xl font-black text-gray-900 mt-1 flex items-baseline gap-1">
                    <span className={
                      seoAnalysis.seoScore >= 80 ? 'text-emerald-600' :
                      seoAnalysis.seoScore >= 60 ? 'text-amber-600' : 'text-rose-600'
                    }>
                      {seoAnalysis.seoScore}
                    </span>
                    <span className="text-xs text-gray-400">/100</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Readability</span>
                  <div className="text-2xl font-black text-blue-600 mt-1 flex items-baseline gap-1">
                    <span>{seoAnalysis.readabilityScore}</span>
                    <span className="text-xs text-gray-400">/100</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Keyword Density</span>
                  <div className="text-2xl font-black text-purple-600 mt-1">
                    {seoAnalysis.keywordDensity}%
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Total Words</span>
                  <div className="text-2xl font-black text-gray-900 mt-1">
                    {seoAnalysis.wordCount}
                  </div>
                </div>
              </div>

              {/* Detailed Checklist */}
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs">
                <div className="px-5 py-3.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-gray-900">On-Page SEO Criteria & Quality Tests</h4>
                  <span className="text-[11px] text-gray-500">
                    {seoAnalysis.checks.filter(c => c.status === 'pass').length} of {seoAnalysis.checks.length} passing
                  </span>
                </div>

                <div className="divide-y divide-gray-100">
                  {seoAnalysis.checks.map((chk) => (
                    <div key={chk.id} className="p-4 flex items-start gap-3.5 hover:bg-gray-50/60 transition-colors">
                      <div className="mt-0.5 flex-shrink-0">
                        {chk.status === 'pass' && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        )}
                        {chk.status === 'warning' && (
                          <AlertTriangle className="w-5 h-5 text-amber-500" />
                        )}
                        {chk.status === 'fail' && (
                          <XCircle className="w-5 h-5 text-rose-500" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h5 className="text-xs font-bold text-gray-900">{chk.label}</h5>
                          <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                            chk.status === 'pass' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            chk.status === 'warning' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}>
                            {chk.status.toUpperCase()}
                          </span>
                          <span className="text-[10px] text-gray-400">Impact: {chk.impact}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                          {chk.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: SOCIAL / OPEN GRAPH CARDS */}
          {activeTab === 'social' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl text-xs text-blue-900">
                <strong>Social Media Preview:</strong> Customizes how this article looks when shared on LinkedIn, Twitter/X, Facebook, and Slack.
              </div>

              {/* Custom OG image override */}
              <div>
                <label className="text-xs font-bold text-gray-800 block mb-1">
                  Social Sharing Image (og:image)
                </label>
                <input
                  type="url"
                  value={ogImage}
                  onChange={(e) => setOgImage(e.target.value)}
                  placeholder={image || 'https://images.unsplash.com/...'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              {/* Social Card Preview */}
              <div className="max-w-lg mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="bg-gray-100 px-4 py-2 border-b border-gray-200 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span>LinkedIn & Facebook Post Snippet</span>
                  <span>1200 x 630</span>
                </div>
                
                <img
                  src={ogImage || image}
                  alt="Social Preview"
                  className="w-full h-52 object-cover"
                />

                <div className="p-4 bg-gray-50/70 border-t border-gray-200">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">THEITCAFE.COM</span>
                  <h4 className="text-sm font-bold text-gray-900 mt-0.5 line-clamp-1">
                    {metaTitle || title || 'Engineering Architecture & Best Practices'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {metaDescription || excerpt || 'Deep architectural breakdown from THE IT CAFE engineering experts.'}
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: SCHEMA.ORG JSON-LD */}
          {activeTab === 'schema' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-gray-900">Google Rich Snippets Structured Data</h4>
                  <p className="text-[11px] text-gray-500">Auto-generated schema for Google Knowledge Graph, Search Carousels, and AI citations.</p>
                </div>

                <button
                  type="button"
                  onClick={handleCopySchema}
                  className="px-3 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedSchema ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSchema ? 'Copied to Clipboard' : 'Copy JSON-LD'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-gray-900 text-emerald-400 font-mono text-xs overflow-x-auto border border-gray-800 leading-relaxed">
                {seoAnalysis.jsonLd}
              </pre>
            </div>
          )}

          {/* ========================================================
              SUBMIT & ACTION BUTTONS
          ======================================================== */}
          <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className={`w-2.5 h-2.5 rounded-full ${
                seoAnalysis.seoScore >= 80 ? 'bg-emerald-500' :
                seoAnalysis.seoScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
              }`} />
              <span>Ready to save with SEO score: <strong>{seoAnalysis.seoScore}/100</strong></span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{initialArticle ? 'Update Article & SEO' : 'Publish Article & SEO'}</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
