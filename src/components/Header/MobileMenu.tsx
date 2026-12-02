import React, { useState } from 'react';
import { 
  X, 
  ChevronDown, 
  Phone, 
  Mail, 
  ArrowRight, 
  ShoppingBag,
  Heart,
  User,
  Globe,
  DollarSign,
  Lock,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { PageRoute, ThemeConfig } from '../../types';
import { COMPANY_INFO } from '../../data/qulandData';
import { useLocalization } from '../../context/LocalizationContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: PageRoute;
  currentTheme: ThemeConfig;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (page: PageRoute) => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenQuoteModal: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  currentPage,
  currentTheme,
  cartCount,
  wishlistCount,
  onNavigate,
  onOpenCart,
  onOpenAuth,
  onOpenQuoteModal
}) => {
  const { language, setLanguage, currency, setCurrency, t } = useLocalization();
  const [pagesAccordionOpen, setPagesAccordionOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div id="mobile-menu-drawer" className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-xs sm:max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src={COMPANY_INFO.logo} 
              alt={COMPANY_INFO.name} 
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto max-w-[210px] object-contain object-left"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.endsWith('.svg')) {
                  target.src = '/logo.png';
                } else if (!target.src.includes('theitcafe.in')) {
                  target.src = 'https://theitcafe.in/wp-content/uploads/2025/04/LOGO-The-IT-Cafe.png';
                } else {
                  target.style.display = 'none';
                  const fallback = document.getElementById('mobile-logo-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }
              }}
            />
            <div id="mobile-logo-fallback" className="hidden items-center gap-2">
              <span className="text-xl font-black text-[#101828]">
                THE IT CAFE<span style={{ color: currentTheme.primaryColor }}>.</span>
              </span>
            </div>
          </div>

          <button
            id="mobile-close-btn"
            onClick={onClose}
            aria-label="Close navigation"
            className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Language & Currency Switcher Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-purple-50/70 border-b border-purple-100 text-xs">
          {/* Currency (USD / INR only) */}
          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 font-medium">Currency:</span>
            <div className="inline-flex rounded-lg bg-white p-0.5 border border-purple-200">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                  currency === 'USD' ? 'bg-[#794AFF] text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                  currency === 'INR' ? 'bg-[#794AFF] text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                INR (₹)
              </button>
            </div>
          </div>

          {/* Language (English / Hindi only) */}
          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-lg bg-white p-0.5 border border-purple-200">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                  language === 'en' ? 'bg-[#794AFF] text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                EN 🇺🇸
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                  language === 'hi' ? 'bg-[#794AFF] text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                HI 🇮🇳
              </button>
            </div>
          </div>
        </div>

        {/* Quick Icon Bar */}
        <div className="grid grid-cols-3 gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100 text-center">
          <button
            id="mobile-cart-action-btn"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-semibold text-gray-700 hover:bg-white hover:text-[#794AFF]"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 size-4 rounded-full bg-[#794AFF] text-white flex items-center justify-center text-[10px]">
                  {cartCount}
                </span>
              )}
            </div>
            <span>Cart</span>
          </button>

          <button
            id="mobile-wishlist-action-btn"
            onClick={() => {
              onClose();
              onNavigate('wishlist');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-semibold text-gray-700 hover:bg-white hover:text-[#794AFF]"
          >
            <div className="relative">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-2 size-4 rounded-full bg-[#794AFF] text-white flex items-center justify-center text-[10px]">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span>Wishlist</span>
          </button>

          <button
            id="mobile-auth-action-btn"
            onClick={() => {
              onClose();
              onOpenAuth();
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-semibold text-gray-700 hover:bg-white hover:text-[#794AFF]"
          >
            <User className="w-5 h-5" />
            <span>Account</span>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 px-4 py-4 space-y-1">
          
          {/* Home Link */}
          <button
            id="mobile-nav-home"
            onClick={() => {
              onNavigate('home');
              onClose();
            }}
            className={`w-full flex items-center justify-between py-3 px-3 rounded-xl text-sm font-semibold transition-colors ${
              currentPage === 'home'
                ? 'bg-purple-50 text-[#794AFF]'
                : 'text-[#101828] hover:bg-gray-50'
            }`}
          >
            <span>Home</span>
          </button>

          {/* About Us */}
          <button
            id="mobile-nav-about"
            onClick={() => {
              onNavigate('about-us');
              onClose();
            }}
            className={`w-full text-left py-3 px-3 rounded-xl text-sm font-semibold ${
              currentPage === 'about-us'
                ? 'bg-purple-50 text-[#794AFF]'
                : 'text-[#101828] hover:bg-gray-50'
            }`}
          >
            About Us
          </button>

          {/* Services */}
          <button
            id="mobile-nav-services"
            onClick={() => {
              onNavigate('services');
              onClose();
            }}
            className={`w-full text-left py-3 px-3 rounded-xl text-sm font-semibold ${
              currentPage === 'services'
                ? 'bg-purple-50 text-[#794AFF]'
                : 'text-[#101828] hover:bg-gray-50'
            }`}
          >
            Services
          </button>

          {/* Shop */}
          <button
            id="mobile-nav-shop"
            onClick={() => {
              onNavigate('shop');
              onClose();
            }}
            className={`w-full text-left py-3 px-3 rounded-xl text-sm font-semibold ${
              currentPage === 'shop'
                ? 'bg-purple-50 text-[#794AFF]'
                : 'text-[#101828] hover:bg-gray-50'
            }`}
          >
            Shop & Store
          </button>

          {/* Blogs */}
          <button
            id="mobile-nav-blogs"
            onClick={() => {
              onNavigate('blogs');
              onClose();
            }}
            className={`w-full text-left py-3 px-3 rounded-xl text-sm font-semibold ${
              currentPage === 'blogs'
                ? 'bg-purple-50 text-[#794AFF]'
                : 'text-[#101828] hover:bg-gray-50'
            }`}
          >
            Blogs & News
          </button>

          {/* Pages Accordion */}
          <div>
            <button
              id="mobile-nav-pages"
              onClick={() => setPagesAccordionOpen(!pagesAccordionOpen)}
              className="w-full flex items-center justify-between py-3 px-3 rounded-xl text-sm font-semibold text-[#101828] hover:bg-gray-50"
            >
              <span>Inner Pages</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${pagesAccordionOpen ? 'rotate-180' : ''}`} />
            </button>

            {pagesAccordionOpen && (
              <div className="pl-3 pr-1 py-2 space-y-1 bg-gray-50/60 rounded-xl my-1 border border-gray-100">
                {[
                  { page: 'portfolio' as PageRoute, label: 'Projects / Portfolio' },
                  { page: 'pricing-plan' as PageRoute, label: 'Pricing Plans' },
                  { page: 'teams' as PageRoute, label: 'Team Members' },
                  { page: 'faq' as PageRoute, label: "FAQ's" },
                  { page: 'terms-conditions' as PageRoute, label: 'Terms & Conditions' },
                  { page: 'privacy-policy' as PageRoute, label: 'Privacy Policy' }
                ].map((item) => (
                  <button
                    key={item.page}
                    id={`mobile-inner-${item.page}`}
                    onClick={() => {
                      onNavigate(item.page);
                      onClose();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium ${
                      currentPage === item.page
                        ? 'bg-[#794AFF] text-white font-bold'
                        : 'text-gray-700 hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contact */}
          <button
            id="mobile-nav-contact"
            onClick={() => {
              onNavigate('contact-us');
              onClose();
            }}
            className={`w-full text-left py-3 px-3 rounded-xl text-sm font-semibold ${
              currentPage === 'contact-us'
                ? 'bg-purple-50 text-[#794AFF]'
                : 'text-[#101828] hover:bg-gray-50'
            }`}
          >
            Contact Us
          </button>

        </div>

        {/* Drawer Bottom Contact & Action */}
        <div className="p-5 border-t border-gray-100 space-y-2.5 bg-gray-50">
          {/* External Client Area / Client Login - styled with logo "afe" cyan #1AB7DB */}
          <a
            href="https://theitcafe.in/clientarea/login"
            target="_blank"
            rel="noopener noreferrer"
            id="mobile-drawer-clientarea-btn"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs sm:text-sm font-bold text-white bg-[#1AB7DB] hover:bg-[#149ebd] shadow-xs transition-all active:scale-95"
          >
            <span>Client Login</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Admin Login */}
          <button
            id="mobile-drawer-admin-btn"
            onClick={() => {
              onClose();
              onOpenAuth();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs sm:text-sm font-bold text-amber-300 bg-slate-900 hover:bg-black border border-amber-400/50 shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Admin Login</span>
          </button>

          <div className="relative w-full">
            <div 
              aria-hidden="true" 
              className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] animate-quote-glow -z-10 pointer-events-none" 
            />
            <button
              id="mobile-quote-cta-btn"
              onClick={() => {
                onClose();
                onOpenQuoteModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-full text-xs sm:text-sm font-bold text-white animate-quote-gradient border border-white/25 shadow-md transition-all active:scale-95"
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40 duration-1000" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
              </span>
              <span>Get A Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-xs text-gray-500 space-y-1.5 pt-1">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#00DF8E]" />
              <a 
                href={`tel:+91${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                className="hover:text-gray-800 font-medium transition-colors"
                title={`Call ${COMPANY_INFO.phone}`}
              >
                {COMPANY_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#794AFF]" />
              <a 
                href={`mailto:${COMPANY_INFO.email}`} 
                className="hover:text-gray-800 truncate font-medium transition-colors"
                title={`Email ${COMPANY_INFO.email}`}
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
