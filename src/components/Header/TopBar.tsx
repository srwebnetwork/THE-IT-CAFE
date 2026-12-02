import React, { useState, useRef, useEffect } from 'react';
import { Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../../data/qulandData';
import { ThemeConfig, UserProfile, PageRoute } from '../../types';
import {
  useLocalization,
  LanguageCode,
  CurrencyCode
} from '../../context/LocalizationContext';

interface TopBarProps {
  currentTheme?: ThemeConfig;
  currentUser?: UserProfile | null;
  onOpenAuth?: () => void;
  onNavigate?: (page: PageRoute) => void;
  currentCurrency?: string;
  onCurrencyChange?: (c: string) => void;
  currentLang?: string;
  onLangChange?: (l: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentUser,
  onOpenAuth,
  onNavigate,
  onCurrencyChange,
  onLangChange
}) => {
  const {
    language,
    setLanguage,
    currency,
    setCurrency,
    t
  } = useLocalization();

  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currencyRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCurrency = (code: CurrencyCode) => {
    setCurrency(code);
    setCurrencyOpen(false);
    if (onCurrencyChange) onCurrencyChange(code);
  };

  const handleSelectLang = (code: LanguageCode) => {
    setLanguage(code);
    setLangOpen(false);
    if (onLangChange) onLangChange(code === 'hi' ? 'Hindi' : 'English');
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    navigator.clipboard.writeText(COMPANY_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="quland-topbar" className="w-full 2xl:px-[110px] px-5 mx-auto relative z-50 hidden lg:block select-none pt-2">
      <div className="w-full h-[45px] justify-between items-center pl-6 2xl:pl-[50px] bg-white border border-[#e7e8e9] flex h1-top-bar shadow-xs overflow-visible">
        
        {/* Left welcome text matching beta.theitcafe.in */}
        <span className="2xl:block hidden text-[13px] text-gray-700 font-normal">
          {language === 'hi' ? (
            <>
              स्वागत है <span className="text-[#794AFF] font-semibold">द आईटी कैफे (THE IT CAFE)</span> में एक आधुनिक लैंडिंग पेज वेबसाइट
            </>
          ) : (
            <>
              Welcome to <span className="text-[#794AFF] font-semibold">THE IT CAFE</span> a modern landing page website{' '}
            </>
          )}
        </span>

        {/* Fallback for lg/xl screens without 2xl */}
        <span className="2xl:hidden block text-xs text-gray-700 font-normal">
          Welcome to <span className="text-[#794AFF] font-semibold">THE IT CAFE</span>
        </span>

        {/* Right Section matching beta.theitcafe.in custom_style gradient */}
        <div
          className="2xl:w-[1021px] xl:w-[840px] lg:w-[680px] w-auto h-full flex items-center justify-end custom_style relative overflow-visible"
          style={{
            background: 'linear-gradient(270deg, #794aff 65%, rgba(121, 74, 255, 0.4) 88%, rgba(121, 74, 255, 0) 98%)'
          }}
        >
          {/* Email section with original SVG from beta.theitcafe.in */}
          <div className="flex space-x-2.5 items-center mr-6 relative group">
            <span>
              <svg width="20" height="18" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M21 10.5001C21 10.0087 20.9947 9.01723 20.9842 8.52439C20.9189 5.45886 20.8862 3.92609 19.7551 2.79066C18.6239 1.65523 17.0497 1.61568 13.9012 1.53657C11.9607 1.48781 10.0393 1.48781 8.09882 1.53656C4.95033 1.61566 3.37608 1.65521 2.24495 2.79065C1.11382 3.92608 1.08114 5.45885 1.01576 8.52438C0.994745 9.51007 0.994745 10.4899 1.01577 11.4756C1.08114 14.5412 1.11383 16.0739 2.24496 17.2094C3.37608 18.3448 4.95033 18.3843 8.09883 18.4634C8.90159 18.4836 9.70108 18.4954 10.5 18.4989"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M1 4L7.91302 7.92462C10.4387 9.35846 11.5613 9.35846 14.087 7.92462L21 4"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 15.5L13 15.5M21 15.5C21 14.7998 19.0057 13.4915 18.5 13M21 15.5C21 16.2002 19.0057 17.5085 18.5 18"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-white text-xs whitespace-nowrap">
              Email :{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                onClick={handleCopyEmail}
                className="text-white hover:text-white/90 no-underline cursor-pointer"
                title="Click to copy & mail"
              >
                {COMPANY_INFO.email}
              </a>
            </span>

            {/* Copied Feedback */}
            {copied && (
              <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-gray-900 text-white text-[10px] font-semibold flex items-center gap-1 shadow-md z-50 whitespace-nowrap animate-in fade-in duration-150">
                <Check className="w-2.5 h-2.5 text-emerald-400" />
                Copied!
              </span>
            )}
          </div>

          {/* Call section with original SVG from beta.theitcafe.in */}
          <div className="flex space-x-2 items-center mr-8 shrink-0">
            <span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M3.77762 11.9424C2.8296 10.2893 2.37185 8.93948 2.09584 7.57121C1.68762 5.54758 2.62181 3.57081 4.16938 2.30947C4.82345 1.77638 5.57323 1.95852 5.96 2.6524L6.83318 4.21891C7.52529 5.46057 7.87134 6.08139 7.8027 6.73959C7.73407 7.39779 7.26737 7.93386 6.33397 9.00601L3.77762 11.9424ZM3.77762 11.9424C5.69651 15.2883 8.70784 18.3013 12.0576 20.2224M12.0576 20.2224C13.7107 21.1704 15.0605 21.6282 16.4288 21.9042C18.4524 22.3124 20.4292 21.3782 21.6905 19.8306C22.2236 19.1766 22.0415 18.4268 21.3476 18.04L19.7811 17.1668C18.5394 16.4747 17.9186 16.1287 17.2604 16.1973C16.6022 16.2659 16.0661 16.7326 14.994 17.666L12.0576 20.2224Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 5L12 5M22 5C22 4.43982 20.604 3.39322 20.25 3M22 5C22 5.56018 20.604 6.60678 20.25 7M12 5C12 4.43982 13.396 3.39322 13.75 3M12 5C12 5.56018 13.396 6.60678 13.75 7"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-white text-xs whitespace-nowrap">
              <a 
                href={`tel:+91${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                className="text-white hover:text-white/90 cursor-pointer"
                title={`Call ${COMPANY_INFO.phone}`}
              >
                Call : {COMPANY_INFO.phone}
              </a>
            </span>
          </div>

          {/* Currency & Language Selects matching beta.theitcafe.in layout */}
          <div className="flex gap-3 items-center mr-[20px] 2xl:mr-[50px] shrink-0">
            
            {/* Currency Select */}
            <div
              id="currency_select_inner"
              ref={currencyRef}
              className="relative"
            >
              <button
                type="button"
                id="currency-dropdown-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrencyOpen((prev) => !prev);
                  setLangOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-white font-medium hover:bg-white/20 active:bg-white/30 transition-colors focus:outline-none cursor-pointer"
                aria-expanded={currencyOpen}
                aria-label="Select Currency"
              >
                <span>{currency}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${currencyOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Currency Dropdown Menu with USD and INR */}
              {currencyOpen && (
                <div
                  id="currency-menu-items"
                  className="absolute top-[calc(100%+6px)] right-0 w-32 rounded-xl bg-white text-gray-800 shadow-2xl border border-gray-200 py-1.5 z-60 animate-in fade-in duration-150"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectCurrency('USD');
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      currency === 'USD' ? 'bg-purple-50 text-[#794AFF] font-bold' : 'hover:bg-gray-50 text-gray-700 font-medium'
                    }`}
                  >
                    <span>USD ($)</span>
                    {currency === 'USD' && <Check className="w-3.5 h-3.5 text-[#794AFF]" />}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectCurrency('INR');
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      currency === 'INR' ? 'bg-purple-50 text-[#794AFF] font-bold' : 'hover:bg-gray-50 text-gray-700 font-medium'
                    }`}
                  >
                    <span>INR (₹)</span>
                    {currency === 'INR' && <Check className="w-3.5 h-3.5 text-[#794AFF]" />}
                  </button>
                </div>
              )}
            </div>

            {/* Language Select */}
            <div
              id="language_select"
              ref={langRef}
              className="relative"
            >
              <button
                type="button"
                id="language-dropdown-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  setLangOpen((prev) => !prev);
                  setCurrencyOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-white font-medium hover:bg-white/20 active:bg-white/30 transition-colors focus:outline-none cursor-pointer"
                aria-expanded={langOpen}
                aria-label="Select Language"
              >
                <span>{language === 'hi' ? 'Hindi' : 'English'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Language Dropdown Menu with English and Hindi */}
              {langOpen && (
                <div
                  id="language-menu-items"
                  className="absolute top-[calc(100%+6px)] right-0 w-36 rounded-xl bg-white text-gray-800 shadow-2xl border border-gray-200 py-1.5 z-60 animate-in fade-in duration-150"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLang('en');
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      language === 'en' ? 'bg-purple-50 text-[#794AFF] font-bold' : 'hover:bg-gray-50 text-gray-700 font-medium'
                    }`}
                  >
                    <span>English (EN)</span>
                    {language === 'en' && <Check className="w-3.5 h-3.5 text-[#794AFF]" />}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLang('hi');
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      language === 'hi' ? 'bg-purple-50 text-[#794AFF] font-bold' : 'hover:bg-gray-50 text-gray-700 font-medium'
                    }`}
                  >
                    <span>Hindi (हिंदी)</span>
                    {language === 'hi' && <Check className="w-3.5 h-3.5 text-[#794AFF]" />}
                  </button>
                </div>
              )}
            </div>

            {/* Admin Login Button - 1st upper header only */}
            <button
              type="button"
              id="topbar-admin-access-btn"
              onClick={() => {
                if (currentUser?.role === 'admin' && onNavigate) {
                  onNavigate('admin-dashboard');
                } else if (onOpenAuth) {
                  onOpenAuth();
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 hover:bg-black text-amber-300 border border-amber-400/40 text-[11px] font-bold shadow-xs transition-colors cursor-pointer mr-3 shrink-0"
              title="Admin Login - THE IT CAFE Backend CMS Control Panel"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentUser?.role === 'admin' ? 'Admin CMS' : 'Admin Login'}</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

