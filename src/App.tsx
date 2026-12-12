import React, { useState, useEffect } from 'react';
import { PageRoute, ThemeConfig, ServiceItem, BlogPostItem, ProductItem, CartItem, UserProfile, LeadInquiry, OrderRecord, AgencySettings } from './types';
import { CURRENT_THEME, SERVICES, BLOG_POSTS, PRODUCTS, COMPANY_INFO } from './data/qulandData';

// Header & Navigation
import { TopBar } from './components/Header/TopBar';
import { Navbar } from './components/Header/Navbar';
import { MobileMenu } from './components/Header/MobileMenu';
import { Footer } from './components/Footer/Footer';

// Homepage Sections
import { HeroSection } from './components/Hero/HeroSection';
import { DomainSearchSection } from './components/Domain/DomainSearchSection';
import { AiServicesSection } from './components/Home/AiServicesSection';
import { AboutSection } from './components/About/AboutSection';
import { ServicesSection } from './components/Services/ServicesSection';
import { WorkingProcessSection } from './components/Process/WorkingProcessSection';
import { TestimonialSection } from './components/Testimonials/TestimonialSection';
import { BlogSection } from './components/Blog/BlogSection';
import { AuditCtaSection } from './components/CTA/AuditCtaSection';

// Inner Pages
import { AboutUsView } from './components/Pages/AboutUsView';
import { ServicesView } from './components/Pages/ServicesView';
import { ServiceDetailView } from './components/Pages/ServiceDetailView';
import { PortfolioView } from './components/Pages/PortfolioView';
import { PricingView } from './components/Pages/PricingView';
import { TeamsView } from './components/Pages/TeamsView';
import { ShopView } from './components/Pages/ShopView';
import { CartView } from './components/Pages/CartView';
import { CheckoutView } from './components/Pages/CheckoutView';
import { BlogsView } from './components/Pages/BlogsView';
import { BlogDetailView } from './components/Pages/BlogDetailView';
import { FaqView } from './components/Pages/FaqView';
import { ContactView } from './components/Pages/ContactView';
import { TermsView } from './components/Pages/TermsView';
import { PrivacyView } from './components/Pages/PrivacyView';
import { WishlistView } from './components/Pages/WishlistView';
import { UserDashboardView } from './components/Pages/UserDashboardView';
import { AdminDashboardView } from './components/Pages/AdminDashboardView';

// Modals & Floating Widgets
import { CartDrawer } from './components/Modals/CartDrawer';
import { SearchModal } from './components/Modals/SearchModal';
import { AuthModal } from './components/Modals/AuthModal';
import { AuditModal } from './components/Modals/AuditModal';
import { QuoteModal } from './components/Modals/QuoteModal';
import { FloatingChatWidgets } from './components/Floating/FloatingChatWidgets';

