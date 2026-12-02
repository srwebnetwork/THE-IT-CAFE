import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Layers,
  ShoppingBag,
  FileText,
  Mail,
  Receipt,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Search,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  LogOut,
  ChevronRight,
  ChevronDown,
  DollarSign,
  TrendingUp,
  X,
  Download,
  Eye,
  Phone,
  MapPin,
  Menu,
  Check,
  Sparkles,
  AlertCircle,
  Bell,
  RefreshCw,
  Printer,
  Activity,
  Filter,
  BarChart3,
  Server,
  UserCheck,
  FileSpreadsheet,
  ToggleLeft,
  ToggleRight,
  Globe,
  Sliders,
  Target,
  Smartphone,
  Monitor,
  BookOpen
} from 'lucide-react';
import {
  UserProfile,
  PageRoute,
  ThemeConfig,
  ServiceItem,
  ProductItem,
  BlogPostItem,
  LeadInquiry,
  OrderRecord,
  AgencySettings,
  AdminLogItem,
  ArticleSeoConfig
} from '../../types';
import { ArticleWriterSeoModal } from '../Admin/ArticleWriterSeoModal';
import { analyzeArticleSeo } from '../../utils/seoAnalyzer';

interface AdminDashboardViewProps {
  currentTheme: ThemeConfig;
  user: UserProfile | null;
  onLogout: () => void;
  onNavigate: (page: PageRoute) => void;
  services: ServiceItem[];
  onUpdateServices: (services: ServiceItem[]) => void;
  products: ProductItem[];
  onUpdateProducts: (products: ProductItem[]) => void;
  blogs: BlogPostItem[];
  onUpdateBlogs: (blogs: BlogPostItem[]) => void;
  leads: LeadInquiry[];
  onUpdateLeads: (leads: LeadInquiry[]) => void;
  orders: OrderRecord[];
  onUpdateOrders: (orders: OrderRecord[]) => void;
  settings: AgencySettings;
  onUpdateSettings: (settings: AgencySettings) => void;
}

