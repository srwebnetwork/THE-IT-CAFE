import React, { useState } from 'react';
import { X, Lock, Mail, ArrowRight, ShieldCheck, Key, ExternalLink, Globe } from 'lucide-react';
import { UserProfile, PageRoute } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
  onNavigate
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleAdminLogin = () => {
    onLogin({
      name: 'Admin Manager',
      email: 'admin@theitcafe.in',
      phone: '+91 7978-636-835',
      address: 'Near PNB Alekhbazar, Siju, Kujang, Paradeep, Jagatsinghpur, Odisha, 754141',
      company: 'THE IT CAFE (Super Admin)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'admin'
    });
    onClose();
    onNavigate('admin-dashboard');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default to admin login for the in-app CMS
    onLogin({
      name: 'Admin Manager',
      email: email || 'admin@theitcafe.in',
      phone: '+91 7978-636-835',
      address: 'Near PNB Alekhbazar, Siju, Kujang, Paradeep, Jagatsinghpur, Odisha, 754141',
      company: 'THE IT CAFE (Super Admin)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'admin'
    });
    onClose();
    onNavigate('admin-dashboard');
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {currentUser?.role === 'admin' ? (
          /* Admin Logged In State */
          <div className="text-center space-y-6">
            <div className="relative w-20 h-20 mx-auto">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-full h-full rounded-full object-cover ring-4 ring-amber-200 shadow-md"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white bg-amber-400" />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider mb-1 bg-slate-900 text-amber-300">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Super Admin Authenticated</span>
              </div>
              <h3 className="text-xl font-bold text-[#101828]">{currentUser.name}</h3>
              <p className="text-xs text-gray-500">{currentUser.email}</p>
              <div className="text-xs font-semibold text-[#794AFF] pt-0.5">{currentUser.company}</div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onNavigate('admin-dashboard');
                }}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-black text-amber-300 text-sm font-bold shadow-md flex items-center justify-center gap-2 border border-amber-400/40 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Open Admin CMS Control Panel</span>
              </button>

              <a
                href="https://theitcafe.in/clientarea/login"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-sky-600" />
                <span>External Client Area Portal</span>
                <ExternalLink className="w-3 h-3 text-sky-500" />
              </a>

              <button
                onClick={() => {
                  onLogout();
                }}
                className="w-full py-2 px-4 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          /* Login Form with Admin CMS & External Client Area link */
          <div className="space-y-5 text-left">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span>THE IT CAFE Admin CMS</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#101828]">
                Admin Sign In
              </h3>
              <p className="text-xs text-gray-500">
                Sign in to manage services, products, blog articles, SEO, leads, and agency settings.
              </p>
            </div>

            {/* Admin One-Click Quick Login Card */}
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-white flex items-center justify-between shadow-xs">
              <div className="text-left">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Key className="w-3.5 h-3.5 text-amber-400" />
                  <span>1-Click Admin Access</span>
                </div>
                <div className="text-[11px] font-mono text-slate-300 mt-0.5">
                  admin@theitcafe.in <span className="text-slate-500">/</span> admin123
                </div>
              </div>
              <button
                type="button"
                onClick={handleAdminLogin}
                className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-xs transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>Login</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Client Area (External Link) Notice Box */}
            <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-sky-950 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-sky-600" />
                    <span>Client Area (User CMS)</span>
                  </div>
                  <p className="text-[11px] text-sky-700 mt-0.5 leading-relaxed">
                    Client orders, invoices, hosting, and support tickets are managed on our secure client portal.
                  </p>
                </div>
              </div>
              <a
                href="https://theitcafe.in/clientarea/login"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-bold shadow-2xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Open Client Area (theitcafe.in)</span>
                <ExternalLink className="w-3 h-3 text-sky-600" />
              </a>
            </div>

            {/* Standard Admin Login Form */}
            <form onSubmit={handleSubmit} className="space-y-3 pt-1 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Admin Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@theitcafe.in"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Admin Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-black text-amber-300 text-xs font-bold border border-amber-400/40 shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Sign In to Admin CMS</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
