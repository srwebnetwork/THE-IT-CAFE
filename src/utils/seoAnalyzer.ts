import { ArticleSeoCheck, ArticleSeoConfig } from '../types';

export interface SeoAnalysisInput {
  title: string;
  excerpt: string;
  content: string[] | string;
  category?: string;
  author?: string;
  date?: string;
  image?: string;
  focusKeyword?: string;
  secondaryKeywords?: string[];
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  canonicalUrl?: string;
  robots?: 'index, follow' | 'noindex, follow' | 'index, nofollow' | 'noindex, nofollow';
  schemaType?: 'BlogPosting' | 'TechArticle' | 'NewsArticle' | 'Article';
}

export interface SeoAnalysisResult {
  seoScore: number;
  readabilityScore: number;
  wordCount: number;
  readTime: string;
  keywordDensity: number;
  keywordCount: number;
  checks: ArticleSeoCheck[];
  rating: 'Poor' | 'Needs Improvement' | 'Good' | 'Excellent';
  ratingColor: string;
  jsonLd: string;
}

// Helper to count words
export function countWords(text: string): number {
  if (!text) return 0;
  const matches = text.trim().match(/\b[\w'-]+\b/g);
  return matches ? matches.length : 0;
}

// Normalize text for keyword matching
function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
}

// Count exact occurrences of focus keyword
export function countKeywordOccurrences(text: string, keyword: string): number {
  if (!text || !keyword || !keyword.trim()) return 0;
  const normText = normalizeText(text);
  const normKw = normalizeText(keyword).trim();
  if (!normKw) return 0;
  
  // Escape regex special chars
  const escaped = normKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
  const matches = normText.match(regex);
  return matches ? matches.length : 0;
}

// Main SEO Analyzer Engine
export function analyzeArticleSeo(input: SeoAnalysisInput): SeoAnalysisResult {
  const title = (input.title || '').trim();
  const excerpt = (input.excerpt || '').trim();
  
  const fullContentStr = Array.isArray(input.content)
    ? input.content.join(' ')
    : (input.content || '');

  const combinedBody = `${excerpt} ${fullContentStr}`.trim();
  const wordCount = countWords(combinedBody) || 1;
  const estimatedMin = Math.max(1, Math.ceil(wordCount / 200));
  const readTime = `${estimatedMin} min read`;

  const focusKeyword = (input.focusKeyword || '').trim();
  const metaTitle = (input.metaTitle || title).trim();
  const metaDescription = (input.metaDescription || excerpt).trim();
  const slug = (input.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).trim();

  const kwCount = focusKeyword ? countKeywordOccurrences(combinedBody, focusKeyword) : 0;
  const keywordDensity = wordCount > 0 && focusKeyword ? Number(((kwCount / wordCount) * 100).toFixed(2)) : 0;

  const checks: ArticleSeoCheck[] = [];

  // Check 1: Focus Keyword Defined
  if (!focusKeyword) {
    checks.push({
      id: 'focus_kw_missing',
      label: 'Focus Keyword Defined',
      status: 'fail',
      message: 'No primary focus keyword assigned. Add a target search term to benchmark SEO.',
      impact: 'high'
    });
  } else {
    checks.push({
      id: 'focus_kw_present',
      label: 'Focus Keyword Set',
      status: 'pass',
      message: `Target keyword: "${focusKeyword}" is actively tracked.`,
      impact: 'low'
    });
  }

  // Check 2: Focus Keyword in SEO Meta Title
  if (focusKeyword) {
    const inTitle = normalizeText(metaTitle).includes(normalizeText(focusKeyword));
    if (inTitle) {
      checks.push({
        id: 'title_kw_pass',
        label: 'Focus Keyword in SEO Title',
        status: 'pass',
        message: 'Primary keyword is prominently present in the search engine meta title.',
        impact: 'high'
      });
    } else {
      checks.push({
        id: 'title_kw_fail',
        label: 'Focus Keyword in SEO Title',
        status: 'fail',
        message: `Include "${focusKeyword}" in your SEO title for high search ranking CTR.`,
        impact: 'high'
      });
    }
  }

  // Check 3: SEO Title Length (Optimal: 40 - 60 characters)
  const titleLen = metaTitle.length;
  if (titleLen >= 40 && titleLen <= 60) {
    checks.push({
      id: 'title_len_pass',
      label: 'SEO Title Length',
      status: 'pass',
      message: `Optimal length (${titleLen}/60 characters). Title fits Google SERP desktop & mobile preview without truncation.`,
      impact: 'medium'
    });
  } else if (titleLen > 60) {
    checks.push({
      id: 'title_len_too_long',
      label: 'SEO Title Length',
      status: 'warning',
      message: `Title is ${titleLen} characters (over 60 limit). Google may truncate it with ellipsis (...) on search pages.`,
      impact: 'medium'
    });
  } else if (titleLen > 0 && titleLen < 40) {
    checks.push({
      id: 'title_len_too_short',
      label: 'SEO Title Length',
      status: 'warning',
      message: `Title is short (${titleLen} characters). Expand to 45-60 characters with branding or value propositions.`,
      impact: 'low'
    });
  } else {
    checks.push({
      id: 'title_empty',
      label: 'SEO Title Missing',
      status: 'fail',
      message: 'Provide an SEO title to guide search engine indexing.',
      impact: 'high'
    });
  }

  // Check 4: Focus Keyword in Meta Description
  if (focusKeyword) {
    const inDesc = normalizeText(metaDescription).includes(normalizeText(focusKeyword));
    if (inDesc) {
      checks.push({
        id: 'desc_kw_pass',
        label: 'Focus Keyword in Meta Description',
        status: 'pass',
        message: 'Search term appears in the snippet description; Google will bold it in search results.',
        impact: 'high'
      });
    } else {
      checks.push({
        id: 'desc_kw_fail',
        label: 'Focus Keyword in Meta Description',
        status: 'fail',
        message: `Include "${focusKeyword}" in the meta description to increase organic click-through rate.`,
        impact: 'high'
      });
    }
  }

  // Check 5: Meta Description Length (Optimal: 120 - 160 characters)
  const descLen = metaDescription.length;
  if (descLen >= 120 && descLen <= 160) {
    checks.push({
      id: 'desc_len_pass',
      label: 'Meta Description Length',
      status: 'pass',
      message: `Ideal length (${descLen}/160 characters). Captures attention without getting cut off.`,
      impact: 'medium'
    });
  } else if (descLen > 160) {
    checks.push({
      id: 'desc_len_too_long',
      label: 'Meta Description Length',
      status: 'warning',
      message: `Description is ${descLen} characters (over 160 limit). Keep it under 160 to prevent snippet clipping.`,
      impact: 'medium'
    });
  } else if (descLen > 0 && descLen < 120) {
    checks.push({
      id: 'desc_len_too_short',
      label: 'Meta Description Length',
      status: 'warning',
      message: `Description is brief (${descLen} characters). Expand to at least 130 characters with a clear user benefit.`,
      impact: 'low'
    });
  } else {
    checks.push({
      id: 'desc_empty',
      label: 'Meta Description Missing',
      status: 'fail',
      message: 'Write a compelling meta description to attract qualified organic traffic.',
      impact: 'high'
    });
  }

  // Check 6: Focus Keyword in URL Slug
  if (focusKeyword) {
    const normSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
    const normKwCompact = focusKeyword.toLowerCase().replace(/[^a-z0-9]/g, '');
    const inSlug = normSlug.includes(normKwCompact) || focusKeyword.toLowerCase().split(' ').some(w => w.length > 3 && slug.toLowerCase().includes(w));
    if (inSlug) {
      checks.push({
        id: 'slug_kw_pass',
        label: 'Focus Keyword in URL Slug',
        status: 'pass',
        message: 'Clean, keyword-rich permalink improves crawler relevance and shareability.',
        impact: 'medium'
      });
    } else {
      checks.push({
        id: 'slug_kw_warning',
        label: 'Focus Keyword in URL Slug',
        status: 'warning',
        message: `Include "${focusKeyword}" in the permalink slug (e.g. /insights/${slug}).`,
        impact: 'medium'
      });
    }
  }

  // Check 7: Keyword in First Paragraph / Excerpt
  if (focusKeyword) {
    const inIntro = normalizeText(excerpt).includes(normalizeText(focusKeyword));
    if (inIntro) {
      checks.push({
        id: 'intro_kw_pass',
        label: 'Keyword in Introduction / Excerpt',
        status: 'pass',
        message: 'Primary keyword appears in the first 100 words, establishing topical authority right away.',
        impact: 'medium'
      });
    } else {
      checks.push({
        id: 'intro_kw_warning',
        label: 'Keyword in Introduction',
        status: 'warning',
        message: `Introduce "${focusKeyword}" in the opening paragraph to reassure searchers.`,
        impact: 'medium'
      });
    }
  }

  // Check 8: Keyword Density
  if (focusKeyword) {
    if (keywordDensity >= 0.8 && keywordDensity <= 2.8) {
      checks.push({
        id: 'density_pass',
        label: 'Keyword Density',
        status: 'pass',
        message: `Ideal keyword density (${keywordDensity}% | ${kwCount} occurrences). Natural and authoritative.`,
        impact: 'medium'
      });
    } else if (keywordDensity > 2.8) {
      checks.push({
        id: 'density_high',
        label: 'Keyword Density',
        status: 'warning',
        message: `High keyword density (${keywordDensity}% | ${kwCount} occurrences). Avoid keyword stuffing penalties.`,
        impact: 'high'
      });
    } else if (kwCount === 0) {
      checks.push({
        id: 'density_zero',
        label: 'Keyword Occurrence in Content',
        status: 'fail',
        message: `Keyword "${focusKeyword}" does not appear in the body content. Add natural mentions.`,
        impact: 'high'
      });
    } else {
      checks.push({
        id: 'density_low',
        label: 'Keyword Density',
        status: 'warning',
        message: `Low keyword density (${keywordDensity}% | ${kwCount} occurrence). Aim for 1.0% - 2.0%.`,
        impact: 'low'
      });
    }
  }

  // Check 9: Content Length / Depth
  if (wordCount >= 600) {
    checks.push({
      id: 'words_pass',
      label: 'Content Word Count',
      status: 'pass',
      message: `Great length (${wordCount} words | ${readTime}). In-depth content ranks significantly higher in SERPs.`,
      impact: 'high'
    });
  } else if (wordCount >= 300) {
    checks.push({
      id: 'words_moderate',
      label: 'Content Word Count',
      status: 'warning',
      message: `Moderate length (${wordCount} words). Expand to 600+ words to dominate long-tail search queries.`,
      impact: 'medium'
    });
  } else {
    checks.push({
      id: 'words_thin',
      label: 'Content Word Count',
      status: 'fail',
      message: `Thin content (${wordCount} words). Search algorithms prioritize articles with at least 300 words.`,
      impact: 'high'
    });
  }

  // Check 10: Structural Readability
  const sentences = combinedBody.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const avgSentenceLen = sentences.length > 0 ? Math.round(wordCount / sentences.length) : 0;
  if (avgSentenceLen <= 22 && sentences.length >= 3) {
    checks.push({
      id: 'readability_pass',
      label: 'Sentence Structure & Readability',
      status: 'pass',
      message: `Clear and concise (average ${avgSentenceLen} words per sentence). High readability reduces bounce rate.`,
      impact: 'low'
    });
  } else if (avgSentenceLen > 22) {
    checks.push({
      id: 'readability_warning',
      label: 'Sentence Structure & Readability',
      status: 'warning',
      message: `Average sentence length is ${avgSentenceLen} words. Break long sentences into simpler statements.`,
      impact: 'low'
    });
  } else {
    checks.push({
      id: 'readability_short',
      label: 'Readability Content Length',
      status: 'warning',
      message: 'Add more paragraphs and headers to improve readability metrics.',
      impact: 'low'
    });
  }

  // Calculate Weighted SEO Score (0 - 100)
  let earnedScore = 0;
  let maxScore = 0;

  checks.forEach(chk => {
    const weight = chk.impact === 'high' ? 15 : chk.impact === 'medium' ? 10 : 5;
    maxScore += weight;
    if (chk.status === 'pass') {
      earnedScore += weight;
    } else if (chk.status === 'warning') {
      earnedScore += weight * 0.5;
    }
  });

  const finalScore = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 50;

  // Readability Score
  const readabilityScore = Math.min(100, Math.max(30, Math.round(
    100 - (avgSentenceLen > 20 ? (avgSentenceLen - 20) * 3 : 0) + (wordCount >= 400 ? 10 : 0)
  )));

  // Rating badge
  let rating: 'Poor' | 'Needs Improvement' | 'Good' | 'Excellent' = 'Poor';
  let ratingColor = 'text-red-600 bg-red-50 border-red-200';
  if (finalScore >= 85) {
    rating = 'Excellent';
    ratingColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  } else if (finalScore >= 70) {
    rating = 'Good';
    ratingColor = 'text-blue-700 bg-blue-50 border-blue-200';
  } else if (finalScore >= 50) {
    rating = 'Needs Improvement';
    ratingColor = 'text-amber-700 bg-amber-50 border-amber-200';
  }

  // Generate Schema JSON-LD
  const schemaType = input.schemaType || 'BlogPosting';
  const schemaObj = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    'headline': metaTitle,
    'description': metaDescription,
    'image': input.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    'datePublished': input.date || new Date().toISOString(),
    'dateModified': new Date().toISOString(),
    'author': {
      '@type': 'Person',
      'name': input.author || 'THE IT CAFE Editorial Team',
      'url': 'https://theitcafe.com/about-us'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'THE IT CAFE',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://theitcafe.com/logo.png'
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': input.canonicalUrl || `https://theitcafe.com/insights/${slug}`
    },
    'keywords': [focusKeyword, ...(input.secondaryKeywords || [])].filter(Boolean).join(', ')
  };

  const jsonLd = JSON.stringify(schemaObj, null, 2);

  return {
    seoScore: finalScore,
    readabilityScore,
    wordCount,
    readTime,
    keywordDensity,
    keywordCount: kwCount,
    checks,
    rating,
    ratingColor,
    jsonLd
  };
}

