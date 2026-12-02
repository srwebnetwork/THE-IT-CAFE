import React, { useState } from 'react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  Lock, 
  Menu, 
  ChevronDown,
  User,
  ExternalLink
} from 'lucide-react';
import { PageRoute, ThemeConfig, UserProfile } from '../../types';
import { COMPANY_INFO } from '../../data/qulandData';
import { useLocalization } from '../../context/LocalizationContext';

interface NavbarProps {
  currentPage: PageRoute;
  currentTheme: ThemeConfig;
  cartCount: number;
  wishlistCount: number;
  currentUser?: UserProfile | null;
  onNavigate: (page: PageRoute) => void;
  onOpenCart?: () => void;
  onOpenCartDrawer?: () => void;
  onOpenSearch?: () => void;
  onOpenSearchModal?: () => void;
  onOpenAuth?: () => void;
  onOpenAuthModal?: () => void;
  onToggleMobileMenu?: () => void;
  onOpenMobileMenu?: () => void;
  onOpenQuoteModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  cartCount,
  wishlistCount,
  currentUser,
  onNavigate,
  onOpenCart,
  onOpenCartDrawer,
  onOpenSearch,
  onOpenSearchModal,
  onOpenAuth,
  onOpenAuthModal,
  onToggleMobileMenu,
  onOpenMobileMenu
}) => {
  const { t } = useLocalization();
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);

  const handleOpenCart = onOpenCartDrawer || onOpenCart || (() => {});
  const handleOpenSearch = onOpenSearchModal || onOpenSearch || (() => {});
  const handleOpenAuth = onOpenAuthModal || onOpenAuth || (() => {});
  const handleToggleMenu = onOpenMobileMenu || onToggleMobileMenu || (() => {});

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 transition-shadow duration-300">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        <div className="flex items-center justify-between h-20 2xl:h-22">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button
              id="brand-logo-btn"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <img
                src={COMPANY_INFO.logo}
                alt={COMPANY_INFO.name}
                referrerPolicy="no-referrer"
                className="h-12 sm:h-[54px] md:h-[58px] w-auto max-w-[230px] sm:max-w-[265px] object-contain object-left transition-transform group-hover:scale-105 drop-shadow-xs"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.endsWith('.svg')) {
                    target.src = '/logo.png';
                  } else if (!target.src.includes('theitcafe.in')) {
                    target.src = 'https://theitcafe.in/wp-content/uploads/2025/04/LOGO-The-IT-Cafe.png';
                  } else {
                    target.style.display = 'none';
                    const fallback = document.getElementById('logo-svg-fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }
                }}
              />
              <div id="logo-svg-fallback" className="hidden items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#794AFF] flex items-center justify-center text-white font-bold text-lg">
                  T
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-[#101828]">
                  THE IT CAFE
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-3">
            
              {/* Home Link with dropdown chevron */}
            <div 
              className="relative"
              onMouseEnter={() => setHomeDropdownOpen(true)}
              onMouseLeave={() => setHomeDropdownOpen(false)}
            >
              <button
                id="nav-home-btn"
                onClick={() => onNavigate('home')}
                className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  currentPage === 'home' 
                    ? 'text-[#794AFF]' 
                    : 'text-[#101828] hover:text-[#794AFF]'
                }`}
              >
                <span>{t.nav.home}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${homeDropdownOpen ? 'rotate-180 text-[#794AFF]' : 'text-gray-400'}`} />
              </button>

              {homeDropdownOpen && (
                <div className="absolute left-0 mt-1 w-48 rounded-xl bg-white shadow-xl border border-gray-100 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <button
                    onClick={() => {
                      onNavigate('home');
                      setHomeDropdownOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold bg-purple-50 text-[#794AFF] cursor-pointer"
                  >
                    Digital Marketing & IT
                  </button>
                </div>
              )}
            </div>

            {/* About Us */}
            <button
              id="nav-about-btn"
              onClick={() => onNavigate('about-us')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'about-us' 
                  ? 'text-[#794AFF]' 
                  : 'text-[#101828] hover:text-[#794AFF]'
              }`}
            >
              {t.nav.about}
            </button>

            {/* Services */}
            <button
              id="nav-services-btn"
              onClick={() => onNavigate('services')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'services' || currentPage === 'service-detail'
                  ? 'text-[#794AFF]' 
                  : 'text-[#101828] hover:text-[#794AFF]'
              }`}
            >
              {t.nav.services}
            </button>

            {/* Shop */}
            <button
              id="nav-shop-btn"
              onClick={() => onNavigate('shop')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'shop' 
                  ? 'text-[#794AFF]' 
                  : 'text-[#101828] hover:text-[#794AFF]'
              }`}
            >
              {t.nav.shop}
            </button>

            {/* Blogs */}
            <button
              id="nav-blogs-btn"
              onClick={() => onNavigate('blogs')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'blogs' || currentPage === 'blog-detail' 
                  ? 'text-[#794AFF]' 
                  : 'text-[#101828] hover:text-[#794AFF]'
              }`}
            >
              {t.nav.blogs}
            </button>

            {/* Pages Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setPagesDropdownOpen(true)}
              onMouseLeave={() => setPagesDropdownOpen(false)}
            >
              <button
                id="nav-pages-btn"
                className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  ['portfolio', 'pricing-plan', 'teams', 'faq', 'terms-conditions', 'privacy-policy', 'services'].includes(currentPage)
                    ? 'text-[#794AFF]' 
                    : 'text-[#101828] hover:text-[#794AFF]'
                }`}
              >
                <span>Pages</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${pagesDropdownOpen ? 'rotate-180 text-[#794AFF]' : 'text-gray-400'}`} />
              </button>

              {pagesDropdownOpen && (
                <div className="absolute left-0 mt-1 w-56 rounded-2xl bg-white shadow-2xl border border-gray-100 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="py-1">
                    {[
                      { page: 'services' as PageRoute, label: t.nav.services },
                      { page: 'portfolio' as PageRoute, label: t.nav.portfolio },
                      { page: 'pricing-plan' as PageRoute, label: t.nav.pricing },
                      { page: 'teams' as PageRoute, label: 'Meet Our Team' },
                      { page: 'faq' as PageRoute, label: "FAQ's" },
                      { page: 'terms-conditions' as PageRoute, label: 'Terms & Conditions' },
                      { page: 'privacy-policy' as PageRoute, label: 'Privacy Policy' },
                    ].map((item) => (
                      <button
                        key={item.page}
                        id={`page-nav-${item.page}`}
                        onClick={() => {
                          onNavigate(item.page);
                          setPagesDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                          currentPage === item.page
                            ? 'bg-purple-50 text-[#794AFF] font-bold'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-[#101828]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contact */}
            <button
              id="nav-contact-btn"
              onClick={() => onNavigate('contact-us')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'contact-us' 
                  ? 'text-[#794AFF]' 
                  : 'text-[#101828] hover:text-[#794AFF]'
              }`}
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Right Action Icons & Sign In Button */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Inline Search Input pill */}
            <div 
              onClick={handleOpenSearch}
              className="relative hidden sm:flex items-center cursor-pointer group"
            >
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 transition-colors group-hover:text-[#794AFF]" />
              <input
                type="text"
                readOnly
                placeholder={`${t.common.search}...`}
                className="pl-9 pr-4 py-2 w-36 lg:w-44 rounded-full border border-gray-200 text-xs text-gray-700 placeholder-gray-400 bg-white/70 focus:outline-none focus:border-[#794AFF] cursor-pointer group-hover:border-gray-300 transition-all shadow-xs"
              />
            </div>

            {/* Wishlist Icon */}
            <button
              id="header-wishlist-btn"
              onClick={() => onNavigate('wishlist')}
              aria-label="Wishlist"
              className="relative p-2 rounded-full text-gray-700 hover:text-[#794AFF] hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <Heart className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-[#794AFF] text-white flex items-center justify-center text-[10px] font-bold">
                {wishlistCount}
              </span>
            </button>

            {/* Cart Icon */}
            <button
              id="header-cart-btn"
              onClick={handleOpenCart}
              aria-label="Shopping Cart"
              className="relative p-2 rounded-full text-gray-700 hover:text-[#794AFF] hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-[#794AFF] text-white flex items-center justify-center text-[10px] font-bold">
                {cartCount}
              </span>
            </button>

            {/* Client Login Button (2nd header) - styled with logo "afe" cyan #1AB7DB */}
            <a
              href="https://theitcafe.in/clientarea/login"
              target="_blank"
              rel="noopener noreferrer"
              id="header-client-login-btn"
              title="Client Login - THE IT CAFE Client Area"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#1AB7DB] hover:bg-[#149ebd] text-white shadow-sm hover:shadow-md hover:shadow-cyan-500/20 transition-all transform active:scale-95 cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>Client Login</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* Mobile menu hamburger button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={handleToggleMenu}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-xl text-gray-700 hover:text-[#794AFF] hover:bg-gray-100 lg:hidden focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
