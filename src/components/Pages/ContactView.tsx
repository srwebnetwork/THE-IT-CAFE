import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { ThemeConfig, PageRoute, LeadInquiry } from '../../types';
import { COMPANY_INFO } from '../../data/qulandData';
import { PageBanner } from './PageBanner';
import { GoogleBusinessMapModal } from '../Modals/GoogleBusinessMapModal';

interface ContactViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
  onNewLead?: (lead: LeadInquiry) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal,
  onNewLead
}) => {
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (onNewLead) {
      onNewLead({
        id: `CNT-${Math.floor(1000 + Math.random() * 9000)}`,
        clientName: form.name,
        email: form.email,
        phone: form.phone || '+91 7978-636-835',
        service: form.subject || 'Direct Contact Inquiry',
        message: form.message,
        date: 'Just Now',
        status: 'New',
        budget: 'Enterprise Scope',
        source: 'Contact Form'
      });
    }

    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div id="contact-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Contact Us"
        subtitle="Ready to talk project timelines, technical feasibility, or need an enterprise SLA? Get in touch with our team."
        badge="Get in Touch"
        currentPageName="Contact Us"
        onNavigate={onNavigate}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#794AFF]">Get in Touch</span>
              <h2 className="text-3xl font-extrabold text-[#101828]">
                We're always here to help you scale
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Whether you’re inquiring about a greenfield Laravel build, an SEO audit, or dedicated engineering retainers, our leadership responds within 24 hours.
              </p>
            </div>

            <div className="space-y-4">
              <div
                onClick={() => setIsMapModalOpen(true)}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:border-[#794AFF]/50 hover:shadow-md transition-all cursor-pointer group block relative"
                title="Click to embed & view Google Business Location"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsMapModalOpen(true);
                  }
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#794AFF] group-hover:bg-[#794AFF] group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-xs flex-1">
                  <div className="font-bold text-gray-900 text-sm flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span>Headquarters</span>
                      <span className="text-[10px] font-semibold text-[#794AFF] bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100/60 inline-flex items-center gap-1 group-hover:bg-[#794AFF] group-hover:text-white transition-colors">
                        Embed Map 📍
                      </span>
                    </div>
                    <a
                      href={COMPANY_INFO.mapsUrl || 'https://maps.app.goo.gl/qcRPZJjpR7CVbTZZ7'}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] text-gray-500 hover:text-[#794AFF] font-medium flex items-center gap-1 hover:underline cursor-pointer"
                      title="Open directly in Google Maps application"
                    >
                      <span>Maps App ↗</span>
                    </a>
                  </div>
                  <div className="text-gray-600 group-hover:text-gray-900 mt-1 leading-relaxed transition-colors">
                    {COMPANY_INFO.address}
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMapModalOpen(true);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-purple-50 text-[#794AFF] hover:bg-[#794AFF] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>View Embed Preview 📍</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const el = document.getElementById('google-business-map-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 text-[11px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Scroll to Map ↓</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#00DF8E] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-gray-900 text-sm">Direct Phone Hotline</div>
                  <div className="mt-0.5">
                    <a 
                      href={`tel:+91${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                      className="text-gray-600 hover:text-[#794AFF] font-medium transition-colors"
                      title={`Call ${COMPANY_INFO.phone}`}
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F2844D] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-gray-900 text-sm">Email Support</div>
                  <div className="mt-0.5">
                    <a 
                      href={`mailto:${COMPANY_INFO.email}`} 
                      className="text-gray-600 hover:text-[#794AFF] font-medium transition-colors break-all"
                      title={`Email ${COMPANY_INFO.email}`}
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#007AFF] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-gray-900 text-sm">Operating Hours</div>
                  <div className="text-gray-500 mt-0.5">{COMPANY_INFO.workingHours}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-[#101828]">Send us a message</h3>
                <p className="text-xs text-gray-500">Fill out this quick form and we’ll get back to you immediately.</p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#00DF8E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-[#101828]">Message Received!</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Thank you, {form.name || 'friend'}. We have received your message and our team will get in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Sarah Jenkins"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Email Address</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="sarah@agency.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">Subject</label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Web Platform Overhaul"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">Your Message</label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your current tech stack, goals, or questions..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#794AFF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl text-xs font-bold text-white shadow-md hover:opacity-95 flex items-center justify-center gap-2"
                    style={{ backgroundColor: currentTheme.primaryColor }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Team</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Interactive Google Business Map Container */}
        <div id="google-business-map-section" className="mt-16 rounded-3xl overflow-hidden border border-gray-100 shadow-md relative h-96 bg-gray-100 scroll-mt-24">
          <iframe
            title="SRWEBNET Google Business Location Map"
            src={COMPANY_INFO.mapsEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.665792036495!2d86.58342367500965!3d20.28285028118671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1bcb3d3125e419%3A0xe8a0b48509857301!2sSRWEBNET!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-4 left-4 p-3 rounded-2xl bg-white/95 backdrop-blur-xs shadow-md text-xs font-bold text-[#101828] border border-gray-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>SRWEBNET • Google Business Location</span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:right-auto flex flex-wrap items-center gap-2">
            <a 
              href={COMPANY_INFO.mapsUrl || 'https://maps.app.goo.gl/qcRPZJjpR7CVbTZZ7'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs shadow-lg text-xs font-bold text-[#101828] hover:text-[#794AFF] hover:bg-white transition-all cursor-pointer flex items-center gap-2 border border-gray-100 group"
              title="Open in Google Maps"
            >
              <span>📍 Near PNB Alekhbazar, Siju, Kujang, Paradeep</span>
              <span className="text-[11px] text-[#794AFF] font-medium underline group-hover:no-underline">Open in Google Maps ↗</span>
            </a>

            <button
              onClick={() => setIsMapModalOpen(true)}
              className="px-4 py-3.5 rounded-2xl bg-[#794AFF] text-white shadow-lg text-xs font-bold hover:bg-[#683bdf] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Expand Map & Directions</span>
            </button>
          </div>
        </div>

      </div>

      {/* Google Business Location Modal */}
      <GoogleBusinessMapModal 
        isOpen={isMapModalOpen} 
        onClose={() => setIsMapModalOpen(false)} 
      />

    </div>
  );
};
