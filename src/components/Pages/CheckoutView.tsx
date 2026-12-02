import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, CreditCard, Lock, ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { CartItem, PageRoute, ThemeConfig, OrderRecord } from '../../types';
import { PageBanner } from './PageBanner';

interface CheckoutViewProps {
  currentTheme: ThemeConfig;
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (page: PageRoute) => void;
  onNewOrder?: (order: OrderRecord) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  currentTheme,
  cart,
  onClearCart,
  onNavigate,
  onNewOrder
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal' | 'bank'>('stripe');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      const generatedId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setIsProcessing(false);
      setOrderComplete(true);

      if (onNewOrder) {
        onNewOrder({
          id: generatedId,
          customerName: 'Alexander Ross',
          customerEmail: 'alex.ross@example.com',
          items: cart.map(c => `${c.product.name} (x${c.quantity})`).join(', ') || 'Digital Engineering Assets',
          totalAmount: `$${subtotal.toFixed(2)}`,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          status: 'Completed',
          paymentMethod: paymentMethod === 'stripe' ? 'Credit Card (Stripe)' : paymentMethod === 'paypal' ? 'PayPal' : 'Bank Wire Transfer'
        });
      }

      onClearCart();
    }, 1800);
  };

  return (
    <div id="checkout-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Checkout"
        subtitle="Complete your billing information and pay securely via Stripe, PayPal, or Wire Transfer."
        badge="256-Bit Encrypted"
        currentPageName="Checkout"
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Cart', page: 'cart' },
          { label: 'Checkout' }
        ]}
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16">
        {orderComplete ? (
          /* Order Confirmation Screen */
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-2xl text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-50 text-[#00DF8E] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00DF8E]">
                Payment Successful
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#101828]">
                Thank you for your order!
              </h2>
              <p className="text-xs text-gray-500">
                Order reference: <span className="font-mono font-bold text-gray-900">{orderId}</span>
              </p>
              <p className="text-xs text-gray-500">
                A confirmation email with your digital download links and license key has been delivered.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between text-xs">
              <div className="text-left">
                <div className="font-bold text-gray-800">THE IT CAFE Digital Assets</div>
                <div className="text-gray-400">Lifetime access & free updates</div>
              </div>
              <button
                onClick={() => alert(`Downloading files for order ${orderId}...`)}
                className="px-3.5 py-2 rounded-lg bg-[#794AFF] text-white font-bold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Assets</span>
              </button>
            </div>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('home')}
                className="px-8 py-3 rounded-full bg-[#101828] text-white text-xs font-bold hover:bg-black transition-colors"
              >
                Return to Home
              </button>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <p className="text-sm font-semibold text-gray-600">You don't have any items in your cart to checkout.</p>
            <button
              onClick={() => onNavigate('shop')}
              className="px-6 py-2.5 rounded-full bg-[#794AFF] text-white text-xs font-bold"
            >
              Browse Shop
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Billing Information & Payment Options (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Customer Info Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-5">
                <h3 className="text-base font-bold text-[#101828]">Billing Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">First Name</label>
                    <input type="text" required defaultValue="Alexander" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">Last Name</label>
                    <input type="text" required defaultValue="Ross" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">Email Address</label>
                    <input type="email" required defaultValue="alex.ross@example.com" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">Company Name (Optional)</label>
                    <input type="text" defaultValue="GrowthVanguard Ltd" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Street Address</label>
                  <input type="text" required defaultValue="742 Evergreen Terrace, Suite 100" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]" />
                </div>
              </div>

              {/* Payment Method Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-6">
                <h3 className="text-base font-bold text-[#101828]">Payment Gateway</h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'stripe', name: 'Credit Card (Stripe)' },
                    { id: 'paypal', name: 'PayPal' },
                    { id: 'bank', name: 'Direct Bank Wire' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id as any)}
                      className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center transition-all ${
                        paymentMethod === p.id
                          ? 'border-[#794AFF] bg-purple-50 text-[#794AFF]'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                {/* Card Fields */}
                {paymentMethod === 'stripe' && (
                  <div className="space-y-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Card Number</label>
                      <div className="relative">
                        <CreditCard className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          required
                          defaultValue="4242 •••• •••• 4242"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs font-mono focus:outline-none focus:border-[#794AFF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700">Expiry (MM/YY)</label>
                        <input type="text" required defaultValue="12/28" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-mono focus:outline-none focus:border-[#794AFF]" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700">CVC Code</label>
                        <input type="password" required defaultValue="123" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-mono focus:outline-none focus:border-[#794AFF]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Right: Order Summary Sidebar (4 cols) */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl space-y-6">
                <h3 className="text-base font-bold text-[#101828]">Order Items ({cart.length})</h3>

                <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-gray-50">
                  {cart.map((item) => (
                    <div key={item.product.id} className="pt-2 flex items-center justify-between text-xs">
                      <div className="truncate pr-2">
                        <span className="font-bold text-gray-900">{item.product.name}</span>
                        <div className="text-gray-400">Qty: {item.quantity}</div>
                      </div>
                      <span className="font-bold text-gray-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Digital License</span>
                    <span className="text-[#00DF8E] font-bold">Included</span>
                  </div>
                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-base font-extrabold text-[#101828]">
                    <span>Total</span>
                    <span className="text-xl">${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 px-4 rounded-xl text-xs font-bold text-white shadow-md hover:opacity-95 flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{ backgroundColor: currentTheme.primaryColor }}
                >
                  {isProcessing ? (
                    <span>Authorizing Payment...</span>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Authorize Payment (${subtotal.toFixed(2)})</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400">
                  <ShieldCheck className="w-4 h-4 text-[#00DF8E]" />
                  <span>Encrypted Bank Grade Transaction</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
