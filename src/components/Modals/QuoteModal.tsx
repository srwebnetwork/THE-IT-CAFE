import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ThemeConfig, LeadInquiry, ServiceItem } from '../../types';
import { SERVICES } from '../../data/qulandData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: ThemeConfig;
  onNewLead?: (lead: LeadInquiry) => void;
  initialService?: string;
  services?: ServiceItem[];
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onNewLead,
  initialService,
  services = SERVICES
}) => {
  const defaultService = services[0]?.title || SERVICES[0]?.title || 'Application Hosting';
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService || defaultService,
    budget: '',
    details: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: initialService || defaultService
      }));
    }
  }, [isOpen, initialService, defaultService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const rawBudget = formData.budget.trim();
    const finalBudget = rawBudget
      ? (rawBudget.startsWith('₹') || rawBudget.toUpperCase().includes('INR') ? rawBudget : `₹${rawBudget}`)
      : '₹50,000 (Flexible)';

    if (onNewLead) {
      onNewLead({
        id: `QTE-${Math.floor(1000 + Math.random() * 9000)}`,
        clientName: formData.name || 'Enterprise Client',
        email: formData.email,
        phone: formData.phone.trim() || '+91 7978-636-835',
        service: formData.service,
        message: formData.details || `Project estimate requested for ${formData.service} with budget ${finalBudget}`,
        date: 'Just Now',
        status: 'New',
        budget: finalBudget,
        source: 'Quote Request'
      });
    }

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: initialService || defaultService,
        budget: '',
        details: ''
      });
      onClose();
    }, 2500);
  };

  return (
    <div id="quote-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-6 sm:p-8 z-10 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#00DF8E] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#101828]">Quote Request Received!</h3>
              <p className="text-xs text-gray-500">
                Our strategic account executive will review your requirements and reach out within 2 business hours.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-xs font-bold text-[#794AFF]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free Agency Proposal</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#101828]">
                Request a Custom Quote
              </h3>
              <p className="text-xs text-gray-500">
                Tell us about your digital goals and we’ll construct an upfront proposal with clear milestones.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Contact Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Primary Service</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF] bg-white"
                  >
                    <optgroup label="1. Hosting Solutions">
                      {services.filter(s => s.category === 'Hosting').map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </optgroup>
                    <optgroup label="2. Digital & Development Services">
                      {services.filter(s => s.category === 'Services').map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </optgroup>
                    <optgroup label="3. AI Consultation">
                      {services.filter(s => s.category === 'AI Consultation').map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </optgroup>
                    <option value="Custom Multi-Service Package">Custom Multi-Service Package</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gray-700">Estimated Budget</label>
                    <span className="text-[10px] text-gray-400 font-medium">Custom INR (₹)</span>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-xs font-bold text-gray-500">
                      ₹
                    </span>
                    <input
                      type="text"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="e.g. 50,000 or 1,50,000"
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF] bg-white text-gray-800 placeholder-gray-400"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1 pt-0.5">
                    <span className="text-[10px] text-gray-400">Quick fill:</span>
                    {['25,000', '50,000', '1,00,000', '2,50,000+'].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: val })}
                        className="text-[10px] px-1.5 py-0.5 rounded-md bg-purple-50 hover:bg-purple-100 text-[#794AFF] font-medium border border-purple-100 transition-colors cursor-pointer"
                      >
                        ₹{val}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Project Specifics</label>
                <textarea
                  rows={3}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Share website link, timeline requirements, target audience, or specific challenges..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white shadow-md hover:opacity-95 flex items-center justify-center gap-2"
                style={{ backgroundColor: currentTheme.primaryColor }}
              >
                <span>Submit Quote Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