export default function App() {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(SERVICES[0]);
  const [selectedBlog, setSelectedBlog] = useState<BlogPostItem | null>(BLOG_POSTS[0]);

  // Persistent CMS State with LocalStorage
  const [services, setServices] = useState<ServiceItem[]>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_services_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some(s => s.category === 'AI Consultation')) {
          return parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return SERVICES;
  });

  const [products, setProducts] = useState<ProductItem[]>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_products');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return PRODUCTS;
  });

  const [blogs, setBlogs] = useState<BlogPostItem[]>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_blogs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return BLOG_POSTS;
  });

  const [leads, setLeads] = useState<LeadInquiry[]>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_leads');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'LEAD-9842',
        clientName: 'Priya Sharma',
        email: 'priya.sharma@nexusfintech.in',
        phone: '+91 98310-44211',
        service: 'Full-Stack Web & Laravel Portal',
        message: 'Looking to overhaul our core financial advisory platform with real-time portfolio dashboards and high-speed API endpoints.',
        date: 'Today, 10:45 AM',
        status: 'New',
        budget: '₹4,50,000',
        source: 'Contact Form'
      },
      {
        id: 'LEAD-9841',
        clientName: 'Vikramaditya Roy',
        email: 'vikram@odishasteeltech.com',
        phone: '+91 70081-99234',
        service: 'Enterprise Cloud Architecture & DevOps',
        message: 'Need migration of on-premise ERP into AWS/GCP with automated Kubernetes CI/CD pipeline and 99.99% high availability.',
        date: 'Yesterday, 04:15 PM',
        status: 'In Progress',
        budget: '₹8,00,000',
        source: 'Quote Request'
      },
      {
        id: 'LEAD-9839',
        clientName: 'David H. Campbell',
        email: 'david@campbellgrowth.com',
        phone: '+1 (415) 890-1204',
        service: 'Instant SEO & Speed Audit',
        message: 'Audit run for campbellgrowth.com. Mobile speed scored 68, requesting deep Core Web Vitals remediation and schema graph fix.',
        date: '2 days ago',
        status: 'Completed',
        budget: '₹35,000',
        source: 'Instant SEO Audit'
      }
    ];
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_orders');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'ORD-892144',
        customerName: 'Marcus Sterling',
        customerEmail: 'marcus.sterling@apex.io',
        items: 'Enterprise Tailwind + Next.js SaaS Kit',
        totalAmount: '$129.00',
        date: 'Today, 11:20 AM',
        status: 'Completed',
        paymentMethod: 'Credit Card (Stripe)'
      },
      {
        id: 'ORD-892140',
        customerName: 'Ananya Mohapatra',
        customerEmail: 'ananya@bhubaneswartech.com',
        items: 'Full Design System & Figma UI Bundle',
        totalAmount: '₹7,450',
        date: 'Yesterday',
        status: 'Completed',
        paymentMethod: 'UPI / Razorpay'
      }
    ];
  });

  const [agencySettings, setAgencySettings] = useState<AgencySettings>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      brandName: COMPANY_INFO.name,
      tagline: 'Premier Full-Stack Engineering, AI Integration & SEO Consultancy',
      email: COMPANY_INFO.email,
      phone: COMPANY_INFO.phone,
      address: COMPANY_INFO.address,
      defaultCurrency: 'INR',
      maintenanceMode: false,
      gstNumber: '21AAAAA0000A1Z5'
    };
  });

  // State update helpers with LocalStorage persistence
  const handleUpdateServices = (newServices: ServiceItem[]) => {
    setServices(newServices);
    try {
      localStorage.setItem('theitcafe_services_v4', JSON.stringify(newServices));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateProducts = (newProducts: ProductItem[]) => {
    setProducts(newProducts);
    try {
      localStorage.setItem('theitcafe_products', JSON.stringify(newProducts));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateBlogs = (newBlogs: BlogPostItem[]) => {
    setBlogs(newBlogs);
    try {
      localStorage.setItem('theitcafe_blogs', JSON.stringify(newBlogs));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateLeads = (newLeads: LeadInquiry[]) => {
    setLeads(newLeads);
    try {
      localStorage.setItem('theitcafe_leads', JSON.stringify(newLeads));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddLead = (lead: LeadInquiry) => {
    handleUpdateLeads([lead, ...leads]);
  };

  const handleUpdateOrders = (newOrders: OrderRecord[]) => {
    setOrders(newOrders);
    try {
      localStorage.setItem('theitcafe_orders', JSON.stringify(newOrders));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddOrder = (order: OrderRecord) => {
    handleUpdateOrders([order, ...orders]);
  };

  const handleUpdateSettings = (newSettings: AgencySettings) => {
    setAgencySettings(newSettings);
    try {
      localStorage.setItem('theitcafe_settings', JSON.stringify(newSettings));
    } catch (e) {
      console.error(e);
    }
  };

  // Single Standard Theme (THE IT CAFE Digital Agency & IT Solutions)
  const currentTheme = CURRENT_THEME;

  // E-commerce Cart & Wishlist State
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 }
  ]);
  const [wishlist, setWishlist] = useState<ProductItem[]>([
    PRODUCTS[1]
  ]);

  // User State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>({
    name: 'Alexander Ross',
    email: 'alex.ross@example.com',
    phone: '+1 (555) 234-5678',
    address: '742 Evergreen Terrace, New York, NY',
    company: 'GrowthVanguard Ltd',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  });

  // Modals & Drawers
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteInitialService, setQuoteInitialService] = useState<string | undefined>(undefined);
  const [auditTargetUrl, setAuditTargetUrl] = useState('');

  const openQuoteModal = (serviceTitle?: string) => {
    setQuoteInitialService(serviceTitle);
    setIsQuoteModalOpen(true);
  };

  // Scroll to top on page change
  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const handleAddToCart = (product: ProductItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: ProductItem) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(p => p.id !== productId));
  };

  // Trigger Audit Modal from Hero or CTA
  const handleTriggerAudit = (url: string) => {
    setAuditTargetUrl(url);
    setIsAuditModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-inter antialiased selection:bg-[#794AFF] selection:text-white">
      
      {/* Maintenance Mode Emergency Alert Banner */}
      {agencySettings.maintenanceMode && currentPage !== 'admin-dashboard' && (
        <div className="w-full bg-amber-500 text-white px-4 py-2.5 text-xs font-semibold flex items-center justify-between shadow-xs sticky top-0 z-50">
          <div className="flex items-center gap-2 max-w-5xl mx-auto">
            <span className="px-2 py-0.5 rounded bg-black/20 text-[10px] font-bold uppercase tracking-wider">Maintenance Mode</span>
            <span>Agency portal is currently undergoing scheduled infrastructure updates. Public orders and requests are monitored by staff.</span>
          </div>
          <button
            onClick={() => navigateTo('admin-dashboard')}
            className="underline hover:text-amber-100 font-bold ml-4 cursor-pointer text-xs flex-shrink-0"
          >
            Super Admin Access →
          </button>
        </div>
      )}

      {/* Top Header Bar */}
      {currentPage !== 'admin-dashboard' && (
        <TopBar
          currentTheme={currentTheme}
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onNavigate={navigateTo}
        />
      )}

      {/* Main Responsive Sticky Navbar */}
      {currentPage !== 'admin-dashboard' && (
        <Navbar
          currentTheme={currentTheme}
          currentPage={currentPage}
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
          wishlistCount={wishlist.length}
          currentUser={currentUser}
          onNavigate={navigateTo}
          onOpenCartDrawer={() => setIsCartDrawerOpen(true)}
          onOpenSearchModal={() => setIsSearchModalOpen(true)}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      )}

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentPage={currentPage}
        currentTheme={currentTheme}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onNavigate={navigateTo}
        onOpenCart={() => {
          setIsMobileMenuOpen(false);
          setIsCartDrawerOpen(true);
        }}
        onOpenAuth={() => {
          setIsMobileMenuOpen(false);
          setIsAuthModalOpen(true);
        }}
        onOpenQuoteModal={() => {
          setIsMobileMenuOpen(false);
          setIsQuoteModalOpen(true);
        }}
      />

      {/* Main Routed Page Content */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <div className="w-full">
            <HeroSection
              currentTheme={currentTheme}
              onNavigate={navigateTo}
              onRunAudit={handleTriggerAudit}
              onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
            />
            <DomainSearchSection
              onOpenQuoteModal={(prefill) => {
                setIsQuoteModalOpen(true);
              }}
            />
            <AiServicesSection
              onNavigate={navigateTo}
              onSelectService={(service) => {
                setSelectedService(service);
                navigateTo('service-detail');
              }}
              onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
            />
            <AboutSection
              currentTheme={currentTheme}
              onNavigate={navigateTo}
            />
            <ServicesSection
              currentTheme={currentTheme}
              onNavigate={navigateTo}
              onSelectService={(service) => {
                setSelectedService(service);
                navigateTo('service-detail');
              }}
              services={services}
            />
            <WorkingProcessSection
              currentTheme={currentTheme}
              onNavigate={navigateTo}
              onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
            />
            <TestimonialSection
              currentTheme={currentTheme}
            />
            <AuditCtaSection
              currentTheme={currentTheme}
              onRunAudit={handleTriggerAudit}
            />
            <BlogSection
              currentTheme={currentTheme}
              onNavigate={navigateTo}
              onSelectBlog={(blog) => {
                setSelectedBlog(blog);
                navigateTo('blog-detail');
              }}
              blogs={blogs}
            />
          </div>
        )}

        {currentPage === 'about-us' && (
          <AboutUsView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onSelectService={(service) => {
              setSelectedService(service);
              navigateTo('service-detail');
            }}
            onOpenQuoteModal={openQuoteModal}
            services={services}
          />
        )}

        {currentPage === 'service-detail' && (
          <ServiceDetailView
            currentTheme={currentTheme}
            service={selectedService}
            onNavigate={navigateTo}
            onSelectService={setSelectedService}
            onOpenQuoteModal={openQuoteModal}
            services={services}
          />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {(currentPage === 'pricing' || (currentPage as string) === 'pricing-plan') && (
          <PricingView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'teams' && (
          <TeamsView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'shop' && (
          <ShopView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map(w => w.id)}
            products={products}
          />
        )}

        {currentPage === 'cart' && (
          <CartView
            currentTheme={currentTheme}
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutView
            currentTheme={currentTheme}
            cart={cart}
            onClearCart={handleClearCart}
            onNavigate={navigateTo}
            onNewOrder={handleAddOrder}
          />
        )}

        {currentPage === 'blogs' && (
          <BlogsView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onSelectBlog={(blog) => {
              setSelectedBlog(blog);
              navigateTo('blog-detail');
            }}
            blogs={blogs}
          />
        )}

        {currentPage === 'blog-detail' && (
          <BlogDetailView
            currentTheme={currentTheme}
            post={selectedBlog}
            onNavigate={navigateTo}
            onSelectBlog={setSelectedBlog}
          />
        )}

        {currentPage === 'faq' && (
          <FaqView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {(currentPage === 'contact-us' || (currentPage as string) === 'contact') && (
          <ContactView
            currentTheme={currentTheme}
            onNavigate={navigateTo}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
            onNewLead={handleAddLead}
          />
        )}

        {(currentPage === 'terms' || (currentPage as string) === 'terms-conditions') && (
          <TermsView onNavigate={navigateTo} />
        )}

        {(currentPage === 'privacy' || (currentPage as string) === 'privacy-policy') && (
          <PrivacyView onNavigate={navigateTo} />
        )}

        {currentPage === 'wishlist' && (
          <WishlistView
            currentTheme={currentTheme}
            wishlist={wishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={handleAddToCart}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'user-dashboard' && (
          <UserDashboardView
            currentTheme={currentTheme}
            user={currentUser}
            onLogout={() => setCurrentUser(null)}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'admin-dashboard' && (
          <AdminDashboardView
            currentTheme={currentTheme}
            user={currentUser}
            onLogout={() => {
              setCurrentUser(null);
              navigateTo('home');
            }}
            onNavigate={navigateTo}
            services={services}
            onUpdateServices={handleUpdateServices}
            products={products}
            onUpdateProducts={handleUpdateProducts}
            blogs={blogs}
            onUpdateBlogs={handleUpdateBlogs}
            leads={leads}
            onUpdateLeads={handleUpdateLeads}
            orders={orders}
            onUpdateOrders={handleUpdateOrders}
            settings={agencySettings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
      </main>

      {/* Global Agency Footer */}
      {currentPage !== 'admin-dashboard' && (
        <Footer
          currentTheme={currentTheme}
          onNavigate={navigateTo}
          onSelectService={(service) => {
            setSelectedService(service);
            navigateTo('service-detail');
          }}
        />
      )}

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onNavigate={navigateTo}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onNavigate={navigateTo}
        onSelectService={(service) => {
          setSelectedService(service);
          navigateTo('service-detail');
        }}
        onSelectBlog={(blog) => {
          setSelectedBlog(blog);
          navigateTo('blog-detail');
        }}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onLogin={setCurrentUser}
        onLogout={() => setCurrentUser(null)}
        onNavigate={navigateTo}
      />

      {/* Domain SEO & Performance Audit Results Modal */}
      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        targetUrl={auditTargetUrl}
        currentTheme={currentTheme}
        onOpenQuoteModal={() => {
          setIsAuditModalOpen(false);
          setIsQuoteModalOpen(true);
        }}
        onNavigate={(page) => {
          setIsAuditModalOpen(false);
          navigateTo(page);
        }}
        onNewLead={handleAddLead}
      />

      {/* Request Custom Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => {
          setIsQuoteModalOpen(false);
          setQuoteInitialService(undefined);
        }}
        currentTheme={currentTheme}
        onNewLead={handleAddLead}
        initialService={quoteInitialService}
        services={services}
      />

      {/* Floating Dual-Side Chat Widgets (Left: WhatsApp, Right: Tawk.to) */}
      {currentPage !== 'admin-dashboard' && (
        <FloatingChatWidgets onNewLead={handleAddLead} />
      )}

    </div>
  );
}
