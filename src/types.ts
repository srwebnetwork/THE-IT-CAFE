export type ThemeId = 'theme_default';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  badge: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  heroHeadline: string;
  heroSubtitle: string;
}

export type PageRoute = 
  | 'home'
  | 'about-us'
  | 'services'
  | 'service-detail'
  | 'portfolio'
  | 'pricing-plan'
  | 'teams'
  | 'shop'
  | 'cart'
  | 'checkout'
  | 'blogs'
  | 'blog-detail'
  | 'faq'
  | 'contact-us'
  | 'terms-conditions'
  | 'privacy-policy'
  | 'user-dashboard'
  | 'admin-dashboard'
  | 'wishlist';

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  category: string;
  image: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  client: string;
  year: string;
  image: string;
  tags: string[];
  summary: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  comment: string;
  rating: number;
  avatar: string;
  googleReview?: boolean;
  timeAgo?: string;
  badge?: string;
}

export interface ArticleSeoCheck {
  id: string;
  label: string;
  status: 'pass' | 'warning' | 'fail';
  message: string;
  impact: 'high' | 'medium' | 'low';
}

export interface ArticleSeoConfig {
  focusKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  slug: string;
  canonicalUrl?: string;
  robots: 'index, follow' | 'noindex, follow' | 'index, nofollow' | 'noindex, nofollow';
  schemaType: 'BlogPosting' | 'TechArticle' | 'NewsArticle' | 'Article';
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  authorTwitter?: string;
  seoScore: number;
  readabilityScore: number;
  keywordDensity: number;
  wordCount: number;
  checks?: ArticleSeoCheck[];
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
  excerpt: string;
  content: string[];
  tags: string[];
  seo?: ArticleSeoConfig;
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  badge?: string;
  stock: number;
  description: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface PricingPlanItem {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: { title: string; included: boolean }[];
  isPopular?: boolean;
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Services' | 'Pricing' | 'Support';
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  company: string;
  avatar: string;
  role?: 'admin' | 'client';
}

export interface LeadInquiry {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  date: string;
  status: 'New' | 'In Progress' | 'Completed';
  budget: string;
  source: 'Contact Form' | 'Instant SEO Audit' | 'Quote Request' | 'Manual Call In';
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  items: string;
  totalAmount: string;
  date: string;
  status: 'Completed' | 'Processing' | 'Refunded';
  paymentMethod: string;
}

export interface AgencySettings {
  brandName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  defaultCurrency: 'INR' | 'USD';
  maintenanceMode: boolean;
  gstNumber?: string;
}

export interface AdminLogItem {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  adminName: string;
  type: 'service' | 'product' | 'lead' | 'order' | 'settings' | 'security';
}