type AdminTab = 'overview' | 'services' | 'products' | 'blogs' | 'leads' | 'orders' | 'logs' | 'settings';

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  user,
  onLogout,
  onNavigate,
  services,
  onUpdateServices,
  products,
  onUpdateProducts,
  blogs,
  onUpdateBlogs,
  leads,
  onUpdateLeads,
  orders,
  onUpdateOrders,
  settings,
  onUpdateSettings
}) => {
  // Sidebar state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Top header search & notification drawer
  const [globalSearch, setGlobalSearch] = useState('');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Time period filter
  const [timePeriod, setTimePeriod] = useState<'30days' | 'quarter' | 'year'>('30days');
  const [chartMetric, setChartMetric] = useState<'revenue' | 'leads'>('revenue');

  // Audit Logs State (persisted in localStorage)
  const [auditLogs, setAuditLogs] = useState<AdminLogItem[]>(() => {
    try {
      const saved = localStorage.getItem('theitcafe_audit_logs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'LOG-1',
        action: 'System Initialized',
        detail: 'Super Admin session established with zero-downtime health status',
        timestamp: 'Today, 09:00 AM',
        adminName: 'Admin Manager',
        type: 'security'
      },
      {
        id: 'LOG-2',
        action: 'Inquiry Processed',
        detail: 'Priya Sharma lead updated to In Progress',
        timestamp: 'Today, 10:52 AM',
        adminName: 'Admin Manager',
        type: 'lead'
      }
    ];
  });

  const addAuditLog = (action: string, detail: string, type: AdminLogItem['type']) => {
    const newLog: AdminLogItem = {
      id: `LOG-${Date.now()}`,
      action,
      detail,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      adminName: user?.name || 'Admin Manager',
      type
    };
    const updated = [newLog, ...auditLogs.slice(0, 49)];
    setAuditLogs(updated);
    try {
      localStorage.setItem('theitcafe_audit_logs', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Filters & Search
  const [serviceSearch, setServiceSearch] = useState('');
  const [serviceCategory, setServiceCategory] = useState<string>('All');
  const [productSearch, setProductSearch] = useState('');
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<'All' | 'New' | 'In Progress' | 'Completed'>('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');

  // Modals state
  const [isAddServiceModalOpen, setIsAddServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);

  const [isAddBlogModalOpen, setIsAddBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPostItem | null>(null);

  const [selectedLeadModal, setSelectedLeadModal] = useState<LeadInquiry | null>(null);
  const [isManualLeadModalOpen, setIsManualLeadModalOpen] = useState(false);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<OrderRecord | null>(null);

  // Form states: Services
  const [serviceFormTitle, setServiceFormTitle] = useState('');
  const [serviceFormCategory, setServiceFormCategory] = useState('Development');
  const [serviceFormShortDesc, setServiceFormShortDesc] = useState('');
  const [serviceFormFullDesc, setServiceFormFullDesc] = useState('');
  const [serviceFormFeatures, setServiceFormFeatures] = useState('Enterprise Cloud Architecture, Real-Time SLA, CI/CD Deployment');

  // Form states: Products
  const [productFormName, setProductFormName] = useState('');
  const [productFormCategory, setProductFormCategory] = useState('UI Kits');
  const [productFormPrice, setProductFormPrice] = useState('49');
  const [productFormStock, setProductFormStock] = useState('100');
  const [productFormDesc, setProductFormDesc] = useState('');

  // Form states: Blog & SEO Filters
  const [blogSearch, setBlogSearch] = useState('');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState('all');
  const [blogSeoFilter, setBlogSeoFilter] = useState<'all' | 'excellent' | 'good' | 'needs-work'>('all');
  const [blogViewMode, setBlogViewMode] = useState<'grid' | 'table'>('grid');

  // Compute SEO stats for all blogs
  const blogsWithSeo = useMemo(() => {
    return blogs.map(blog => {
      if (blog.seo && blog.seo.seoScore) return blog;
      const initialKw = blog.tags?.[0] || blog.category;
      const analysis = analyzeArticleSeo({
        title: blog.title,
        excerpt: blog.excerpt,
        content: blog.content,
        category: blog.category,
        author: blog.author,
        focusKeyword: initialKw,
        metaTitle: `${blog.title} | THE IT CAFE`,
        metaDescription: blog.excerpt,
        slug: blog.slug
      });
      return {
        ...blog,
        seo: {
          focusKeyword: initialKw,
          secondaryKeywords: blog.tags || [],
          metaTitle: `${blog.title} | THE IT CAFE`,
          metaDescription: blog.excerpt,
          slug: blog.slug,
          canonicalUrl: `https://theitcafe.com/insights/${blog.slug}`,
          robots: 'index, follow' as const,
          schemaType: 'TechArticle' as const,
          ogTitle: blog.title,
          ogDescription: blog.excerpt,
          ogImage: blog.image,
          seoScore: analysis.seoScore,
          readabilityScore: analysis.readabilityScore,
          keywordDensity: analysis.keywordDensity,
          wordCount: analysis.wordCount,
          checks: analysis.checks
        }
      };
    });
  }, [blogs]);

  // Filtered blogs based on search, category, and SEO score
  const filteredBlogs = useMemo(() => {
    return blogsWithSeo.filter(b => {
      const q = blogSearch.toLowerCase();
      const matchesSearch = !q || b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        (b.seo?.focusKeyword && b.seo.focusKeyword.toLowerCase().includes(q));

      const matchesCat = blogCategoryFilter === 'all' || b.category === blogCategoryFilter;

      const score = b.seo?.seoScore || 75;
      let matchesSeo = true;
      if (blogSeoFilter === 'excellent') matchesSeo = score >= 85;
      else if (blogSeoFilter === 'good') matchesSeo = score >= 70 && score < 85;
      else if (blogSeoFilter === 'needs-work') matchesSeo = score < 70;

      return matchesSearch && matchesCat && matchesSeo;
    });
  }, [blogsWithSeo, blogSearch, blogCategoryFilter, blogSeoFilter]);

  // Blog SEO Overall KPIs
  const blogSeoMetrics = useMemo(() => {
    if (blogsWithSeo.length === 0) return { avgScore: 0, excellentCount: 0, totalWords: 0 };
    const totalScore = blogsWithSeo.reduce((acc, b) => acc + (b.seo?.seoScore || 70), 0);
    const avgScore = Math.round(totalScore / blogsWithSeo.length);
    const excellentCount = blogsWithSeo.filter(b => (b.seo?.seoScore || 0) >= 85).length;
    const totalWords = blogsWithSeo.reduce((acc, b) => acc + (b.seo?.wordCount || 450), 0);
    return { avgScore, excellentCount, totalWords };
  }, [blogsWithSeo]);

  // Form states: Manual Lead
  const [manualLeadName, setManualLeadName] = useState('');
  const [manualLeadEmail, setManualLeadEmail] = useState('');
  const [manualLeadPhone, setManualLeadPhone] = useState('');
  const [manualLeadService, setManualLeadService] = useState(services[0]?.title || 'Custom Development');
  const [manualLeadBudget, setManualLeadBudget] = useState('₹1,50,000');
  const [manualLeadMessage, setManualLeadMessage] = useState('');

  // Form states: Settings
  const [settingsBrand, setSettingsBrand] = useState(settings.brandName);
  const [settingsTagline, setSettingsTagline] = useState(settings.tagline);
  const [settingsEmail, setSettingsEmail] = useState(settings.email);
  const [settingsPhone, setSettingsPhone] = useState(settings.phone);
  const [settingsAddress, setSettingsAddress] = useState(settings.address);
  const [settingsCurrency, setSettingsCurrency] = useState<'INR' | 'USD'>(settings.defaultCurrency);
  const [settingsMaintenance, setSettingsMaintenance] = useState(settings.maintenanceMode);
  const [settingsGst, setSettingsGst] = useState(settings.gstNumber || '21AAAAA0000A1Z5');

  // ==========================================
  // HANDLERS: SERVICES CRUD
  // ==========================================
  const handleOpenAddService = () => {
    setEditingService(null);
    setServiceFormTitle('');
    setServiceFormCategory('Services');
    setServiceFormShortDesc('');
    setServiceFormFullDesc('');
    setServiceFormFeatures('Cloud Native Architecture, High Performance Delivery, Dedicated 24/7 SLA');
    setIsAddServiceModalOpen(true);
  };

  const handleOpenEditService = (service: ServiceItem) => {
    setEditingService(service);
    setServiceFormTitle(service.title);
    setServiceFormCategory(service.category);
    setServiceFormShortDesc(service.shortDesc);
    setServiceFormFullDesc(service.fullDesc);
    setServiceFormFeatures(service.features ? service.features.join(', ') : '');
    setIsAddServiceModalOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceFormTitle.trim()) return;

    const featureList = serviceFormFeatures
      .split(',')
      .map(f => f.trim())
      .filter(Boolean);

    if (editingService) {
      const updated = services.map(s => s.id === editingService.id ? {
        ...s,
        title: serviceFormTitle,
        category: serviceFormCategory,
        shortDesc: serviceFormShortDesc,
        fullDesc: serviceFormFullDesc || serviceFormShortDesc,
        features: featureList
      } : s);
      onUpdateServices(updated);
      addAuditLog('Updated Service', `Service "${serviceFormTitle}" modified`, 'service');
      showToast(`Service "${serviceFormTitle}" updated successfully.`);
    } else {
      const newSvc: ServiceItem = {
        id: `svc-${Date.now()}`,
        title: serviceFormTitle,
        slug: serviceFormTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        icon: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&auto=format&fit=crop&q=80',
        shortDesc: serviceFormShortDesc,
        fullDesc: serviceFormFullDesc || serviceFormShortDesc,
        features: featureList.length > 0 ? featureList : ['SLA Guaranteed', 'Full Code Access'],
        category: serviceFormCategory,
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80'
      };
      onUpdateServices([newSvc, ...services]);
      addAuditLog('Created Service', `Published new service "${serviceFormTitle}"`, 'service');
      showToast(`New service "${serviceFormTitle}" published to live site.`);
    }

    setIsAddServiceModalOpen(false);
  };

  const handleDeleteService = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete service "${title}" from the public site?`)) {
      const updated = services.filter(s => s.id !== id);
      onUpdateServices(updated);
      addAuditLog('Deleted Service', `Removed service "${title}"`, 'service');
      showToast(`Deleted service "${title}".`);
    }
  };

  // ==========================================
  // HANDLERS: PRODUCTS CRUD
  // ==========================================
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductFormName('');
    setProductFormCategory('UI Kits');
    setProductFormPrice('49');
    setProductFormStock('100');
    setProductFormDesc('');
    setIsAddProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: ProductItem) => {
    setEditingProduct(prod);
    setProductFormName(prod.name);
    setProductFormCategory(prod.category);
    setProductFormPrice(prod.price.toString());
    setProductFormStock(prod.stock.toString());
    setProductFormDesc(prod.description);
    setIsAddProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productFormName.trim()) return;

    const priceNum = parseFloat(productFormPrice) || 49;
    const stockNum = parseInt(productFormStock, 10) || 100;

    if (editingProduct) {
      const updated = products.map(p => p.id === editingProduct.id ? {
        ...p,
        name: productFormName,
        category: productFormCategory,
        price: priceNum,
        stock: stockNum,
        description: productFormDesc
      } : p);
      onUpdateProducts(updated);
      addAuditLog('Updated Digital Asset', `Modified asset "${productFormName}" ($${priceNum})`, 'product');
      showToast(`Product "${productFormName}" updated.`);
    } else {
      const newProd: ProductItem = {
        id: `prod-${Date.now()}`,
        name: productFormName,
        slug: productFormName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        price: priceNum,
        originalPrice: priceNum * 1.3,
        rating: 5.0,
        reviewsCount: 1,
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=80',
        category: productFormCategory,
        badge: 'New Release',
        stock: stockNum,
        description: productFormDesc || 'Professional digital engineering kit from THE IT CAFE.'
      };
      onUpdateProducts([newProd, ...products]);
      addAuditLog('Created Digital Asset', `Published product "${productFormName}" to digital shop`, 'product');
      showToast(`Product "${productFormName}" added to digital store.`);
    }

    setIsAddProductModalOpen(false);
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (window.confirm(`Delete product "${name}"?`)) {
      const updated = products.filter(p => p.id !== id);
      onUpdateProducts(updated);
      addAuditLog('Deleted Product', `Deleted asset "${name}"`, 'product');
      showToast(`Deleted product "${name}".`);
    }
  };

  // Quick adjust stock
  const handleQuickAdjustStock = (id: string, delta: number) => {
    const updated = products.map(p => {
      if (p.id === id) {
        const next = Math.max(0, p.stock + delta);
        return { ...p, stock: next };
      }
      return p;
    });
    onUpdateProducts(updated);
    showToast('Stock level adjusted.');
  };

  // ==========================================
  // HANDLERS: BLOGS & SEO ARTICLE CRUD
  // ==========================================
  const handleSaveArticleWithSeo = (article: BlogPostItem) => {
    const isEdit = blogs.some(b => b.id === article.id);
    if (isEdit) {
      const updated = blogs.map(b => b.id === article.id ? article : b);
      onUpdateBlogs(updated);
      addAuditLog('Updated Article & SEO', `Saved article "${article.title}" (SEO Score: ${article.seo?.seoScore || 85}/100)`, 'service');
      showToast(`Updated "${article.title}" (SEO Score: ${article.seo?.seoScore || 85}/100).`);
    } else {
      onUpdateBlogs([article, ...blogs]);
      addAuditLog('Published Article & SEO', `Published "${article.title}" with focus keyword "${article.seo?.focusKeyword || 'Tech'}"`, 'service');
      showToast(`Published article with SEO Score: ${article.seo?.seoScore || 85}/100.`);
    }

    setIsAddBlogModalOpen(false);
    setEditingBlog(null);
  };

  const handleDeleteBlog = (id: string, title: string) => {
    if (window.confirm(`Delete article "${title}"?`)) {
      const updated = blogs.filter(b => b.id !== id);
      onUpdateBlogs(updated);
      addAuditLog('Deleted Article', `Removed blog "${title}"`, 'service');
      showToast('Article deleted.');
    }
  };

  // ==========================================
  // HANDLERS: LEADS & CRM
  // ==========================================
  const handleUpdateLeadStatus = (id: string, status: 'New' | 'In Progress' | 'Completed') => {
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    onUpdateLeads(updated);
    addAuditLog('Lead Status Changed', `Inquiry ${id} set to ${status}`, 'lead');
    showToast(`Lead status updated to ${status}.`);
  };

  const handleDeleteLead = (id: string) => {
    if (window.confirm('Delete this inquiry record?')) {
      const updated = leads.filter(l => l.id !== id);
      onUpdateLeads(updated);
      addAuditLog('Deleted Lead', `Removed lead record ${id}`, 'lead');
      showToast('Lead record removed.');
      if (selectedLeadModal?.id === id) setSelectedLeadModal(null);
    }
  };

  const handleCreateManualLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualLeadName.trim() || !manualLeadEmail.trim()) return;

    const newLead: LeadInquiry = {
      id: `LEAD-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: manualLeadName,
      email: manualLeadEmail,
      phone: manualLeadPhone || '+91 7978-636-835',
      service: manualLeadService,
      message: manualLeadMessage || 'Manual client intake logged from phone consultation.',
      date: 'Just Now',
      status: 'New',
      budget: manualLeadBudget,
      source: 'Manual Call In'
    };

    onUpdateLeads([newLead, ...leads]);
    addAuditLog('Manual Lead Intake', `Added client lead "${manualLeadName}"`, 'lead');
    showToast(`Lead for "${manualLeadName}" added to CRM.`);
    setIsManualLeadModalOpen(false);
    setManualLeadName('');
    setManualLeadEmail('');
    setManualLeadPhone('');
    setManualLeadMessage('');
  };

  // Real CSV Exporter for Leads
  const handleExportLeadsCsv = () => {
    const headers = ['ID', 'Client Name', 'Email', 'Phone', 'Service', 'Budget', 'Status', 'Date', 'Source'];
    const rows = leads.map(l => [
      l.id,
      `"${l.clientName.replace(/"/g, '""')}"`,
      l.email,
      l.phone,
      `"${l.service.replace(/"/g, '""')}"`,
      `"${l.budget}"`,
      l.status,
      `"${l.date}"`,
      l.source
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `THE_IT_CAFE_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leads CSV successfully generated and downloaded.');
  };

  // Real CSV Exporter for Orders
  const handleExportOrdersCsv = () => {
    const headers = ['Order ID', 'Customer Name', 'Email', 'Items', 'Total Amount', 'Payment Method', 'Status', 'Date'];
    const rows = orders.map(o => [
      o.id,
      `"${o.customerName.replace(/"/g, '""')}"`,
      o.customerEmail,
      `"${o.items.replace(/"/g, '""')}"`,
      `"${o.totalAmount}"`,
      `"${o.paymentMethod}"`,
      o.status,
      `"${o.date}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `THE_IT_CAFE_Orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Orders financial CSV downloaded.');
  };

  // ==========================================
  // HANDLERS: SETTINGS
  // ==========================================
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: AgencySettings = {
      brandName: settingsBrand,
      tagline: settingsTagline,
      email: settingsEmail,
      phone: settingsPhone,
      address: settingsAddress,
      defaultCurrency: settingsCurrency,
      maintenanceMode: settingsMaintenance,
      gstNumber: settingsGst
    };
    onUpdateSettings(updated);
    addAuditLog('Agency Settings Updated', 'Corporate profile, address, and currency synchronized', 'settings');
    showToast('Agency Settings & Infrastructure synchronized successfully!');
  };

  // Reset demo data
  const handleResetFactoryDefaults = () => {
    if (window.confirm('Reset all CMS lists, settings, and logs to initial factory defaults? This clears custom local storage.')) {
      localStorage.removeItem('theitcafe_services');
      localStorage.removeItem('theitcafe_products');
      localStorage.removeItem('theitcafe_blogs');
      localStorage.removeItem('theitcafe_leads');
      localStorage.removeItem('theitcafe_orders');
      localStorage.removeItem('theitcafe_settings');
      localStorage.removeItem('theitcafe_audit_logs');
      window.location.reload();
    }
  };

  // Filtered lists
  const filteredServices = useMemo(() => {
    return services.filter(s => {
      const matchText = s.title.toLowerCase().includes(serviceSearch.toLowerCase()) ||
                        s.shortDesc.toLowerCase().includes(serviceSearch.toLowerCase());
      const matchCat = serviceCategory === 'All' || s.category.toLowerCase() === serviceCategory.toLowerCase();
      return matchText && matchCat;
    });
  }, [services, serviceSearch, serviceCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
    );
  }, [products, productSearch]);

  const filteredLeads = useMemo(() => {
    return leads.filter(l => {
      const matchText = l.clientName.toLowerCase().includes(leadSearch.toLowerCase()) ||
                        l.email.toLowerCase().includes(leadSearch.toLowerCase()) ||
                        l.service.toLowerCase().includes(leadSearch.toLowerCase());
      const matchStatus = leadStatusFilter === 'All' || l.status === leadStatusFilter;
      return matchText && matchStatus;
    });
  }, [leads, leadSearch, leadStatusFilter]);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchText = o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
                        o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
                        o.customerEmail.toLowerCase().includes(orderSearch.toLowerCase());
      const matchStatus = orderStatusFilter === 'All' || o.status === orderStatusFilter;
      return matchText && matchStatus;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  // Sidebar Menu Groups
  const menuGroups = [
    {
      group: 'DASHBOARD',
      items: [
        { id: 'overview', label: 'Overview & Analytics', icon: LayoutDashboard }
      ]
    },
    {
      group: 'CONTENT & CMS',
      items: [
        { id: 'services', label: 'Services CMS', icon: Layers, badge: services.length },
        { id: 'products', label: 'Digital Store Assets', icon: ShoppingBag, badge: products.length },
        { id: 'blogs', label: 'Articles & Insights', icon: FileText, badge: blogs.length }
      ]
    },
    {
      group: 'CRM & CLIENT INBOX',
      items: [
        {
          id: 'leads',
          label: 'Leads & Inquiries',
          icon: Mail,
          badge: leads.filter(l => l.status === 'New').length > 0 ? `${leads.filter(l => l.status === 'New').length} New` : leads.length,
          highlight: leads.some(l => l.status === 'New')
        },
        { id: 'orders', label: 'Client Orders & Billing', icon: Receipt, badge: orders.length }
      ]
    },
    {
      group: 'SYSTEM & LOGS',
      items: [
        { id: 'logs', label: 'System Audit Logs', icon: Activity, badge: auditLogs.length },
        { id: 'settings', label: 'Agency Brand & Settings', icon: Settings }
      ]
    }
  ];

  // Global search items
  const globalSearchResults = useMemo(() => {
    if (!globalSearch.trim()) return null;
    const q = globalSearch.toLowerCase();
    const svcs = services.filter(s => s.title.toLowerCase().includes(q)).map(s => ({ type: 'Service', title: s.title, tab: 'services' as AdminTab }));
    const prods = products.filter(p => p.name.toLowerCase().includes(q)).map(p => ({ type: 'Product', title: p.name, tab: 'products' as AdminTab }));
    const lds = leads.filter(l => l.clientName.toLowerCase().includes(q) || l.service.toLowerCase().includes(q)).map(l => ({ type: 'Lead', title: `${l.clientName} (${l.service})`, tab: 'leads' as AdminTab }));
    return [...svcs, ...prods, ...lds].slice(0, 6);
  }, [globalSearch, services, products, leads]);

  return (
    <div id="super-admin-root" className="min-h-screen flex bg-[#F8FAFC] text-gray-900 font-inter antialiased selection:bg-[#794AFF] selection:text-white">
      
      {/* Toast Notification Pill */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-semibold animate-in fade-in slide-in-from-bottom-5 duration-200 border border-gray-800">
          <CheckCircle2 className="w-4 h-4 text-[#00DF8E] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* ========================================================
          LEFT MENU CONTROL PANEL (SUPER ADMIN SIDEBAR)
      ======================================================== */}
      <aside
        id="admin-left-menu-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-40 bg-white border-r border-gray-200/80 flex flex-col justify-between transition-all duration-300 shadow-sm ${
          isSidebarCollapsed ? 'w-20' : 'w-72'
        } ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Banner */}
        <div>
          <div className="h-18 px-5 flex items-center justify-between border-b border-gray-150">
            <div
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 cursor-pointer group"
              title="Return to Public Website"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#794AFF] to-sky-500 flex items-center justify-center text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>

              {!isSidebarCollapsed && (
                <div className="overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-sm tracking-tight text-[#101828]">{settings.brandName}</span>
                  </div>
                  <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#794AFF] flex items-center gap-1">
                    <span>SUPER ADMIN CMS</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00DF8E] animate-pulse" />
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden lg:flex p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isSidebarCollapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-5 overflow-y-auto max-h-[calc(100vh-230px)]">
            {menuGroups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1.5">
                {!isSidebarCollapsed && (
                  <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-gray-400 select-none">
                    {group.group}
                  </div>
                )}

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`admin-menu-${item.id}`}
                        onClick={() => {
                          setActiveTab(item.id as AdminTab);
                          setIsMobileSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#794AFF] text-white shadow-md shadow-purple-500/20'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }`}
                        title={item.label}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                          {!isSidebarCollapsed && <span>{item.label}</span>}
                        </div>

                        {!isSidebarCollapsed && item.badge !== undefined && (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : item.highlight
                              ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 animate-pulse'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Profile & Public Site Switch */}
        <div className="p-4 border-t border-gray-150 bg-gray-50/50 space-y-3">
          
          <button
            onClick={() => onNavigate('home')}
            className="w-full py-2 px-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center justify-center gap-2 shadow-2xs hover:border-[#794AFF] hover:text-[#794AFF] transition-all cursor-pointer"
            title="Open Frontend Public Site"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {!isSidebarCollapsed && <span>View Public Website</span>}
          </button>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="relative shrink-0">
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt="Admin Avatar"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-100"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#00DF8E] border-2 border-white" />
              </div>

              {!isSidebarCollapsed && (
                <div className="overflow-hidden text-left">
                  <div className="text-xs font-bold text-gray-900 truncate">{user?.name || 'Admin Manager'}</div>
                  <div className="text-[10px] text-gray-400 truncate">{user?.email || 'admin@theitcafe.in'}</div>
                </div>
              )}
            </div>

            <button
              onClick={onLogout}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </aside>

      {/* ========================================================
          MAIN WORKSPACE & TOP CONTROL BAR
      ======================================================== */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
        isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'
      }`}>
        
        {/* Top Header */}
        <header className="h-18 bg-white border-b border-gray-200/80 sticky top-0 z-30 px-4 sm:px-8 flex items-center justify-between shadow-2xs">
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 lg:hidden focus:outline-none cursor-pointer"
              aria-label="Open Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                <span className="hover:text-gray-600 cursor-pointer" onClick={() => setActiveTab('overview')}>Super Admin CMS</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-[#794AFF] font-bold capitalize">{activeTab}</span>
              </div>
              <h1 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight capitalize">
                {activeTab === 'overview' && 'Executive Operations Dashboard'}
                {activeTab === 'services' && 'Agency Services CMS'}
                {activeTab === 'products' && 'Digital Store & Downloadable Assets'}
                {activeTab === 'blogs' && 'Insights & Engineering Articles'}
                {activeTab === 'leads' && 'Inbound Leads & SEO Inquiries (CRM)'}
                {activeTab === 'orders' && 'Customer Orders & Invoices'}
                {activeTab === 'logs' && 'Real-Time System Audit Logs'}
                {activeTab === 'settings' && 'Agency Brand & Infrastructure Settings'}
              </h1>
            </div>
          </div>

          {/* Right Header Toolbar */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Global Search with Live Dropdown */}
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Quick search CMS..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="pl-9 pr-4 py-2 w-48 lg:w-64 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF] bg-gray-50/70"
              />
              {globalSearchResults && globalSearchResults.length > 0 && (
                <div className="absolute top-[calc(100%+6px)] left-0 right-0 bg-white rounded-2xl shadow-xl border border-gray-150 p-2 z-50 animate-in fade-in duration-150">
                  <div className="text-[10px] font-bold uppercase text-gray-400 px-2 py-1">Quick Jump:</div>
                  {globalSearchResults.map((res, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setActiveTab(res.tab);
                        setGlobalSearch('');
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs rounded-lg hover:bg-purple-50 flex items-center justify-between text-gray-800 hover:text-[#794AFF]"
                    >
                      <span className="truncate">{res.title}</span>
                      <span className="text-[10px] font-bold text-gray-400 ml-2">{res.type}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Maintenance Mode Alert Pill */}
            {settings.maintenanceMode && (
              <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold animate-pulse">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Maintenance ON</span>
              </div>
            )}

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 relative cursor-pointer"
                title="System Notifications"
              >
                <Bell className="w-4 h-4" />
                {leads.some(l => l.status === 'New') && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#00DF8E]" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-gray-150 p-4 z-50 animate-in fade-in duration-150 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <span className="text-xs font-bold text-gray-900">Notifications</span>
                    <span className="text-[10px] text-gray-400 font-semibold">{leads.filter(l => l.status === 'New').length} pending</span>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto divide-y divide-gray-50">
                    {leads.slice(0, 4).map(l => (
                      <div key={l.id} className="pt-2 text-xs space-y-0.5">
                        <div className="font-bold text-gray-800">{l.clientName}</div>
                        <div className="text-gray-500 text-[11px] line-clamp-1">{l.service} • {l.budget}</div>
                        <div className="text-[10px] text-gray-400">{l.date}</div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('leads');
                      setIsNotificationsOpen(false);
                    }}
                    className="w-full py-1.5 rounded-xl bg-purple-50 text-[#794AFF] text-xs font-bold hover:bg-purple-100"
                  >
                    View All Leads in CRM
                  </button>
                </div>
              )}
            </div>

            {/* Quick Public Site Button */}
            <button
              onClick={() => onNavigate('home')}
              className="px-3.5 py-2 rounded-xl border border-gray-200 hover:border-[#794AFF] hover:text-[#794AFF] bg-white text-gray-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Website</span>
            </button>

            {/* External User CMS / Client Area Shortcut */}
            <a
              href="https://theitcafe.in/clientarea/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Open External Client Area / User CMS"
            >
              <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
              <span className="hidden sm:inline">Client Area Portal</span>
            </a>

          </div>

        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1600px] w-full mx-auto space-y-8">
          
          {/* =====================================================
              TAB 1: EXECUTIVE OPERATIONS & ANALYTICS
          ===================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              
              {/* High-Velocity Agency Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#794AFF] via-[#6533ea] to-[#4F20C5] text-white shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-2 relative z-10 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                    <Sparkles className="w-3 h-3" />
                    <span>Real-Time High-Velocity Agency Infrastructure</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                    {settings.brandName} Operations Command
                  </h2>
                  <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
                    Live synchronization active across {services.length} services, {products.length} digital store assets, and {leads.length} customer inquiries with local storage persistence.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 self-stretch sm:self-auto relative z-10">
                  <button
                    onClick={() => setTimePeriod('30days')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      timePeriod === '30days' ? 'bg-white text-[#794AFF] shadow-xs' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    30 Days
                  </button>
                  <button
                    onClick={() => setTimePeriod('quarter')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      timePeriod === 'quarter' ? 'bg-white text-[#794AFF] shadow-xs' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Quarter
                  </button>
                  <button
                    onClick={() => setTimePeriod('year')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      timePeriod === 'year' ? 'bg-white text-[#794AFF] shadow-xs' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Year
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                <div className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-2xs space-y-3 hover:border-purple-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Gross Agency Revenue</span>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                      {settings.defaultCurrency === 'INR' ? '₹18,45,200' : '$24,850.00'}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>+31.2% pipeline conversion</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-2xs space-y-3 hover:border-purple-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Services Active</span>
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#794AFF] flex items-center justify-center">
                      <Layers className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{services.length} Published</div>
                    <div className="text-xs text-gray-400 font-medium mt-1">Live in homepage & services grid</div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-2xs space-y-3 hover:border-purple-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Inbound Client Leads</span>
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{leads.length} Inquiries</div>
                    <div className="flex items-center gap-1 text-xs text-[#794AFF] font-bold mt-1">
                      <span>{leads.filter(l => l.status === 'New').length} awaiting contact response</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-2xs space-y-3 hover:border-purple-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Customer Orders</span>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{orders.length} Invoices</div>
                    <div className="text-xs text-gray-400 font-medium mt-1">Digital Store & Boilerplates</div>
                  </div>
                </div>

              </div>

              {/* Interactive Visual SVG Chart Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Visual Analytics Chart (8 Cols) */}
                <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-gray-900">Performance & Velocity Metrics</h3>
                      <p className="text-xs text-gray-400">Monthly breakdown of agency billings vs lead acquisition.</p>
                    </div>

                    <div className="flex items-center gap-1.5 p-1 rounded-xl bg-gray-100 text-xs font-bold text-gray-600">
                      <button
                        onClick={() => setChartMetric('revenue')}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          chartMetric === 'revenue' ? 'bg-[#794AFF] text-white shadow-xs' : 'hover:text-gray-900'
                        }`}
                      >
                        Monthly Revenue
                      </button>
                      <button
                        onClick={() => setChartMetric('leads')}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          chartMetric === 'leads' ? 'bg-[#794AFF] text-white shadow-xs' : 'hover:text-gray-900'
                        }`}
                      >
                        Lead Volume
                      </button>
                    </div>
                  </div>

                  {/* Clean SVG Bar / Area Chart */}
                  <div className="h-64 w-full flex items-end justify-between gap-3 pt-8 px-2 border-b border-gray-150">
                    {[
                      { month: 'Jan', val: 42, rev: '₹4.2L' },
                      { month: 'Feb', val: 56, rev: '₹5.6L' },
                      { month: 'Mar', val: 48, rev: '₹4.8L' },
                      { month: 'Apr', val: 72, rev: '₹7.2L' },
                      { month: 'May', val: 65, rev: '₹6.5L' },
                      { month: 'Jun', val: 84, rev: '₹8.4L' },
                      { month: 'Jul', val: 91, rev: '₹9.1L' },
                      { month: 'Aug', val: 78, rev: '₹7.8L' },
                      { month: 'Sep', val: 100, rev: '₹10.5L' }
                    ].map((item, idx) => {
                      const heightPercent = chartMetric === 'revenue' ? item.val : Math.round(item.val * 0.85);
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                          {/* Tooltip */}
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-gray-900 text-white text-[10px] font-bold py-1 px-2 rounded shadow-md whitespace-nowrap pointer-events-none z-20">
                            {chartMetric === 'revenue' ? item.rev : `${Math.round(item.val / 5)} Leads`}
                          </div>

                          {/* Bar */}
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className="w-full max-w-[38px] rounded-t-xl bg-gradient-to-t from-[#794AFF] to-purple-400 group-hover:from-purple-600 group-hover:to-sky-400 transition-all duration-300 shadow-xs"
                          />
                          <span className="text-[11px] font-semibold text-gray-500">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#794AFF]" />
                      <span>{chartMetric === 'revenue' ? 'Gross Billed Revenue' : 'Audits & Form Inquiries'}</span>
                    </div>
                    <span className="text-emerald-600 font-bold">Target Pace: 124% of Q3 Objective</span>
                  </div>
                </div>

                {/* Cloud & Live System Health (4 Cols) */}
                <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Live System Architecture</h3>
                    <p className="text-xs text-gray-400">Continuous health check of Cloud Run instances.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-150 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 font-bold flex items-center gap-1.5">
                          <Server className="w-3.5 h-3.5 text-[#794AFF]" /> Container Ingress
                        </span>
                        <span className="text-emerald-600 font-bold">Port 3000 Healthy</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#00DF8E] h-full w-[99%]" />
                      </div>
                      <div className="text-[10px] text-gray-400 flex justify-between">
                        <span>Latency: 32ms</span>
                        <span>Uptime: 99.98%</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-150 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 font-bold flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-sky-500" /> CDN & Edge Cache
                        </span>
                        <span className="text-sky-600 font-bold">Hit Rate 98.6%</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-sky-500 h-full w-[98%]" />
                      </div>
                      <div className="text-[10px] text-gray-400 flex justify-between">
                        <span>Global Edge PoPs: 14</span>
                        <span>Cache: Warm</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-[#794AFF]">Local CMS Persistence</div>
                        <div className="text-[11px] text-gray-600">Active synced across all views</div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Quick Tables: Latest Leads & Recent Orders */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-gray-900">Recent Customer Inquiries</h3>
                      <p className="text-xs text-gray-400">Incoming inquiries from website contact and audit forms.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('leads')}
                      className="text-xs font-bold text-[#794AFF] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Manage All Leads</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {leads.slice(0, 4).map((lead) => (
                      <div key={lead.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-gray-900">{lead.clientName}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              lead.status === 'New'
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                : lead.status === 'In Progress'
                                ? 'bg-amber-50 text-amber-600 border border-amber-200'
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {lead.status}
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-500 line-clamp-1">{lead.service}</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedLeadModal(lead)}
                            className="px-3 py-1 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#794AFF] text-xs font-bold transition-colors cursor-pointer"
                          >
                            Details
                          </button>
                          <a
                            href={`mailto:${lead.email}?subject=Response from THE IT CAFE`}
                            className="px-3 py-1 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold transition-colors"
                          >
                            Reply
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-gray-900">Recent Invoices</h3>
                      <p className="text-xs text-gray-400">Digital shop transactions.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[#794AFF] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>All Orders</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {orders.slice(0, 3).map((ord) => (
                      <div key={ord.id} className="py-3 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-xs text-gray-900">{ord.customerName}</div>
                          <div className="text-[10px] text-gray-400">{ord.id} • {ord.paymentMethod}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-black text-gray-900">{ord.totalAmount}</div>
                          <button
                            onClick={() => setSelectedInvoiceOrder(ord)}
                            className="text-[10px] font-bold text-[#794AFF] hover:underline"
                          >
                            View Invoice
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* =====================================================
              TAB 2: SERVICES CMS
          ===================================================== */}
          {activeTab === 'services' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200/80 shadow-2xs">
                
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Search services..."
                      value={serviceSearch}
                      onChange={(e) => setServiceSearch(e.target.value)}
                      className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF] w-64 bg-gray-50/50"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-gray-100 text-xs font-bold text-gray-600">
                    {['All', 'Development', 'Design', 'Marketing', 'Cloud'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setServiceCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          serviceCategory === cat ? 'bg-[#794AFF] text-white shadow-xs' : 'hover:text-gray-900'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleOpenAddService}
                  className="px-4 py-2.5 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish New Service</span>
                </button>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((svc) => (
                  <div
                    key={svc.id}
                    className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs hover:shadow-md hover:border-purple-200 transition-all flex flex-col justify-between space-y-5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-[#794AFF] border border-purple-100">
                          {svc.category}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditService(svc)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-[#794AFF] hover:bg-purple-50 transition-colors cursor-pointer"
                            title="Edit Service"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteService(svc.id, svc.title)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete Service"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <h4 className="text-base font-bold text-gray-900">{svc.title}</h4>
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed line-clamp-3">
                        {svc.shortDesc}
                      </p>

                      {svc.features && svc.features.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {svc.features.slice(0, 3).map((f, i) => (
                            <span key={i} className="text-[10px] font-semibold text-gray-600 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-150">
                              ✓ {f}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-gray-400 text-[11px]">/{svc.slug}</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Live on Website
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =====================================================
              TAB 3: DIGITAL STORE ASSETS (PRODUCTS CMS)
          ===================================================== */}
          {activeTab === 'products' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200/80 shadow-2xs">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search digital assets and templates..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF] bg-gray-50/50"
                  />
                </div>

                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2.5 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload Digital Product</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-700">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider border-b border-gray-200 font-extrabold">
                      <tr>
                        <th className="p-4 sm:p-5">Asset Details</th>
                        <th className="p-4 sm:p-5">Category</th>
                        <th className="p-4 sm:p-5">Pricing (USD / INR)</th>
                        <th className="p-4 sm:p-5">Stock Adjustment</th>
                        <th className="p-4 sm:p-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredProducts.map((prod) => (
                        <tr key={prod.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="p-4 sm:p-5">
                            <div className="flex items-center gap-3.5">
                              <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover border border-gray-150 shadow-2xs" />
                              <div>
                                <div className="font-bold text-gray-900 text-xs sm:text-sm">{prod.name}</div>
                                <div className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">{prod.description}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 sm:p-5">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-700">
                              {prod.category}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5 font-black text-gray-900">
                            ${prod.price.toFixed(2)} <span className="text-gray-400 font-normal">/</span> ₹{(prod.price * 83).toFixed(0)}
                          </td>
                          <td className="p-4 sm:p-5">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleQuickAdjustStock(prod.id, -1)}
                                className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 font-bold flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span className="font-bold text-xs px-2">{prod.stock}</span>
                              <button
                                onClick={() => handleQuickAdjustStock(prod.id, 1)}
                                className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 font-bold flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="p-4 sm:p-5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenEditProduct(prod)}
                                className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-[#794AFF] hover:text-white text-gray-700 text-xs font-bold transition-colors cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(prod.id, prod.name)}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* =====================================================
              TAB 4: ARTICLES & BACKEND SEO WRITING SYSTEM
          ===================================================== */}
          {activeTab === 'blogs' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Header & KPI Summary */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/80 shadow-2xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-50 text-[#794AFF] border border-purple-200">
                        Content Marketing & SEO
                      </span>
                      <span className="text-xs text-gray-400">On-Page Keyword Analyzer</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Articles, Thought Leadership & SEO Studio</h3>
                    <p className="text-xs text-gray-500 mt-1 max-w-2xl">
                      Author high-ranking engineering insights, track primary keyword density, simulate live Google desktop/mobile SERPs, and inspect schema structured data.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setEditingBlog(null);
                      setIsAddBlogModalOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#794AFF] to-[#5b2ce0] hover:from-[#6c3bed] hover:to-[#4e1fd5] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer flex-shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Write Article & Launch SEO Studio</span>
                  </button>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-150">
                  <div className="bg-gray-50/70 p-4 rounded-2xl border border-gray-150">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Total Articles</span>
                    <div className="text-xl font-black text-gray-900 mt-1 flex items-baseline gap-1.5">
                      {blogs.length}
                      <span className="text-xs text-gray-400 font-normal">published</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/70 p-4 rounded-2xl border border-gray-150">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Average SEO Health</span>
                    <div className="text-xl font-black text-emerald-600 mt-1 flex items-baseline gap-1.5">
                      {blogSeoMetrics.avgScore}/100
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                        Strong
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-50/70 p-4 rounded-2xl border border-gray-150">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">High-Ranking Pillars (85+)</span>
                    <div className="text-xl font-black text-[#794AFF] mt-1 flex items-baseline gap-1.5">
                      {blogSeoMetrics.excellentCount}
                      <span className="text-xs text-gray-400 font-normal">of {blogs.length}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/70 p-4 rounded-2xl border border-gray-150">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Words Indexed</span>
                    <div className="text-xl font-black text-gray-900 mt-1 flex items-baseline gap-1.5">
                      {blogSeoMetrics.totalWords.toLocaleString()}
                      <span className="text-xs text-gray-400 font-normal">words</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters & View Switcher Bar */}
              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                <div className="flex flex-1 items-center gap-3">
                  <div className="relative flex-1 sm:max-w-xs">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Search title, target keyword..."
                      value={blogSearch}
                      onChange={(e) => setBlogSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF] bg-gray-50/50"
                    />
                  </div>

                  <select
                    value={blogCategoryFilter}
                    onChange={(e) => setBlogCategoryFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-700 bg-gray-50/50 focus:outline-none focus:border-[#794AFF]"
                  >
                    <option value="all">All Categories</option>
                    <option value="Engineering">Engineering</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="SEO & Growth">SEO & Growth</option>
                    <option value="Cloud Architecture">Cloud Architecture</option>
                    <option value="IT Design Solutions">IT Design Solutions</option>
                    <option value="Business & Strategy">Business & Strategy</option>
                    <option value="Web Design & Development">Web Design & Development</option>
                  </select>

                  <select
                    value={blogSeoFilter}
                    onChange={(e) => setBlogSeoFilter(e.target.value as any)}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-700 bg-gray-50/50 focus:outline-none focus:border-[#794AFF]"
                  >
                    <option value="all">All SEO Scores</option>
                    <option value="excellent">🟢 Excellent (85-100)</option>
                    <option value="good">🔵 Good (70-84)</option>
                    <option value="needs-work">🟡 Needs Optimization (&lt;70)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <div className="flex items-center bg-gray-100 p-0.5 rounded-xl text-xs">
                    <button
                      type="button"
                      onClick={() => setBlogViewMode('grid')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        blogViewMode === 'grid' ? 'bg-white text-[#794AFF] shadow-2xs' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Cards Grid
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlogViewMode('table')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        blogViewMode === 'table' ? 'bg-white text-[#794AFF] shadow-2xs' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      SEO Audit Table
                    </button>
                  </div>
                </div>
              </div>

              {/* LISTING: VIEW 1 - CARDS GRID */}
              {blogViewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBlogs.map((blog) => {
                    const seo = blog.seo;
                    const score = seo?.seoScore || 75;
                    const kw = seo?.focusKeyword || blog.tags?.[0] || 'Technical';
                    
                    return (
                      <div key={blog.id} className="bg-white rounded-3xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between space-y-4 hover:border-purple-200 transition-all">
                        <div>
                          <div className="relative mb-3">
                            <img src={blog.image} alt={blog.title} className="w-full h-44 rounded-2xl object-cover" />
                            
                            {/* SEO Score Floating Pill */}
                            <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-xl text-[11px] font-black backdrop-blur-md shadow-sm flex items-center gap-1.5 ${
                              score >= 85 ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40' :
                              score >= 70 ? 'bg-blue-950/80 text-blue-300 border border-blue-500/40' :
                              'bg-amber-950/80 text-amber-300 border border-amber-500/40'
                            }`}>
                              <span className={`w-2 h-2 rounded-full ${
                                score >= 85 ? 'bg-emerald-400' :
                                score >= 70 ? 'bg-blue-400' : 'bg-amber-400'
                              }`} />
                              <span>SEO {score}/100</span>
                            </div>

                            {/* Category Badge */}
                            <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                              {blog.category}
                            </div>
                          </div>

                          {/* Focus Keyword Pill */}
                          <div className="flex items-center justify-between text-[11px] text-gray-500 mb-2">
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#794AFF] bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                              <Target className="w-3 h-3" />
                              <span className="line-clamp-1">Kw: {kw}</span>
                            </span>
                            <span>{blog.readTime}</span>
                          </div>

                          <h4 className="text-sm font-bold text-gray-900 line-clamp-2">{blog.title}</h4>
                          <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">{blog.excerpt}</p>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                          <span className="text-[11px] text-gray-400">By {blog.author}</span>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setEditingBlog(blog);
                                setIsAddBlogModalOpen(true);
                              }}
                              className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-[#794AFF] hover:text-white text-gray-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>SEO & Edit</span>
                            </button>

                            <button
                              onClick={() => handleDeleteBlog(blog.id, blog.title)}
                              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                              title="Delete Article"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* LISTING: VIEW 2 - SEO AUDIT TABLE */}
              {blogViewMode === 'table' && (
                <div className="bg-white rounded-3xl border border-gray-200/80 shadow-2xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-gray-700">
                      <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider border-b border-gray-200 font-extrabold">
                        <tr>
                          <th className="p-4 sm:p-5">Article & Permaslug</th>
                          <th className="p-4 sm:p-5">Focus Keyword & Density</th>
                          <th className="p-4 sm:p-5">SEO Health Score</th>
                          <th className="p-4 sm:p-5">Content Depth</th>
                          <th className="p-4 sm:p-5">Google SERP Snippet Title</th>
                          <th className="p-4 sm:p-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredBlogs.map((blog) => {
                          const seo = blog.seo;
                          const score = seo?.seoScore || 75;
                          const kw = seo?.focusKeyword || blog.tags?.[0] || 'Technical';
                          const density = seo?.keywordDensity || 1.2;
                          const wordCount = seo?.wordCount || 450;

                          return (
                            <tr key={blog.id} className="hover:bg-gray-50/70 transition-colors">
                              <td className="p-4 sm:p-5 max-w-xs">
                                <div className="font-bold text-gray-900 text-xs sm:text-sm line-clamp-1">{blog.title}</div>
                                <div className="text-[11px] text-gray-400 font-mono mt-0.5">/insights/{blog.slug}</div>
                              </td>

                              <td className="p-4 sm:p-5">
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-[#794AFF] font-bold border border-purple-200 text-xs">
                                  <Target className="w-3.5 h-3.5" />
                                  <span>{kw}</span>
                                </div>
                                <div className="text-[10px] text-gray-400 mt-1">
                                  Density: <strong className="text-gray-700">{density}%</strong>
                                </div>
                              </td>

                              <td className="p-4 sm:p-5">
                                <div className="flex items-center gap-2">
                                  <span className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                                    score >= 85 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                    score >= 70 ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                    'bg-amber-50 text-amber-700 border border-amber-200'
                                  }`}>
                                    {score}/100
                                  </span>
                                  <span className="text-[11px] text-gray-500 font-semibold">
                                    {score >= 85 ? 'Excellent' : score >= 70 ? 'Good' : 'Needs Work'}
                                  </span>
                                </div>
                              </td>

                              <td className="p-4 sm:p-5">
                                <div className="font-bold text-gray-900">{wordCount} words</div>
                                <div className="text-[10px] text-gray-400">{blog.readTime}</div>
                              </td>

                              <td className="p-4 sm:p-5 max-w-xs">
                                <div className="text-xs text-[#1a0dab] line-clamp-1 font-medium hover:underline cursor-pointer">
                                  {seo?.metaTitle || blog.title}
                                </div>
                                <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1.5">
                                  <span>{(seo?.metaTitle || blog.title).length}/60 chars</span>
                                  <span>•</span>
                                  <span className="text-emerald-600 font-bold">✓ Indexable</span>
                                </div>
                              </td>

                              <td className="p-4 sm:p-5 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => {
                                      setEditingBlog(blog);
                                      setIsAddBlogModalOpen(true);
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-[#794AFF] hover:text-white text-gray-700 text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    SEO & Edit
                                  </button>
                                  <button
                                    onClick={() => handleDeleteBlog(blog.id, blog.title)}
                                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                                    title="Delete Article"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {filteredBlogs.length === 0 && (
                <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-3">
                  <BookOpen className="w-10 h-10 text-gray-300 mx-auto" />
                  <h4 className="text-base font-bold text-gray-900">No Articles Match Your Search</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto">
                    Adjust your keyword filter or author a new piece with our integrated SEO Studio.
                  </p>
                  <button
                    onClick={() => {
                      setBlogSearch('');
                      setBlogCategoryFilter('all');
                      setBlogSeoFilter('all');
                    }}
                    className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              )}

            </div>
          )}

          {/* =====================================================
              TAB 5: LEADS & INBOUND CRM (WORKING INBOX)
          ===================================================== */}
          {activeTab === 'leads' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200/80 shadow-2xs">
                
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Search inquiries by client, email, service..."
                      value={leadSearch}
                      onChange={(e) => setLeadSearch(e.target.value)}
                      className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF] w-64 bg-gray-50/50"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-gray-100 text-xs font-bold text-gray-600">
                    {(['All', 'New', 'In Progress', 'Completed'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setLeadStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          leadStatusFilter === st ? 'bg-[#794AFF] text-white shadow-xs' : 'hover:text-gray-900'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleExportLeadsCsv}
                    className="px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Export to CSV"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    <span>Export CSV</span>
                  </button>

                  <button
                    onClick={() => setIsManualLeadModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Log Client Inquiry</span>
                  </button>
                </div>
              </div>

              {/* Leads List */}
              <div className="space-y-4">
                {filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs hover:border-purple-200 transition-colors space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-base text-gray-900">{lead.clientName}</span>
                          <span className="text-xs text-gray-400 font-mono">({lead.id})</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-[#794AFF] border border-purple-100">
                            {lead.source}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mt-1">
                          <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-gray-400" /> {lead.email}</span>
                          <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-gray-400" /> {lead.phone}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gray-400" /> {lead.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-500">Status:</span>
                        <select
                          value={lead.status}
                          onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value as any)}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-bold focus:outline-none cursor-pointer ${
                            lead.status === 'New'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : lead.status === 'In Progress'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-gray-100 text-gray-700 border-gray-200'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-150 text-xs text-gray-700 leading-relaxed">
                      <div className="font-bold text-[#794AFF] mb-1">
                        Service: {lead.service} • Budget: <span className="text-gray-900 font-extrabold">{lead.budget}</span>
                      </div>
                      <p>{lead.message}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-gray-400">Response SLA: Under 2 hours</span>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-red-50 hover:text-red-500 text-gray-500 text-xs font-bold transition-colors cursor-pointer"
                        >
                          Dismiss
                        </button>
                        <button
                          onClick={() => setSelectedLeadModal(lead)}
                          className="px-4 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#794AFF] text-xs font-bold transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                        <a
                          href={`mailto:${lead.email}?subject=Regarding your project with THE IT CAFE`}
                          className="px-4 py-1.5 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold transition-colors"
                        >
                          Reply via Email
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =====================================================
              TAB 6: ORDERS & INVOICING
          ===================================================== */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search orders by ID or customer..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#794AFF] bg-gray-50/50"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleExportOrdersCsv}
                    className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export Financial CSV</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-700">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider border-b border-gray-200 font-extrabold">
                      <tr>
                        <th className="p-4 sm:p-5">Order Reference</th>
                        <th className="p-4 sm:p-5">Customer</th>
                        <th className="p-4 sm:p-5">Purchased Digital Items</th>
                        <th className="p-4 sm:p-5">Amount</th>
                        <th className="p-4 sm:p-5">Payment Method</th>
                        <th className="p-4 sm:p-5">Status</th>
                        <th className="p-4 sm:p-5 text-right">Tax Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="p-4 sm:p-5 font-mono font-bold text-[#794AFF]">{ord.id}</td>
                          <td className="p-4 sm:p-5">
                            <div className="font-bold text-gray-900">{ord.customerName}</div>
                            <div className="text-[10px] text-gray-400">{ord.customerEmail}</div>
                          </td>
                          <td className="p-4 sm:p-5 font-medium max-w-xs truncate">{ord.items}</td>
                          <td className="p-4 sm:p-5 font-black text-gray-900">{ord.totalAmount}</td>
                          <td className="p-4 sm:p-5 text-gray-500">{ord.paymentMethod}</td>
                          <td className="p-4 sm:p-5">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                              {ord.status}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5 text-right">
                            <button
                              onClick={() => setSelectedInvoiceOrder(ord)}
                              className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-[#794AFF] text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>View Invoice</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* =====================================================
              TAB 7: REAL-TIME AUDIT LOGS
          ===================================================== */}
          {activeTab === 'logs' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-2xs flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-900">System Activity & Audit Logs</h3>
                  <p className="text-xs text-gray-400">Timestamped record of administrative and content actions.</p>
                </div>
                <button
                  onClick={() => {
                    setAuditLogs([]);
                    localStorage.removeItem('theitcafe_audit_logs');
                    showToast('Audit log history cleared.');
                  }}
                  className="px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-600"
                >
                  Clear Logs
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs">
                <div className="divide-y divide-gray-100">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="py-3 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-gray-900">{log.action}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 uppercase">
                            {log.type}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600">{log.detail}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[11px] font-mono text-gray-400">{log.timestamp}</div>
                        <div className="text-[10px] text-gray-500 font-semibold">{log.adminName}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 8: AGENCY SETTINGS & INFRASTRUCTURE
          ===================================================== */}
          {activeTab === 'settings' && (
            <div className="max-w-4xl space-y-6 animate-in fade-in duration-200">
              
              <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-2xs space-y-1">
                <h3 className="text-lg font-bold text-gray-900">Agency Brand & Infrastructure Settings</h3>
                <p className="text-xs text-gray-400">Manage corporate identity, contact details, currency, and emergency switches.</p>
              </div>

              <form onSubmit={handleSaveSettings} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-2xs space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">Official Brand Name</label>
                    <input
                      type="text"
                      required
                      value={settingsBrand}
                      onChange={(e) => setSettingsBrand(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">Corporate Support Email</label>
                    <input
                      type="email"
                      required
                      value={settingsEmail}
                      onChange={(e) => setSettingsEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">Agency Tagline / Subtitle</label>
                  <input
                    type="text"
                    value={settingsTagline}
                    onChange={(e) => setSettingsTagline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">Hotline Phone Number</label>
                    <input
                      type="text"
                      required
                      value={settingsPhone}
                      onChange={(e) => setSettingsPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">GSTIN / Corporate Tax ID</label>
                    <input
                      type="text"
                      value={settingsGst}
                      onChange={(e) => setSettingsGst(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">Store Default Currency</label>
                    <select
                      value={settingsCurrency}
                      onChange={(e) => setSettingsCurrency(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                    >
                      <option value="INR">Indian Rupee (₹ INR)</option>
                      <option value="USD">US Dollar ($ USD)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">Registered Office Address</label>
                  <input
                    type="text"
                    required
                    value={settingsAddress}
                    onChange={(e) => setSettingsAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#794AFF]"
                  />
                </div>

                {/* Emergency Maintenance Mode */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-amber-900">Emergency Maintenance Mode</div>
                    <div className="text-[11px] text-amber-700">When enabled, public site visitors see a polite maintenance notice.</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsMaintenance(!settingsMaintenance);
                      showToast(`Maintenance mode turned ${!settingsMaintenance ? 'ON' : 'OFF'}.`);
                    }}
                    className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                      settingsMaintenance ? 'bg-amber-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      settingsMaintenance ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-150">
                  <button
                    type="button"
                    onClick={handleResetFactoryDefaults}
                    className="text-xs font-bold text-red-500 hover:underline cursor-pointer"
                  >
                    Reset Factory Defaults
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#794AFF] hover:bg-[#6835ee] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                  >
                    Save All Settings
                  </button>
                </div>

              </form>
            </div>
          )}

        </main>
      </div>

      {/* ========================================================
          MODAL: ADD / EDIT SERVICE
      ======================================================== */}
      {isAddServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsAddServiceModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#794AFF]">Services CMS</span>
              <h3 className="text-xl font-bold text-gray-900">
                {editingService ? 'Edit Agency Service' : 'Publish New Service'}
              </h3>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI-Powered Enterprise Web Applications"
                  value={serviceFormTitle}
                  onChange={(e) => setServiceFormTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Practice Category</label>
                <select
                  value={serviceFormCategory}
                  onChange={(e) => setServiceFormCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                >
                  <option value="Hosting">Hosting</option>
                  <option value="Services">Services</option>
                  <option value="AI Consultation">AI Consultation</option>
                  <option value="Development">Development</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Cloud">Cloud & DevOps</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Short Description (for Homepage Grid)</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Summary displayed on homepage cards..."
                  value={serviceFormShortDesc}
                  onChange={(e) => setServiceFormShortDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Core Deliverables / Features (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. High Performance, 24/7 SLA, Cloud Deployment"
                  value={serviceFormFeatures}
                  onChange={(e) => setServiceFormFeatures(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Full Scope Details</label>
                <textarea
                  rows={3}
                  placeholder="Detailed architectural scope for service detail view..."
                  value={serviceFormFullDesc}
                  onChange={(e) => setServiceFormFullDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddServiceModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:bg-[#6835ee]"
                >
                  {editingService ? 'Update Service' : 'Save & Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: ADD / EDIT PRODUCT
      ======================================================== */}
      {isAddProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsAddProductModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#794AFF]">Digital Store Asset</span>
              <h3 className="text-xl font-bold text-gray-900">
                {editingProduct ? 'Edit Digital Product' : 'Add Digital Asset'}
              </h3>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next.js SaaS Enterprise Starter"
                  value={productFormName}
                  onChange={(e) => setProductFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Category</label>
                  <select
                    value={productFormCategory}
                    onChange={(e) => setProductFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  >
                    <option value="UI Kits">UI Kits</option>
                    <option value="Templates">Templates</option>
                    <option value="Code Boilerplate">Code Boilerplate</option>
                    <option value="Audits">Audits</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Price (USD)</label>
                  <input
                    type="number"
                    required
                    value={productFormPrice}
                    onChange={(e) => setProductFormPrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Stock Quantity</label>
                <input
                  type="number"
                  required
                  value={productFormStock}
                  onChange={(e) => setProductFormStock(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="What is included in the digital archive..."
                  value={productFormDesc}
                  onChange={(e) => setProductFormDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddProductModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:bg-[#6835ee]"
                >
                  {editingProduct ? 'Save Changes' : 'Upload Asset'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: ARTICLE WRITING & BACKEND SEO STUDIO CMS
      ======================================================== */}
      {isAddBlogModalOpen && (
        <ArticleWriterSeoModal
          isOpen={isAddBlogModalOpen}
          onClose={() => {
            setIsAddBlogModalOpen(false);
            setEditingBlog(null);
          }}
          onSave={handleSaveArticleWithSeo}
          initialArticle={editingBlog}
          authorName={user?.name || 'Super Admin'}
        />
      )}

      {/* ========================================================
          MODAL: MANUAL LEAD INTAKE (CRM)
      ======================================================== */}
      {isManualLeadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsManualLeadModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#794AFF]">CRM Intake</span>
              <h3 className="text-xl font-bold text-gray-900">Log Offline Client Lead</h3>
            </div>

            <form onSubmit={handleCreateManualLead} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Client Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Chandra"
                    value={manualLeadName}
                    onChange={(e) => setManualLeadName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="ramesh@company.in"
                    value={manualLeadEmail}
                    onChange={(e) => setManualLeadEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Phone</label>
                  <input
                    type="text"
                    placeholder="+91 98765-00000"
                    value={manualLeadPhone}
                    onChange={(e) => setManualLeadPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Estimated Budget (INR ₹)</label>
                  <input
                    type="text"
                    value={manualLeadBudget}
                    onChange={(e) => setManualLeadBudget(e.target.value)}
                    placeholder="e.g. ₹50,000 or ₹1,50,000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Interested Service</label>
                <select
                  value={manualLeadService}
                  onChange={(e) => setManualLeadService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                >
                  {services.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Inquiry Notes / Requirements</label>
                <textarea
                  rows={3}
                  placeholder="Notes from initial phone consultation..."
                  value={manualLeadMessage}
                  onChange={(e) => setManualLeadMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsManualLeadModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:bg-[#6835ee]"
                >
                  Save Lead to CRM
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: LEAD DETAILS (CRM INBOX)
      ======================================================== */}
      {selectedLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedLeadModal(null)}
              className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-[#794AFF]">{selectedLeadModal.id}</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-[#794AFF]">
                  {selectedLeadModal.source}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">{selectedLeadModal.clientName}</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 p-4 rounded-2xl border border-gray-150">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Email Address</span>
                <span className="font-bold text-gray-800">{selectedLeadModal.email}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Phone Number</span>
                <span className="font-bold text-gray-800">{selectedLeadModal.phone}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Target Service</span>
                <span className="font-bold text-gray-800">{selectedLeadModal.service}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Estimated Budget</span>
                <span className="font-bold text-emerald-600">{selectedLeadModal.budget}</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Client Requirements Message</label>
              <div className="p-4 rounded-2xl bg-white border border-gray-200 text-xs text-gray-700 leading-relaxed max-h-48 overflow-y-auto">
                {selectedLeadModal.message}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-150">
              <button
                onClick={() => handleDeleteLead(selectedLeadModal.id)}
                className="px-3.5 py-2 rounded-xl text-red-500 hover:bg-red-50 text-xs font-bold transition-colors"
              >
                Delete Record
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${selectedLeadModal.phone.replace(/[^0-9+]/g, '')}`}
                  className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold"
                >
                  Call Client
                </a>
                <a
                  href={`mailto:${selectedLeadModal.email}?subject=Regarding your project inquiry with THE IT CAFE`}
                  className="px-4 py-2 rounded-xl bg-[#794AFF] text-white text-xs font-bold shadow-md hover:bg-[#6835ee]"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: OFFICIAL TAX INVOICE PREVIEW & PRINT
      ======================================================== */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6 sm:p-10 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedInvoiceOrder(null)}
              className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 print:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Invoice Printable Sheet */}
            <div id="printable-invoice" className="space-y-6">
              
              <div className="flex items-start justify-between border-b border-gray-200 pb-6">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#794AFF] flex items-center justify-center text-white font-black text-xl mb-2">
                    T
                  </div>
                  <h2 className="text-xl font-black text-gray-900">{settings.brandName}</h2>
                  <p className="text-xs text-gray-500 max-w-xs">{settings.address}</p>
                  <p className="text-xs text-gray-500">Email: {settings.email} • Hotline: {settings.phone}</p>
                  <p className="text-[11px] font-mono text-gray-400 mt-1">GSTIN: {settings.gstNumber || '21AAAAA0000A1Z5'}</p>
                </div>

                <div className="text-right space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#794AFF] bg-purple-50 px-3 py-1 rounded-full">
                    Official Tax Invoice
                  </span>
                  <div className="text-sm font-mono font-bold text-gray-900 mt-2">{selectedInvoiceOrder.id}</div>
                  <div className="text-xs text-gray-400">Date: {selectedInvoiceOrder.date}</div>
                  <div className="text-xs font-bold text-emerald-600">Status: {selectedInvoiceOrder.status}</div>
                </div>
              </div>

              {/* Billed To */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-150 flex justify-between text-xs">
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">Billed To</span>
                  <span className="font-bold text-gray-900 text-sm">{selectedInvoiceOrder.customerName}</span>
                  <div className="text-gray-500">{selectedInvoiceOrder.customerEmail}</div>
                </div>
                <div className="text-right">
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">Payment Method</span>
                  <span className="font-semibold text-gray-800">{selectedInvoiceOrder.paymentMethod}</span>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 border-b border-gray-200 text-[10px] uppercase text-gray-500 font-bold">
                    <tr>
                      <th className="p-3">Description</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="p-3 font-semibold text-gray-900">{selectedInvoiceOrder.items}</td>
                      <td className="p-3 text-center">1</td>
                      <td className="p-3 text-right font-black text-gray-900">{selectedInvoiceOrder.totalAmount}</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-gray-50 border-t border-gray-200 font-bold">
                    <tr>
                      <td colSpan={2} className="p-3 text-right text-gray-600">Total Billed:</td>
                      <td className="p-3 text-right text-base text-[#794AFF] font-black">{selectedInvoiceOrder.totalAmount}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="text-[10px] text-gray-400 text-center">
                This is a computer-generated tax receipt from {settings.brandName}. No physical signature required.
              </div>

            </div>

            {/* Print & Close Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-150 print:hidden">
              <button
                type="button"
                onClick={() => setSelectedInvoiceOrder(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl bg-[#794AFF] text-white text-xs font-bold flex items-center gap-1.5 shadow-md hover:bg-[#6835ee] cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