// AI / Smart SEO Assistant Suggestion Generator
export function generateSmartSeoSuggestions(title: string, excerpt: string, category: string): Partial<ArticleSeoConfig> {
  const cleanTitle = (title || 'High-Performance Web Architecture').trim();
  const cleanExcerpt = (excerpt || 'Comprehensive architectural blueprint and technical guide for modern enterprise applications.').trim();

  // Extract primary words for keyword
  const words = cleanTitle
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .split(/\s+/)
    .filter(w => !['the', 'and', 'for', 'with', 'in', 'of', 'to', 'a', 'an', 'on', 'at'].includes(w.toLowerCase()));

  const focusKeyword = words.slice(0, 3).join(' ') || `${category || 'Web'} Architecture`;
  const cleanSlug = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // Optimized Meta Title (target 50 - 58 chars)
  let metaTitle = `${cleanTitle} | THE IT CAFE`;
  if (metaTitle.length > 60) {
    metaTitle = `${cleanTitle.slice(0, 44).trim()}... | THE IT CAFE`;
  }

  // Optimized Meta Description (target 140 - 158 chars)
  let metaDescription = cleanExcerpt;
  if (!metaDescription.toLowerCase().includes(focusKeyword.toLowerCase())) {
    metaDescription = `Learn ${focusKeyword} with our technical guide. ${cleanExcerpt}`;
  }
  if (metaDescription.length > 155) {
    metaDescription = `${metaDescription.slice(0, 150).trim()}... Read the guide.`;
  } else if (metaDescription.length < 120) {
    metaDescription = `${metaDescription} Explore best practices and benchmarks from THE IT CAFE engineering team.`;
  }

  return {
    focusKeyword,
    secondaryKeywords: [
      `${category} Best Practices`,
      'Enterprise Technology',
      'THE IT CAFE Insights'
    ],
    metaTitle,
    metaDescription,
    slug: cleanSlug,
    canonicalUrl: `https://theitcafe.com/insights/${cleanSlug}`,
    robots: 'index, follow',
    schemaType: 'TechArticle',
    ogTitle: metaTitle,
    ogDescription: metaDescription,
    ogImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    seoScore: 92,
    readabilityScore: 88,
    keywordDensity: 1.4,
    wordCount: countWords(cleanExcerpt) + 400
  };
}
