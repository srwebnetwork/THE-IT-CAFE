import React, { useState } from 'react';
import { X, MapPin, ExternalLink, Navigation, Phone, Copy, Check, Star } from 'lucide-react';
import { COMPANY_INFO } from '../../data/qulandData';

interface GoogleBusinessMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleBusinessMapModal: React.FC<GoogleBusinessMapModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(COMPANY_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const googleBusinessUrl = COMPANY_INFO.mapsUrl || 'https://maps.app.goo.gl/qcRPZJjpR7CVbTZZ7';
  const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=20.2828503,86.5859986';
  const embedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.665792036495!2d86.58342367500965!3d20.28285028118671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1bcb3d3125e419%3A0xe8a0b48509857301!2sSRWEBNET!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin';

  return (
    <div id="google-business-map-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity cursor-pointer"
        onClick={onClose}
        aria-label="Close modal backdrop"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200 border border-gray-100">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-start justify-between gap-3 bg-gradient-to-r from-purple-50/50 via-white to-purple-50/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#794AFF] text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-500/20">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-[#101828]">
                  SRWEBNET
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>Google Business Profile</span>
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                THE IT CAFE / SR Web Network • Web Designing & Digital Solutions
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer flex-shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Embedded Map Section */}
        <div className="relative w-full h-72 sm:h-96 bg-gray-100 border-b border-gray-100">
          <iframe
            title="SRWEBNET Google Business Location"
            src={embedUrl}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl shadow-md border border-gray-200/60 text-[11px] font-medium text-gray-800 flex items-center gap-1.5 pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Interactive Google Map Embed</span>
          </div>
        </div>

        {/* Location Details & Actions */}
        <div className="p-4 sm:p-6 bg-white space-y-4">
          <div className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="flex items-start gap-2.5 text-xs text-gray-700">
              <MapPin className="w-4 h-4 text-[#794AFF] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-gray-900 block text-xs">Official Business Address:</span>
                <span className="text-gray-600 leading-relaxed text-xs">
                  {COMPANY_INFO.address}
                </span>
              </div>
            </div>
            <button
              onClick={handleCopyAddress}
              className="px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-[11px] font-medium text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-1.5 flex-shrink-0 cursor-pointer shadow-2xs"
              title="Copy address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gray-500" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <a
              href={googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-[#794AFF] hover:bg-[#683bdf] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/20 transition-all cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
            </a>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs"
            >
              <Navigation className="w-3.5 h-3.5 text-[#794AFF]" />
              <span>Get Directions</span>
            </a>

            <a
              href={`tel:+91${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`}
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Call Office</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
