import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, PageRoute } from '../../types';
import { useLocalization } from '../../context/LocalizationContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate
}) => {
  const { formatPrice } = useLocalization();
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div id="cart-drawer-modal" className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#794AFF]" />
            <h3 className="text-base font-bold text-[#101828]">
              Your Cart ({cart.reduce((acc, i) => acc + i.quantity, 0)})
            </h3>
          </div>

          <button
            id="cart-drawer-close"
            onClick={onClose}
            aria-label="Close cart"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-purple-50 text-[#794AFF] flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-[#101828]">Your cart is empty</h4>
                <p className="text-xs text-gray-500">Discover top agency templates, toolkits, and bundles in our store.</p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNavigate('shop');
                }}
                className="px-6 py-2.5 rounded-full bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95"
              >
                Browse Shop
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.product.id}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#101828] truncate mb-1">
                    {item.product.name}
                  </h4>
                  <div className="text-xs font-bold text-[#794AFF]">
                    {formatPrice(item.product.price)}
                  </div>

                  {/* Quantity adjustment */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, -1)}
                      className="p-1 rounded-md bg-white border border-gray-200 text-gray-600 hover:text-black"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 1)}
                      className="p-1 rounded-md bg-white border border-gray-200 text-gray-600 hover:text-black"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  aria-label="Remove item"
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-gray-50 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="text-lg font-black text-[#101828]">{formatPrice(subtotal)}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  onClose();
                  onNavigate('cart');
                }}
                className="py-3 px-4 rounded-xl border border-gray-300 bg-white text-xs font-bold text-gray-800 hover:bg-gray-100 transition-colors text-center"
              >
                View Full Cart
              </button>

              <button
                onClick={() => {
                  onClose();
                  onNavigate('checkout');
                }}
                className="py-3 px-4 rounded-xl bg-[#794AFF] text-xs font-bold text-white shadow-md hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
