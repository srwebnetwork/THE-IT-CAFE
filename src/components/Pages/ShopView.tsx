import React, { useState } from 'react';
import { ShoppingBag, Heart, Star, Check, Sparkles, Filter, Search } from 'lucide-react';
import { ThemeConfig, PageRoute, ProductItem } from '../../types';
import { PRODUCTS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';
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
  currentTheme,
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

  const categories = ['All', 'Digital Assets', 'Marketing Tools', 'E-Books & Guides', 'DevOps & Cloud', 'Code Templates', 'Social Media'];

  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setAddedNotice(product.name);
    setTimeout(() => setAddedNotice(null), 2500);
  };

  return (
    <div id="shop-page" className="w-full">
      {/* Toast notice */}
      {addedNotice && (
        <div className="fixed top-24 right-6 z-50 p-4 rounded-2xl bg-[#101828] text-white shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
          <div className="w-8 h-8 rounded-full bg-[#00DF8E] text-black flex items-center justify-center font-bold">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold">Added to Cart!</div>
            <div className="text-[11px] text-gray-400">{addedNotice}</div>
          </div>
          <button
            onClick={() => onNavigate('cart')}
            className="ml-3 px-3 py-1.5 rounded-lg bg-[#794AFF] text-white text-[11px] font-bold"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Digital Store"
        subtitle="Production-ready UI kits, SEO toolkits, marketing playbooks, and cloud automation templates for elite agencies."
        badge="Asset Marketplace"
        currentPageName="Shop"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20 space-y-12">
        {/* Controls: Search and Category Pills */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#794AFF] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-16/11 overflow-hidden bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badges */}
                    {product.badge && (
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#101828] text-white text-[10px] font-bold shadow-md">
                        {product.badge}
                      </span>
                    )}

                    {/* Wishlist toggle */}
                    <button
                      onClick={() => onToggleWishlist(product)}
                      aria-label="Toggle wishlist"
                      className={`absolute top-3.5 right-3.5 p-2 rounded-full shadow-md transition-colors ${
                        isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
                    </button>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400 text-xs">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-gray-800">{product.rating}</span>
                        <span className="text-gray-400">({product.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-[#101828] group-hover:text-[#794AFF] transition-colors line-clamp-1">
                      {product.name}
                    </h3>

                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-extrabold text-[#101828]">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95 transition-opacity"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
