import React, { useState } from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CheckCircle2, Tag } from 'lucide-react';
import { CartItem, PageRoute, ThemeConfig } from '../../types';
import { PageBanner } from './PageBanner';

interface CartViewProps {
  currentTheme: ThemeConfig;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const CartView: React.FC<CartViewProps> = ({
  currentTheme,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'QULAND20') {
      setDiscountPercent(20);
      setCouponMsg('Success: 20% discount applied!');
    } else {
      setCouponMsg('Invalid coupon code. Try "QULAND20"');
    }
  };

  return (
    <div id="cart-full-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Shopping Cart"
        subtitle="Review your digital orders, apply voucher discount coupons, and proceed to instant checkout."
        badge="Instant Checkout"
        currentPageName="Cart"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20">
        {cart.length === 0 ? (
          <div className="text-center py-16 space-y-4 max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-purple-50 text-[#794AFF] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-[#101828]">Your Cart is Empty</h2>
            <p className="text-xs text-gray-500">
              Browse our digital products store for agency toolkits, design bundles, and guides.
            </p>
            <button
              onClick={() => onNavigate('shop')}
              className="px-8 py-3.5 rounded-full bg-[#794AFF] text-white text-xs font-bold shadow-md hover:opacity-95"
            >
              Explore Store
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Cart Items Table (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#101828]">
                    Cart Items ({cart.reduce((acc, i) => acc + i.quantity, 0)})
                  </h3>
                  <button
                    onClick={onClearCart}
                    className="text-xs font-bold text-red-500 hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {cart.map((item) => (
                    <div key={item.product.id} className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-2xl object-cover border border-gray-100"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-[#101828]">{item.product.name}</h4>
                          <span className="text-xs text-gray-400">{item.product.category}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between w-full sm:w-auto sm:gap-8">
                        <div className="text-xs font-bold text-gray-900">
                          ${item.product.price.toFixed(2)}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="p-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="p-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-sm font-black text-[#101828]">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-2 text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Box */}
              <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <form onSubmit={handleApplyCoupon} className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative">
                    <Tag className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon: QULAND20"
                      className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-mono uppercase focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#101828] text-white text-xs font-bold hover:bg-black"
                  >
                    Apply
                  </button>
                </form>

                {couponMsg && (
                  <span className={`text-xs font-bold ${discountPercent > 0 ? 'text-[#00DF8E]' : 'text-red-500'}`}>
                    {couponMsg}
                  </span>
                )}
              </div>
            </div>

            {/* Order Summary (4 cols) */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl space-y-6">
                <h3 className="text-lg font-bold text-[#101828]">Order Summary</h3>

                <div className="space-y-3 text-xs text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>

                  {discountPercent > 0 && (
                    <div className="flex items-center justify-between text-[#00DF8E] font-bold">
                      <span>Discount (20%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span>Instant Digital Delivery</span>
                    <span className="font-bold text-[#00DF8E]">FREE</span>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-base">
                    <span className="font-extrabold text-[#101828]">Total Due</span>
                    <span className="font-black text-2xl text-[#101828]">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('checkout')}
                  className="w-full py-4 px-4 rounded-xl text-xs font-bold text-white shadow-md hover:opacity-95 flex items-center justify-center gap-2"
                  style={{ backgroundColor: currentTheme.primaryColor }}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-[11px] text-gray-400 text-center space-y-1">
                  <div>🔒 256-bit SSL encrypted checkout</div>
                  <div>Instant download link & invoice sent by email</div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
