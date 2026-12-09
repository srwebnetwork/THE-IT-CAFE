import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag, Heart, Star, Check, Search, X, ChevronRight, PackageOpen } from 'lucide-react';
import { ThemeConfig, PageRoute, ProductItem } from '../../types';
import { PRODUCTS } from '../../data/qulandData';
import { useLocalization } from '../../context/LocalizationContext';

interface ShopViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onAddToCart: (product: ProductItem) => void;
  onToggleWishlist: (product: ProductItem) => void;
  wishlistIds: string[];
  products?: ProductItem[];
}

export const ShopView: React.FC<ShopViewProps> = ({
  currentTheme: _currentTheme,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  products = PRODUCTS
}) => {
  const { formatPrice } = useLocalization();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const toastTimerRef = useRef<number | null>(null);

  const categories = [
    'All',
    'Digital Assets',
    'Marketing Tools',
    'E-Books & Guides',
    'DevOps & Cloud',
    'Code Templates',
    'Social Media'
  ];

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch =
      normalizedQuery === '' ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery);
    return matchCat && matchSearch;
  });

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setAddedNotice(product.name);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setAddedNotice(null);
      toastTimerRef.current = null;
    }, 2800);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div id="shop-page" className="shop-glass-canvas relative w-full min-h-screen overflow-x-clip">
      {/* Ambient Prism Mesh Orbs — Strictly Scoped Inside #shop-page */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
        <div className="shop-glass-orb-primary absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full" />
        <div className="shop-glass-orb-cyan absolute top-16 -right-28 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full" />
        <div className="shop-glass-orb-violet absolute top-[44%] left-[22%] w-[440px] h-[440px] sm:w-[600px] sm:h-[600px] rounded-full" />
        <div className="shop-glass-orb-mint absolute bottom-12 right-[12%] w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] rounded-full" />
        <div className="shop-glass-orb-primary absolute -bottom-28 -left-16 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] rounded-full opacity-75" />
      </div>

      {/* Glassmorphic Toast Notice */}
      {addedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="shop-glass-toast fixed top-24 right-4 sm:right-6 z-50 px-4 py-3.5 rounded-2xl text-white flex items-center gap-3 max-w-sm"
        >
          <div className="w-8 h-8 rounded-xl bg-[#00DF8E]/90 text-[#0f172a] flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 stroke-[2.75]" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold tracking-tight text-white">Added to Cart</div>
            <div className="text-[11px] text-slate-200 truncate">{addedNotice}</div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className="ml-2 px-3 py-1.5 rounded-xl bg-[#794AFF] hover:bg-[#6938ff] text-white text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Main Glassmorphic Content Wrapper */}
      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 pt-10 sm:pt-14 pb-20 lg:pb-24 space-y-10">
        {/* Glassmorphic Hero Header */}
        <section className="shop-glass-hero rounded-3xl px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              {/* Breadcrumb Trail */}
              <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#794AFF] transition-colors"
                >
                  Home
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-900 font-semibold">Shop</span>
              </nav>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                Digital Store
              </h1>

              <p className="text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed">
                Production-ready UI kits, SEO toolkits, marketing playbooks, and cloud automation templates crafted for modern digital teams.
              </p>
            </div>

            {/* Catalog Summary Readout */}
            <div className="flex items-center gap-6 sm:gap-8 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/50">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                  {products.length}
                </div>
                <div className="text-xs font-medium text-slate-600">Digital Kits</div>
              </div>
              <div className="h-9 w-px bg-white/60" aria-hidden="true" />
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                  {categories.length - 1}
                </div>
                <div className="text-xs font-medium text-slate-600">Categories</div>
              </div>
              <div className="h-9 w-px bg-white/60" aria-hidden="true" />
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                  4.9
                </div>
                <div className="text-xs font-medium text-slate-600">Avg Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Glassmorphic Filter & Search Toolbar */}
        <section
          aria-label="Filter and search products"
          className="shop-glass-toolbar rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Product categories">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'shop-glass-chip-active text-white'
                      : 'shop-glass-chip text-slate-800 hover:text-[#5b2ee6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="shop-glass-input w-full pl-10 pr-9 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-slate-800 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <span className="hidden sm:inline-block text-xs font-semibold text-slate-700 whitespace-nowrap tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </section>

        {/* Glassmorphic Product Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="shop-glass-hero rounded-3xl px-6 py-16 text-center max-w-xl mx-auto space-y-4">
            <div className="w-14 h-14 rounded-2xl shop-glass-icon-btn mx-auto flex items-center justify-center text-[#794AFF]">
              <PackageOpen className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-slate-950">No matching products found</h2>
            <p className="text-sm text-slate-600">
              Try another keyword or clear your active category filter to browse the full catalog.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="shop-glass-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filtered.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const imageFailed = failedImages[product.id];
              const discountPct =
                product.originalPrice && product.originalPrice > product.price
                  ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                  : null;

              return (
                <article
                  key={product.id}
                  className="shop-glass-card rounded-3xl p-3 flex flex-col justify-between group"
                >
                  <div>
                    {/* Frosted Inset Media Container */}
                    <div className="shop-glass-media-frame relative aspect-16/11 rounded-2xl overflow-hidden">
                      {imageFailed ? (
                        <div className="w-full h-full bg-gradient-to-br from-[#794AFF]/20 via-sky-200/40 to-indigo-200/40 flex flex-col items-center justify-center gap-2 text-slate-700 p-4 text-center">
                          <ShoppingBag className="w-8 h-8 text-[#794AFF]/70" />
                          <span className="text-xs font-semibold">{product.name}</span>
                        </div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}

                      {/* Subtle top glass sheen overlay */}
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-white/15"
                        aria-hidden="true"
                      />

                      {/* Frosted Dark-Glass Badge */}
                      {product.badge && (
                        <span className="shop-glass-media-badge absolute top-3 left-3 px-3 py-1 rounded-lg text-white text-[11px] font-semibold tracking-wide">
                          {product.badge}
                        </span>
                      )}

                      {/* Frosted Glass Wishlist Button */}
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product)}
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                        aria-pressed={isWishlisted}
                        className={`shop-glass-icon-btn absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                          isWishlisted
                            ? 'text-rose-500'
                            : 'text-slate-700 hover:text-rose-500'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="px-3 pt-5 pb-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#5b2ee6] uppercase tracking-wider text-[11px]">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1 tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                          <span className="font-bold text-slate-900">{product.rating.toFixed(1)}</span>
                          <span className="text-slate-600">({product.reviewsCount})</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-950 group-hover:text-[#5b2ee6] transition-colors line-clamp-1 leading-snug">
                        {product.name}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-slate-700 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Glass Footer Action Row */}
                  <div className="px-3 pt-4 pb-2 mt-1 border-t border-white/60 flex items-center justify-between gap-3">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="text-xl font-extrabold text-slate-950">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-500 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>
                      {discountPct && (
                        <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                          Save {discountPct}%
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className="shop-glass-cta inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs font-bold whitespace-nowrap shrink-0 transition-all"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
