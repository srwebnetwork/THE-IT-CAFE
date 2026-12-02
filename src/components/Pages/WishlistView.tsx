import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { ProductItem, PageRoute, ThemeConfig } from '../../types';
import { PageBanner } from './PageBanner';
import { useLocalization } from '../../context/LocalizationContext';

interface WishlistViewProps {
  currentTheme: ThemeConfig;
  wishlist: ProductItem[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: ProductItem) => void;
  onNavigate: (page: PageRoute) => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  currentTheme,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onNavigate
}) => {
  const { formatPrice } = useLocalization();
  return (
    <div id="wishlist-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Saved Wishlist"
        subtitle="Keep track of digital assets, kits, and playbooks you want to acquire."
        badge="Your Favorites"
        currentPageName="Wishlist"
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Shop', page: 'shop' },
          { label: 'Wishlist' }
        ]}
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16">
        {wishlist.length === 0 ? (
          <div className="text-center py-16 space-y-4 max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-full bg-purple-50 text-[#794AFF] flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#101828]">Your Wishlist is Empty</h3>
            <p className="text-xs text-gray-500">Save items while browsing our store to review them later.</p>
            <button
              onClick={() => onNavigate('shop')}
              className="px-6 py-3 rounded-full bg-[#794AFF] text-white text-xs font-bold"
            >
              Browse Shop
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="aspect-16/10 overflow-hidden bg-gray-100 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <button
                      onClick={() => onRemoveFromWishlist(item.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-red-500 hover:bg-white"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold uppercase text-gray-400">{item.category}</span>
                    <h4 className="text-base font-bold text-[#101828]">{item.name}</h4>
                    <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-[#101828]">{formatPrice(item.price)}</span>
                  <button
                    onClick={() => {
                      onAddToCart(item);
                      onRemoveFromWishlist(item.id);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#794AFF] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:opacity-95"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
