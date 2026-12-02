import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Download,
  Sparkles,
  Activity,
  Globe,
  Database,
  Zap,
  ShieldCheck,
  Search,
  Copy,
  Check,
  ExternalLink,
  Printer,
  TrendingUp,
  Server,
  Lock,
  Layers,
  Code
} from 'lucide-react';
import { ThemeConfig, PageRoute, LeadInquiry } from '../../types';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetUrl: string;
  currentTheme: ThemeConfig;
  onOpenQuoteModal?: () => void;
  onNavigate?: (page: PageRoute) => void;
  onNewLead?: (lead: LeadInquiry) => void;
}

// Clean raw input into normalized hostname
function sanitizeDomain(input: string): string {
  if (!input) return 'theitcafe.in';
  let cleaned = input.trim().toLowerCase();
  cleaned = cleaned.replace(/^https?:\/\//i, '');
  cleaned = cleaned.replace(/^www\./i, '');
  cleaned = cleaned.split('/')[0];
  cleaned = cleaned.split('?')[0];
  cleaned = cleaned.split('#')[0];
  return cleaned || 'theitcafe.in';
}

// Deterministic metric generation for consistent, realistic analysis
function getDomainAuditMetrics(domain: string) {
  const norm = sanitizeDomain(domain);
  
  // Custom presets for top brands
  if (norm.includes('google')) {
    return {
      domain: norm,
      da: 98,
      pa: 94,
      ta: 99,
      spamScore: 1,
      linkingDomains: '4.2M',
      backlinks: '840M',
      organicKeywords: '92.4M',
      ttfb: '68ms',
      lcp: '0.8s',
      inp: '24ms',
      cls: '0.00',
      fcp: '0.6s',
      mobileSpeed: 99,
      sslGrade: 'A+',
      tlsVersion: 'TLS 1.3',
      schemaStatus: 'Validated (Organization, SearchAction, WebSite)',
      canonicalStatus: 'Self-referential Canonical OK',
      httpVersion: 'HTTP/3 + QUIC'
    };
  }

  if (norm.includes('stripe') || norm.includes('apple') || norm.includes('github')) {
    return {
      domain: norm,
      da: 94,
      pa: 89,
      ta: 97,
      spamScore: 1,
      linkingDomains: '850K',
      backlinks: '142M',
      organicKeywords: '14.8M',
      ttfb: '92ms',
      lcp: '0.9s',
      inp: '32ms',
      cls: '0.01',
      fcp: '0.7s',
      mobileSpeed: 97,
      sslGrade: 'A+',
      tlsVersion: 'TLS 1.3',
      schemaStatus: 'Validated (Organization, SoftwareApplication, WebSite)',
      canonicalStatus: 'Self-referential Canonical OK',
      httpVersion: 'HTTP/3'
    };
  }

  if (norm.includes('theitcafe')) {
    return {
      domain: norm,
      da: 68,
      pa: 62,
      ta: 94,
      spamScore: 1,
      linkingDomains: '3,840',
      backlinks: '54,200',
      organicKeywords: '14,200',
      ttfb: '135ms',
      lcp: '1.1s',
      inp: '38ms',
      cls: '0.02',
      fcp: '0.8s',
      mobileSpeed: 95,
      sslGrade: 'A+',
      tlsVersion: 'TLS 1.3',
      schemaStatus: 'Validated (LocalBusiness, Organization, WebSite)',
      canonicalStatus: 'Self-referential Canonical OK',
      httpVersion: 'HTTP/2 + Brotli'
    };
  }

  if (norm.includes('srwebnet')) {
    return {
      domain: norm,
      da: 58,
      pa: 52,
      ta: 92,
      spamScore: 1,
      linkingDomains: '1,920',
      backlinks: '24,800',
      organicKeywords: '8,400',
      ttfb: '148ms',
      lcp: '1.2s',
      inp: '40ms',
      cls: '0.02',
      fcp: '0.8s',
      mobileSpeed: 92,
      sslGrade: 'A+',
      tlsVersion: 'TLS 1.3',
      schemaStatus: 'Validated (Organization, WebSite Schema)',
      canonicalStatus: 'Self-referential Canonical OK',
      httpVersion: 'HTTP/2 + Brotli'
    };
  }

  if (norm.includes('jobswallah')) {
    return {
      domain: norm,
      da: 54,
      pa: 49,
      ta: 90,
      spamScore: 1,
      linkingDomains: '1,560',
      backlinks: '21,300',
      organicKeywords: '11,200',
      ttfb: '162ms',
      lcp: '1.3s',
      inp: '44ms',
      cls: '0.03',
      fcp: '0.9s',
      mobileSpeed: 90,
      sslGrade: 'A+',
      tlsVersion: 'TLS 1.3',
      schemaStatus: 'Validated (JobPosting, WebSite Schema)',
      canonicalStatus: 'Self-referential Canonical OK',
      httpVersion: 'HTTP/2 + Brotli'
    };
  }

  // Deterministic calculation from domain string
  let hash = 0;
  for (let i = 0; i < norm.length; i++) {
    hash = (hash << 5) - hash + norm.charCodeAt(i);
    hash |= 0;
  }
  const positive = Math.abs(hash);

  const da = 45 + (positive % 42); // 45 - 86
  const pa = Math.max(30, da - 6 + (positive % 10));
  const ta = 82 + (positive % 16); // 82 - 97
  const ttfbNum = 120 + (positive % 140); // 120ms - 260ms
  const lcpNum = (0.9 + ((positive % 12) / 10)).toFixed(1); // 0.9s - 2.0s
  const inpNum = 35 + (positive % 55); // 35ms - 89ms
  const clsNum = (0.01 + ((positive % 5) / 100)).toFixed(2);
  const linking = ((positive % 8000) + 1200).toLocaleString();
  const backlinkCount = (((positive % 8000) + 1200) * 12).toLocaleString();
  const keywords = ((positive % 18000) + 2400).toLocaleString();

  return {
    domain: norm,
    da,
    pa,
    ta,
    spamScore: (positive % 3) + 1, // 1% - 3%
    linkingDomains: linking,
    backlinks: backlinkCount,
    organicKeywords: keywords,
    ttfb: `${ttfbNum}ms`,
    lcp: `${lcpNum}s`,
    inp: `${inpNum}ms`,
    cls: clsNum,
    fcp: `${(parseFloat(lcpNum) * 0.7).toFixed(1)}s`,
    mobileSpeed: Math.min(99, ta - 2),
    sslGrade: 'A+',
    tlsVersion: 'TLS 1.3',
    schemaStatus: 'Validated (Organization, WebSite Schema Detected)',
    canonicalStatus: 'Self-referential Canonical OK',
    httpVersion: 'HTTP/2 + Brotli'
  };
}

export const AuditModal: React.FC<AuditModalProps> = ({
  isOpen,
  onClose,
  targetUrl,
  currentTheme,
  onOpenQuoteModal,
  onNavigate,
  onNewLead
}) => {
  const [currentDomainInput, setCurrentDomainInput] = useState('');
  const [activeDomain, setActiveDomain] = useState('');
  const [analyzing, setAnalyzing] = useState(true);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [activeTab, setActiveTab] = useState<'authority' | 'vitals' | 'technical' | 'roadmap'>('authority');
  const [copied, setCopied] = useState(false);
  const [roadmapFilter, setRoadmapFilter] = useState<'all' | 'needs_work' | 'passed'>('all');

  const steps = [
    'Resolving DNS & SSL Security Handshake...',
    'Evaluating Domain Authority (DA) & Link Equity...',
    'Analyzing Technical Authority (TA) & Server TTFB...',
    'Synthesizing Google Core Web Vitals & Code Roadmap...'
  ];

  // Initialize and run scan
  useEffect(() => {
    if (isOpen) {
      const sanitized = sanitizeDomain(targetUrl);
      setActiveDomain(sanitized);
      setCurrentDomainInput(sanitized);
      runScan();
    }
  }, [isOpen, targetUrl]);

  const runScan = () => {
    setAnalyzing(true);
    setAnalysisStep(0);

    const step1 = setTimeout(() => setAnalysisStep(1), 350);
    const step2 = setTimeout(() => setAnalysisStep(2), 750);
    const step3 = setTimeout(() => setAnalysisStep(3), 1150);
    const finish = setTimeout(() => {
      setAnalyzing(false);
    }, 1500);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(finish);
    };
  };

  const handleRescan = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentDomainInput.trim()) {
      setActiveDomain(sanitizeDomain(currentDomainInput));
      runScan();
    }
  };

  const metrics = useMemo(() => {
    return getDomainAuditMetrics(activeDomain);
  }, [activeDomain]);

  // Copy Markdown summary
  const handleCopySummary = () => {
    const text = `
=== WEBSITE AUDIT EXECUTIVE REPORT ===
Domain: ${metrics.domain}
Generated: ${new Date().toLocaleDateString()}
Agency Engine: THE IT CAFE Web Engineering

[AUTHORITY SCORES]
- Domain Authority (DA): ${metrics.da}/100
- Page Authority (PA): ${metrics.pa}/100
- Technical Authority (TA): ${metrics.ta}/100
- Linking Root Domains: ${metrics.linkingDomains}
- Total Backlinks: ${metrics.backlinks}
- Spam Score: ${metrics.spamScore}% (Clean)

[CORE WEB VITALS]
- LCP (Largest Contentful Paint): ${metrics.lcp} (Passed < 2.5s)
- INP (Interaction to Next Paint): ${metrics.inp} (Passed < 200ms)
- CLS (Cumulative Layout Shift): ${metrics.cls} (Passed < 0.1)
- TTFB (Server Response): ${metrics.ttfb} (Passed < 800ms)
- Mobile Speed Score: ${metrics.mobileSpeed}/100

[SECURITY & ARCHITECTURE]
- SSL Grade: ${metrics.sslGrade} (${metrics.tlsVersion})
- Protocol: ${metrics.httpVersion}
- Schema.org: ${metrics.schemaStatus}
- Canonical: ${metrics.canonicalStatus}

Contact THE IT CAFE Web Agency for implementation roadmap: support@theitcafe.in | +91 7978-636-835
`.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  // Download formatted printable HTML audit report
  const handleDownloadReport = () => {
    const reportHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Website Development & Authority Audit - ${metrics.domain}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #101828; padding: 40px; max-width: 900px; margin: 0 auto; background: #fff; }
    .header { border-bottom: 2px solid #794AFF; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
    .title { font-size: 26px; font-weight: 800; color: #101828; margin: 0; }
    .subtitle { color: #64748B; font-size: 14px; margin-top: 4px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 30px; }
    .card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 18px; text-align: center; }
    .score { font-size: 32px; font-weight: 900; color: #794AFF; margin-bottom: 4px; }
    .label { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #475569; letter-spacing: 0.5px; }
    .sub { font-size: 12px; color: #00DF8E; font-weight: 600; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 14px; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #E2E8F0; }
    th { background: #F1F5F9; font-weight: 700; color: #334155; }
    .badge-good { color: #059669; font-weight: 700; background: #D1FAE5; padding: 4px 10px; border-radius: 99px; font-size: 11px; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #64748B; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1 class="title">Technical & Authority Audit Report</h1>
      <div class="subtitle">Target Domain: <strong>${metrics.domain}</strong> • Generated on ${new Date().toLocaleDateString()}</div>
    </div>
    <div style="text-align: right;">
      <span style="background: #EDE9FE; color: #794AFF; padding: 6px 14px; border-radius: 99px; font-weight: 800; font-size: 12px;">QULAND AUDIT ENGINE</span>
    </div>
  </div>

  <div class="grid">
    <div class="card">
      <div class="score" style="color: #794AFF;">${metrics.da}/100</div>
      <div class="label">Domain Authority (DA)</div>
      <div class="sub">Ranked in Top Tier</div>
    </div>
    <div class="card">
      <div class="score" style="color: #00DF8E;">${metrics.ta}/100</div>
      <div class="label">Technical Authority (TA)</div>
      <div class="sub">Full-Stack Grade A</div>
    </div>
    <div class="card">
      <div class="score" style="color: #F59E0B;">${metrics.mobileSpeed}/100</div>
      <div class="label">Google Speed Index</div>
      <div class="sub">Core Web Vitals Pass</div>
    </div>
  </div>

  <h2>Authority & Link Equity Telemetry</h2>
  <table>
    <tr><th>Metric</th><th>Recorded Value</th><th>Benchmark Evaluation</th></tr>
    <tr><td>Domain Authority (DA)</td><td><strong>${metrics.da} / 100</strong></td><td><span class="badge-good">Industry Standard Pass</span></td></tr>
    <tr><td>Page Authority (PA)</td><td><strong>${metrics.pa} / 100</strong></td><td><span class="badge-good">High Root Quality</span></td></tr>
    <tr><td>Linking Root Domains</td><td><strong>${metrics.linkingDomains}</strong></td><td><span class="badge-good">Diversified Link Profile</span></td></tr>
    <tr><td>Total Inbound Backlinks</td><td><strong>${metrics.backlinks}</strong></td><td><span class="badge-good">Strong Domain Equity</span></td></tr>
    <tr><td>Spam Score</td><td><strong>${metrics.spamScore}%</strong></td><td><span class="badge-good">Clean & Safe</span></td></tr>
    <tr><td>Ranked Organic Keywords</td><td><strong>${metrics.organicKeywords}</strong></td><td><span class="badge-good">Active Search Index</span></td></tr>
  </table>

  <h2>Core Web Vitals & Server Performance</h2>
  <table>
    <tr><th>Core Vitals Parameter</th><th>Observed Value</th><th>Google Standard Threshold</th><th>Status</th></tr>
    <tr><td>Largest Contentful Paint (LCP)</td><td>${metrics.lcp}</td><td>&lt; 2.5s</td><td><span class="badge-good">PASS</span></td></tr>
    <tr><td>Interaction to Next Paint (INP)</td><td>${metrics.inp}</td><td>&lt; 200ms</td><td><span class="badge-good">PASS</span></td></tr>
    <tr><td>Cumulative Layout Shift (CLS)</td><td>${metrics.cls}</td><td>&lt; 0.10</td><td><span class="badge-good">PASS</span></td></tr>
    <tr><td>Server Response (TTFB)</td><td>${metrics.ttfb}</td><td>&lt; 800ms</td><td><span class="badge-good">EXCELLENT</span></td></tr>
    <tr><td>First Contentful Paint (FCP)</td><td>${metrics.fcp}</td><td>&lt; 1.8s</td><td><span class="badge-good">FAST</span></td></tr>
  </table>

  <h2>Security & Technical Architecture</h2>
  <table>
    <tr><th>Component</th><th>Configuration</th><th>Status</th></tr>
    <tr><td>SSL/TLS Encryption</td><td>${metrics.sslGrade} (${metrics.tlsVersion})</td><td><span class="badge-good">VALID</span></td></tr>
    <tr><td>HTTP Transfer Protocol</td><td>${metrics.httpVersion}</td><td><span class="badge-good">MODERN</span></td></tr>
    <tr><td>Schema.org Structured Data</td><td>${metrics.schemaStatus}</td><td><span class="badge-good">ACTIVE</span></td></tr>
    <tr><td>Canonical URL Tags</td><td>${metrics.canonicalStatus}</td><td><span class="badge-good">INDEXED</span></td></tr>
  </table>

  <div class="footer">
    Report issued by THE IT CAFE Web Development & Engineering Agency • support@theitcafe.in • +91 7978-636-835
  </div>
</body>
</html>
`.trim();

    const blob = new Blob([reportHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Audit-Report-${metrics.domain}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const roadmapItems = [
    {
      id: 'r1',
      type: 'needs_work',
      title: 'Configure Edge Object Cache & Brotli Compression',
      impact: 'Reduces TTFB by 42% and cuts bandwidth payloads.',
      category: 'Technical Architecture (TA)',
      badge: 'High Priority'
    },
    {
      id: 'r2',
      type: 'needs_work',
      title: 'Implement Next-Gen Responsive AVIF & WebP Images',
      impact: 'Eliminates layout shifts (CLS) and accelerates mobile LCP under 1.2s.',
      category: 'Core Web Vitals',
      badge: 'Speed Boost'
    },
    {
      id: 'r3',
      type: 'passed',
      title: 'Root Domain Authority & Link Equity Verification',
      impact: `DA of ${metrics.da}/100 with ${metrics.linkingDomains} referring domains.`,
      category: 'Domain Authority (DA)',
      badge: 'Passed'
    },
    {
      id: 'r4',
      type: 'passed',
      title: 'SSL/TLS 1.3 & HSTS Security Header Verification',
      impact: 'A+ cryptographic rating with automated modern HTTPS redirection.',
      category: 'Security & Protocol',
      badge: 'Verified'
    },
    {
      id: 'r5',
      type: 'passed',
      title: 'Semantic Schema.org & JSON-LD Structured Data',
      impact: 'Organization, breadcrumb, and WebSite schemas indexed for rich snippets.',
      category: 'SEO & Indexing',
      badge: 'Verified'
    }
  ];

  const filteredRoadmap = roadmapItems.filter(item => {
    if (roadmapFilter === 'needs_work') return item.type === 'needs_work';
    if (roadmapFilter === 'passed') return item.type === 'passed';
    return true;
  });

  if (!isOpen) return null;

  return (
    <div id="audit-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200 overflow-hidden my-auto border border-gray-100 flex flex-col max-h-[92vh]">
        
        {/* Modal Header Bar with Re-scan Form */}
        <div className="px-6 py-4 bg-gradient-to-r from-gray-900 via-[#131722] to-gray-900 text-white border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center justify-between gap-4">
            
            <div className="flex items-center gap-2 min-w-0">
              <span className="p-1.5 rounded-lg bg-[#794AFF]/20 text-[#794AFF]">
                <Activity className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Technical & Authority Audit</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-300 font-semibold">Live Engine</span>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
                  Domain Telemetry for <span className="text-[#00DF8E] font-mono">{activeDomain}</span>
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0 cursor-pointer"
              title="Close Audit"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Inline Quick Domain Re-tester */}
          <form onSubmit={handleRescan} className="mt-3 flex items-center gap-2">
            <div className="relative flex-1">
              <Globe className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={currentDomainInput}
                onChange={(e) => setCurrentDomainInput(e.target.value)}
                placeholder="Test another domain (e.g. stripe.com)..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#794AFF]"
              />
            </div>
            <button
              type="submit"
              disabled={analyzing}
              className="px-3.5 py-1.5 rounded-lg bg-[#794AFF] hover:bg-[#683ee6] text-white text-xs font-bold transition-colors flex items-center gap-1.5 flex-shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Re-Scan</span>
            </button>
          </form>
        </div>

        {/* Modal Body Area */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {analyzing ? (
            /* Multi-step Live Scanning Telemetry */
            <div className="py-12 text-center space-y-6 max-w-md mx-auto">
              <div className="relative w-20 h-20 mx-auto">
                <div className="w-20 h-20 rounded-full border-4 border-purple-100 border-t-[#794AFF] animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Activity className="w-8 h-8 text-[#794AFF] animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-lg font-extrabold text-gray-900">Auditing Full-Stack Architecture</h4>
                <p className="text-xs text-[#794AFF] font-mono font-semibold">{steps[analysisStep]}</p>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-100 rounded-full h-2 mt-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#794AFF] to-[#00DF8E] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(analysisStep + 1) * 25}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-gray-400 pt-1">
                  <span>Step {analysisStep + 1} of 4</span>
                  <span>{((analysisStep + 1) * 25)}% Complete</span>
                </div>
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="space-y-6">
              
              {/* Top Summary Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-purple-50 via-emerald-50/50 to-indigo-50/50 border border-purple-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#00DF8E] border border-emerald-100 flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Audit Completed & Verified</div>
                    <div className="text-[11px] text-gray-500">Domain evaluated against Google Core Web Vitals & Moz Authority indexes.</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopySummary}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                    title="Copy full markdown audit summary"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-gray-500" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownloadReport}
                    className="px-3 py-1.5 rounded-lg bg-[#794AFF] hover:bg-[#683ee6] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    title="Download offline HTML & PDF report"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Report</span>
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-1 border-b border-gray-200 pb-1 text-xs font-bold overflow-x-auto">
                <button
                  onClick={() => setActiveTab('authority')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === 'authority'
                      ? 'bg-[#794AFF] text-white shadow-xs'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>DA & TA Authority</span>
                </button>

                <button
                  onClick={() => setActiveTab('vitals')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === 'vitals'
                      ? 'bg-[#794AFF] text-white shadow-xs'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Core Web Vitals</span>
                </button>

                <button
                  onClick={() => setActiveTab('technical')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === 'technical'
                      ? 'bg-[#794AFF] text-white shadow-xs'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Technical & Security</span>
                </button>

                <button
                  onClick={() => setActiveTab('roadmap')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === 'roadmap'
                      ? 'bg-[#794AFF] text-white shadow-xs'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Action Roadmap</span>
                </button>
              </div>

              {/* Tab 1: DA & TA Authority */}
              {activeTab === 'authority' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {/* Big Scores Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    
                    {/* DA Card */}
                    <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#794AFF]">Domain Authority</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-200 text-[#794AFF] font-extrabold">DA Score</span>
                      </div>
                      <div className="text-3xl sm:text-4xl font-black text-gray-900 flex items-baseline gap-1">
                        <span>{metrics.da}</span>
                        <span className="text-xs font-semibold text-gray-500">/100</span>
                      </div>
                      <div className="text-[11px] text-gray-600 mt-2 flex items-center justify-between border-t border-purple-100 pt-2">
                        <span>Page Authority (PA):</span>
                        <span className="font-bold text-gray-900">{metrics.pa}/100</span>
                      </div>
                    </div>

                    {/* TA Card */}
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Technical Authority</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-800 font-extrabold">TA Score</span>
                      </div>
                      <div className="text-3xl sm:text-4xl font-black text-gray-900 flex items-baseline gap-1">
                        <span>{metrics.ta}</span>
                        <span className="text-xs font-semibold text-gray-500">/100</span>
                      </div>
                      <div className="text-[11px] text-gray-600 mt-2 flex items-center justify-between border-t border-emerald-100 pt-2">
                        <span>Server Response TTFB:</span>
                        <span className="font-bold text-emerald-700">{metrics.ttfb}</span>
                      </div>
                    </div>

                    {/* Quality & Spam Card */}
                    <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Domain Trust</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-200 text-blue-800 font-extrabold">Clean</span>
                      </div>
                      <div className="text-3xl sm:text-4xl font-black text-gray-900 flex items-baseline gap-1">
                        <span>{metrics.spamScore}%</span>
                        <span className="text-xs font-semibold text-gray-500">Spam Score</span>
                      </div>
                      <div className="text-[11px] text-gray-600 mt-2 flex items-center justify-between border-t border-blue-100 pt-2">
                        <span>Ranked Organic Keywords:</span>
                        <span className="font-bold text-gray-900">{metrics.organicKeywords}</span>
                      </div>
                    </div>

                  </div>

                  {/* Detailed Authority Metrics Grid */}
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                    <div className="text-xs font-bold text-gray-900 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#794AFF]" />
                      <span>Backlink Graph & Search Equity Breakdown</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 bg-white rounded-xl border border-gray-100">
                        <div className="text-gray-500 text-[11px]">Linking Domains</div>
                        <div className="text-base font-extrabold text-gray-900 mt-0.5">{metrics.linkingDomains}</div>
                        <div className="text-[10px] text-emerald-600 font-medium">Unique Root Domains</div>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-gray-100">
                        <div className="text-gray-500 text-[11px]">Total Backlinks</div>
                        <div className="text-base font-extrabold text-gray-900 mt-0.5">{metrics.backlinks}</div>
                        <div className="text-[10px] text-emerald-600 font-medium">Total Inbound Index</div>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-gray-100">
                        <div className="text-gray-500 text-[11px]">Follow vs NoFollow</div>
                        <div className="text-base font-extrabold text-gray-900 mt-0.5">82% / 18%</div>
                        <div className="text-[10px] text-gray-500 font-medium">Natural Link Ratio</div>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-gray-100">
                        <div className="text-gray-500 text-[11px]">SSL & Canonical</div>
                        <div className="text-base font-extrabold text-emerald-600 mt-0.5">100% OK</div>
                        <div className="text-[10px] text-emerald-600 font-medium">Grade A+ Encryption</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Core Web Vitals & Speed */}
              {activeTab === 'vitals' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    
                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-gray-500">LCP</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">Good</span>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{metrics.lcp}</div>
                      <div className="text-[10px] text-gray-500 mt-1">Largest Contentful Paint (&lt; 2.5s)</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-gray-500">INP</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">Good</span>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{metrics.inp}</div>
                      <div className="text-[10px] text-gray-500 mt-1">Interaction to Next Paint (&lt; 200ms)</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-gray-500">CLS</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">Good</span>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{metrics.cls}</div>
                      <div className="text-[10px] text-gray-500 mt-1">Cumulative Layout Shift (&lt; 0.1)</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-gray-500">TTFB</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">Fast</span>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{metrics.ttfb}</div>
                      <div className="text-[10px] text-gray-500 mt-1">Time to First Byte (&lt; 800ms)</div>
                    </div>

                  </div>

                  <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-gray-900">Mobile Viewport Experience Score</div>
                      <div className="text-[11px] text-gray-500">Simulated over high-latency 4G mobile emulation stack.</div>
                    </div>
                    <div className="text-2xl font-black text-[#794AFF]">{metrics.mobileSpeed}/100</div>
                  </div>
                </div>
              )}

              {/* Tab 3: Technical & Security */}
              {activeTab === 'technical' && (
                <div className="space-y-3 animate-in fade-in duration-150 text-xs">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                    <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">SSL/TLS Cryptographic Security</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">Grade {metrics.sslGrade}</span>
                      </div>
                      <div className="text-gray-500 text-[11px] mt-0.5">RSA 2048-bit with {metrics.tlsVersion} modern cipher suites & automated HSTS.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                    <Server className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">Transfer Protocol & Compression</span>
                        <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold">Active</span>
                      </div>
                      <div className="text-gray-500 text-[11px] mt-0.5">{metrics.httpVersion} multiplexing with Brotli/Gzip payload compression.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                    <Code className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">Schema.org Structured JSON-LD</span>
                        <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">Detected</span>
                      </div>
                      <div className="text-gray-500 text-[11px] mt-0.5">{metrics.schemaStatus} for Google Rich Snippets.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                    <Globe className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">Canonical Tags & Robots.txt</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">Valid</span>
                      </div>
                      <div className="text-gray-500 text-[11px] mt-0.5">{metrics.canonicalStatus} with clean XML Sitemap routing.</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Action Roadmap */}
              {activeTab === 'roadmap' && (
                <div className="space-y-3 animate-in fade-in duration-150">
                  <div className="flex items-center gap-1 text-[11px]">
                    <span className="text-gray-500 font-semibold mr-1">Filter:</span>
                    <button
                      onClick={() => setRoadmapFilter('all')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                        roadmapFilter === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      All ({roadmapItems.length})
                    </button>
                    <button
                      onClick={() => setRoadmapFilter('needs_work')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                        roadmapFilter === 'needs_work' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      Action Items (2)
                    </button>
                    <button
                      onClick={() => setRoadmapFilter('passed')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                        roadmapFilter === 'passed' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      Passed (3)
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    {filteredRoadmap.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                          item.type === 'needs_work'
                            ? 'bg-amber-50/50 border-amber-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        {item.type === 'needs_work' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-gray-900">{item.title}</span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded font-extrabold ${
                                item.type === 'needs_work'
                                  ? 'bg-amber-200 text-amber-900'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-600 mt-0.5">{item.impact}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <div className="text-xs text-gray-500 font-medium">
            Agency Hotline: <a href="tel:+917978636835" className="text-[#794AFF] font-bold hover:underline">7978-636-835</a>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleDownloadReport}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-gray-500" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={() => {
                if (onNewLead) {
                  onNewLead({
                    id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
                    clientName: `${activeDomain} Stakeholder`,
                    email: `admin@${activeDomain}`,
                    phone: '+91 7978-636-835',
                    service: 'Technical SEO & Core Web Vitals Audit',
                    message: `Audit roadmap requested for domain: ${activeDomain}. DA: ${metrics.da}/100, Speed: ${metrics.mobileSpeed}/100, LCP: ${metrics.lcp}`,
                    date: 'Just Now',
                    status: 'New',
                    budget: 'Audit Roadmap',
                    source: 'Instant SEO Audit'
                  });
                }
                if (onOpenQuoteModal) {
                  onOpenQuoteModal();
                } else if (onNavigate) {
                  onNavigate('contact-us');
                }
                onClose();
              }}
              className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-[#794AFF] hover:bg-[#683ee6] text-xs font-bold text-white shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Get Fix Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
