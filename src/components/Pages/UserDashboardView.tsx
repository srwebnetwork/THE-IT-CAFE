import React, { useEffect } from 'react';
import { ExternalLink, ShieldCheck, ArrowRight, ArrowLeft, Lock, Globe, Server, CheckCircle2 } from 'lucide-react';
import { UserProfile, PageRoute, ThemeConfig } from '../../types';

interface UserDashboardViewProps {
  currentTheme?: ThemeConfig;
  user: UserProfile | null;
  onLogout: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const UserDashboardView: React.FC<UserDashboardViewProps> = ({
  user,
  onNavigate
}) => {
  const CLIENT_AREA_URL = 'https://theitcafe.in/clientarea/login';

  return (
    <div id="user-dashboard-gateway-page" className="w-full min-h-[70vh] py-16 px-4 bg-slate-50 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-gray-200/80 shadow-xl p-8 sm:p-10 text-center space-y-6">
        
        {/* Top Icon Badge */}
        <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200/60 text-sky-600 flex items-center justify-center mx-auto shadow-xs">
          <Globe className="w-8 h-8 animate-pulse text-[#0284C7]" />
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
            <span>THE IT CAFE Official Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828] tracking-tight">
            Client Area & User CMS
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed max-w-md mx-auto">
            Our secure Client Portal & User CMS is hosted at our dedicated infrastructure center. Manage hosting, domains, support tickets, invoices, and service provisioning directly.
          </p>
        </div>

        {/* Features Checklist */}
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-left text-xs text-gray-700 space-y-2.5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Active Web Development Milestones & Code Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Automated Billing, GST Invoices & Payment Receipts</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>24/7 Priority Support Desk & Engineering Tickets</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Domain Registration & SSD Cloud Server Management</span>
          </div>
        </div>

        {/* Primary CTA: Launch Client Area External */}
        <div className="space-y-3 pt-2">
          <a
            href={CLIENT_AREA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="launch-client-area-external-btn"
            className="w-full py-3.5 px-6 rounded-2xl bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <span>Proceed to Client Area (theitcafe.in)</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <div className="flex items-center justify-center gap-3 pt-2 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium inline-flex items-center gap-1.5 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Homepage</span>
            </button>

            <span className="text-gray-300">|</span>

            <button
              type="button"
              onClick={() => onNavigate('admin-dashboard')}
              className="px-4 py-2 text-slate-800 hover:text-[#794AFF] font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>Admin CMS Portal</span>
            </button>
          </div>
        </div>

        {/* Secure encryption tag */}
        <div className="pt-2 text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
          <Lock className="w-3 h-3 text-emerald-500" />
          <span>Protected with TLS 1.3 256-bit enterprise encryption</span>
        </div>

      </div>
    </div>
  );
};
