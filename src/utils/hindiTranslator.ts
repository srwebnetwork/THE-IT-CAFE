// React-safe, full-site English <-> Hindi live translation engine.
// Updates Text.nodeValue and placeholder attributes in-place without adding/removing DOM nodes
// so React's Fiber reconciliation stays 100% intact.

const CACHE_STORAGE_KEY = 'theitcafe_hi_translation_cache_v1';
const MAX_CACHE_ENTRIES = 1500;
const BATCH_SEPARATOR = '\n⟦S⟧\n';

// High-accuracy instant Hindi dictionary for core UI, navigation, hero, sections, shop, forms & footer
const BUILTIN_HINDI_DICTIONARY: Record<string, string> = {
  // Topbar & Navigation
  'Home': 'होम',
  'About Us': 'हमारे बारे में',
  'About': 'हमारे बारे में',
  'Services': 'सेवाएं',
  'Service': 'सेवा',
  'Pages': 'पेज',
  'Portfolio': 'पोर्टफोलियो',
  'Pricing': 'मूल्य निर्धारण',
  'Pricing Plan': 'मूल्य योजना',
  'Meet Our Team': 'हमारी टीम से मिलें',
  'Our Team': 'हमारी टीम',
  'Team': 'टीम',
  'Teams': 'टीम',
  'Shop': 'दुकान',
  'Digital Store': 'डिजिटल स्टोर',
  'Blogs': 'ब्लॉग',
  'Blog': 'ब्लॉग',
  'Contact': 'संपर्क करें',
  'Contact Us': 'संपर्क करें',
  'Live Chat': 'लाइव चैट',
  'Admin Login': 'एडमिन लॉगिन',
  'Admin CMS': 'एडमिन सीएमएस',
  'Get a Quote': 'कोटेशन लें',
  'Get Quote': 'कोटेशन लें',
  'Custom Quote': 'कस्टम कोटेशन',
  'Request Custom Quote': 'कस्टम कोटेशन का अनुरोध करें',
  'Sign In': 'लॉग इन',
  'Sign Up': 'साइन अप',
  'Account': 'खाता',
  'Cart': 'कार्ट',
  'View Cart': 'कार्ट देखें',
  'Wishlist': 'पसंदीदा',
  'Search': 'खोजें',
  'Search...': 'खोजें...',
  'Search products...': 'उत्पाद खोजें...',
  "FAQ's": 'अक्सर पूछे जाने वाले प्रश्न',
  'FAQs': 'अक्सर पूछे जाने वाले प्रश्न',
  'Terms & Conditions': 'नियम और शर्तें',
  'Privacy Policy': 'गोपनीयता नीति',
  'Email :': 'ईमेल :',
  'Call :': 'कॉल :',
  'Copied!': 'कॉपी किया गया!',
  'WhatsApp Us': 'व्हाट्सएप करें',

  // Hero & Core Agency Copy
  'We’re Modern & effective web development agency': 'हम आधुनिक और प्रभावी वेब डेवलपमेंट एजेंसी हैं',
  "We're Modern & effective web development agency": 'हम आधुनिक और प्रभावी वेब डेवलपमेंट एजेंसी हैं',
  'Here, We craft custom web platforms & leverage modern engineering stacks to propel brands towards exponential growth.': 'यहाँ हम कस्टम वेब प्लेटफॉर्म तैयार करते हैं और ब्रांड को तेज़ी से आगे बढ़ाने के लिए आधुनिक इंजीनियरिंग तकनीक का उपयोग करते हैं।',
  'Explore Services': 'सेवाएं देखें',
  'Start a Project': 'प्रोजेक्ट शुरू करें',
  'Get Started': 'शुरू करें',
  'Learn More': 'और जानें',
  'Read More': 'और पढ़ें',
  'View All': 'सभी देखें',
  'View All Services': 'सभी सेवाएं देखें',
  'View All Posts': 'सभी पोस्ट देखें',
  'Explore All': 'सभी देखें',
  'Free SEO Audit': 'मुफ्त एसईओ ऑडिट',
  'Run Free Audit': 'मुफ्त ऑडिट चलाएं',
  'Analyze Now': 'अभी विश्लेषण करें',
  'Book Consultation': 'परामर्श बुक करें',
  'Schedule a Call': 'कॉल शेड्यूल करें',

  // Domain Search Section
  'CHECKER': 'जांचें',
  'Checking...': 'जांच हो रही है...',
  'Available': 'उपलब्ध है',
  'Not Available': 'उपलब्ध नहीं है',
  'Domain Available!': 'डोमेन उपलब्ध है!',
  'Already Registered': 'पहले से पंजीकृत',
  'Register Now': 'अभी पंजीकृत करें',
  'Try Another Domain': 'दूसरा डोमेन आज़माएं',
  'Inquire Now': 'अभी पूछताछ करें',

  // AI Services & Core Services
  'AI-Powered Growth': 'एआई-संचालित विकास',
  'Generative Engine Optimization (GEO)': 'जनरेटिव इंजन ऑप्टिमाइजेशन (GEO)',
  'AI-Assisted Marketing & Automation': 'एआई-सहायता प्राप्त मार्केटिंग और ऑटोमेशन',
  'Predictive Analytics & Lead Scoring': 'प्रेडिक्टिव एनालिटिक्स और लीड स्कोरिंग',
  'Our Services': 'हमारी सेवाएं',
  'What We Offer': 'हम क्या प्रदान करते हैं',
  'Web Development': 'वेब डेवलपमेंट',
  'Mobile App Development': 'मोबाइल ऐप डेवलपमेंट',
  'UI/UX Design': 'यूआई/यूएक्स डिज़ाइन',
  'Digital Marketing': 'डिजिटल मार्केटिंग',
  'SEO Optimization': 'एसईओ ऑप्टिमाइजेशन',
  'Cloud Solutions': 'क्लाउड समाधान',
  'E-Commerce Solutions': 'ई-कॉमर्स समाधान',
  'Cyber Security': 'साइबर सुरक्षा',

  // About, Process, Testimonials, CTA, Blogs
  'About Our Agency': 'हमारी एजेंसी के बारे में',
  'Working Process': 'हमारी कार्य प्रक्रिया',
  'How We Work': 'हम कैसे काम करते हैं',
  'Client Endorsements': 'ग्राहक समीक्षाएं',
  'CLIENT ENDORSEMENTS': 'ग्राहक समीक्षाएं',
  'Customer Say About Our Services': 'हमारी सेवाओं के बारे में ग्राहक क्या कहते हैं',
  'Verified Client Review': 'सत्यापित ग्राहक समीक्षा',
  'Google Business Review': 'गूगल बिजनेस समीक्षा',
  'Latest News & Blogs': 'ताज़ा समाचार और ब्लॉग',
  'From Our Blog': 'हमारे ब्लॉग से',
  'Ready to Grow Your Business?': 'क्या आप अपने व्यवसाय को बढ़ाने के लिए तैयार हैं?',

  // Shop Page
  'All': 'सभी',
  'Digital Assets': 'डिजिटल एसेट्स',
  'Marketing Tools': 'मार्केटिंग टूल्स',
  'E-Books & Guides': 'ई-बुक्स और गाइड्स',
  'DevOps & Cloud': 'डेवऑप्स और क्लाउड',
  'Code Templates': 'कोड टेम्पलेट्स',
  'Social Media': 'सोशल मीडिया',
  'Add to Cart': 'कार्ट में जोड़ें',
  'Added to Cart': 'कार्ट में जोड़ा गया',
  'Best Seller': 'बेस्ट सेलर',
  'Popular': 'लोकप्रिय',
  'Hot': 'ट्रेंडिंग',
  'Digital Kits': 'डिजिटल किट्स',
  'Categories': 'श्रेणियां',
  'Avg Rating': 'औसत रेटिंग',
  'Reset Filters': 'फ़िल्टर रीसेट करें',
  'No matching products found': 'कोई मिलता-जुलता उत्पाद नहीं मिला',
  'Production-ready UI kits, SEO toolkits, marketing playbooks, and cloud automation templates crafted for modern digital teams.': 'आधुनिक डिजिटल टीमों के लिए तैयार यूआई किट, एसईओ टूलकिट, मार्केटिंग प्लेबुक और क्लाउड ऑटोमेशन टेम्पलेट्स।',

  // Forms, Modals & Footer
  'Full Name': 'पूरा नाम',
  'Your Name': 'आपका नाम',
  'Email Address': 'ईमेल पता',
  'Contact Number': 'संपर्क नंबर',
  'Phone Number': 'फ़ोन नंबर',
  'Company Name': 'कंपनी का नाम',
  'Select Service': 'सेवा चुनें',
  'Project Budget': 'प्रोजेक्ट बजट',
  'Project Details': 'प्रोजेक्ट विवरण',
  'Message': 'संदेश',
  'Send Message': 'संदेश भेजें',
  'Submit Request': 'अनुरोध सबमिट करें',
  'Close': 'बंद करें',
  'Cancel': 'रद्द करें',
  'Quick Links': 'त्वरित लिंक',
  'Our Company': 'हमारी कंपनी',
  'Contact Info': 'संपर्क जानकारी',
  'Newsletter': 'न्यूज़लेटर',
  'Subscribe': 'सब्सक्राइब करें',
  'All Rights Reserved': 'सर्वाधिकार सुरक्षित',
  '© 2026 All Rights Reserved :-': '© 2026 सर्वाधिकार सुरक्षित :-',
  'Checkout': 'चेकआउट',
  'Proceed to Checkout': 'चेकआउट के लिए आगे बढ़ें',
  'Continue Shopping': 'खरीदारी जारी रखें'
};

// Lowercase normalized dictionary for case-insensitive instant matches
const NORMALIZED_DICTIONARY = new Map<string, string>();
for (const [en, hi] of Object.entries(BUILTIN_HINDI_DICTIONARY)) {
  NORMALIZED_DICTIONARY.set(en.trim().toLowerCase(), hi);
}

// Brand / protected strings that must stay in original form
const PROTECTED_EXACT = new Set([
  'the it cafe',
  'sr web network',
  'srwebnet',
  'quland',
  'tawk.to',
  'whatsapp',
  'google',
  'english',
  'hindi',
  'english (en)',
  'hindi (हिंदी)',
  'en',
  'hi',
  'usd',
  'inr',
  '.com',
  '.in',
  '.net',
  '.info',
  '.org',
  '.io',
  '.co'
]);

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'SVG',
  'PATH',
  'CODE',
  'PRE',
  'TEXTAREA',
  'IFRAME',
  'CANVAS'
]);

// Tracking state for lossless restoration back to English
const originalTextMap = new WeakMap<Text, string>();
const lastAppliedTextMap = new WeakMap<Text, string>();
const trackedTextNodes = new Set<Text>();

const originalPlaceholderMap = new WeakMap<HTMLElement, string>();
const lastAppliedPlaceholderMap = new WeakMap<HTMLElement, string>();
const trackedPlaceholderEls = new Set<HTMLElement>();

// Runtime + persistent cache
let runtimeCache: Map<string, string> | null = null;
let cacheSaveTimer: number | null = null;

// Active translation session & observer state
let activeLanguage: 'en' | 'hi' = 'en';
let activeSessionId = 0;
let domObserver: MutationObserver | null = null;
let pendingTimer: number | null = null;
let isApplyingMutations = false;

const pendingTextNodes = new Map<string, Set<Text>>();
const pendingPlaceholders = new Map<string, Set<HTMLElement>>();
const inflightTextWaiters = new Map<string, Set<Text>>();
const inflightPlaceholderWaiters = new Map<string, Set<HTMLElement>>();

function loadCache(): Map<string, string> {
  if (runtimeCache) return runtimeCache;
  runtimeCache = new Map<string, string>();
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof k === 'string' && typeof v === 'string' && v.trim()) {
          runtimeCache.set(k, v);
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return runtimeCache;
}

function scheduleCacheSave() {
  if (cacheSaveTimer !== null) return;
  cacheSaveTimer = window.setTimeout(() => {
    cacheSaveTimer = null;
    if (!runtimeCache) return;
    try {
      // Keep most recent entries within limit
      const entries = Array.from(runtimeCache.entries());
      const trimmed = entries.length > MAX_CACHE_ENTRIES
        ? entries.slice(entries.length - MAX_CACHE_ENTRIES)
        : entries;
      const obj: Record<string, string> = {};
      for (const [k, v] of trimmed) {
        obj[k] = v;
      }
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(obj));
    } catch {
      // Ignore quota errors
    }
  }, 800);
}

function getCachedTranslation(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  // 1. Exact built-in match
  if (BUILTIN_HINDI_DICTIONARY[trimmed]) {
    return BUILTIN_HINDI_DICTIONARY[trimmed];
  }

  // 2. Case-insensitive built-in match
  const lower = trimmed.toLowerCase();
  const normalizedMatch = NORMALIZED_DICTIONARY.get(lower);
  if (normalizedMatch) {
    return normalizedMatch;
  }

  // 3. Persistent runtime cache
  const cache = loadCache();
  return cache.get(trimmed) ?? null;
}

function setCachedTranslation(source: string, translated: string) {
  const cleanSrc = source.trim();
  const cleanDst = translated.trim();
  if (!cleanSrc || !cleanDst) return;
  const cache = loadCache();
  cache.set(cleanSrc, cleanDst);
  scheduleCacheSave();
}

function shouldSkipText(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length < 2) return true;

  // Already contains Devanagari characters
  if (/[\u0900-\u097F]/.test(trimmed)) return true;

  // Must contain at least two Latin letters to be translatable English
  const latinLetters = trimmed.match(/[A-Za-z]/g);
  if (!latinLetters || latinLetters.length < 2) return true;

  const lower = trimmed.toLowerCase();
  if (PROTECTED_EXACT.has(lower)) return true;

  // Skip emails, URLs, pure domain names, or phone-like tokens
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  if (/^(https?:\/\/|www\.)\S+$/i.test(trimmed)) return true;
  if (/^[a-z0-9-]+(\.[a-z]{2,})+$/i.test(trimmed)) return true;
  if (/^[+\d\s\-()/.₹$%,:;]+$/.test(trimmed)) return true;

  return false;
}

function isInsideSkippedElement(node: Node | null): boolean {
  let current: Node | null = node;
  while (current) {
    if (current.nodeType === Node.ELEMENT_NODE) {
      const el = current as HTMLElement;
      if (SKIP_TAGS.has(el.tagName)) return true;
      if (el.getAttribute('data-no-translate') === 'true') return true;
      if (el.getAttribute('translate') === 'no') return true;
      if (el.isContentEditable) return true;
    }
    current = current.parentNode;
  }
  return false;
}

function preserveEdgeWhitespace(original: string, translatedCore: string): string {
  const leading = original.match(/^\s*/)?.[0] ?? '';
  const trailing = original.match(/\s*$/)?.[0] ?? '';
  return `${leading}${translatedCore}${trailing}`;
}

function applyTextNodeTranslation(node: Text, translatedCore: string) {
  if (!node.isConnected) return;
  const orig = originalTextMap.get(node);
  if (orig === undefined) return;
  const formatted = preserveEdgeWhitespace(orig, translatedCore);
  if (node.nodeValue !== formatted) {
    isApplyingMutations = true;
    node.nodeValue = formatted;
    lastAppliedTextMap.set(node, formatted);
    isApplyingMutations = false;
  }
}

function applyPlaceholderTranslation(el: HTMLElement, translatedCore: string) {
  if (!el.isConnected) return;
  const current = el.getAttribute('placeholder');
  if (current !== translatedCore) {
    isApplyingMutations = true;
    el.setAttribute('placeholder', translatedCore);
    lastAppliedPlaceholderMap.set(el, translatedCore);
    isApplyingMutations = false;
  }
}

async function translateBatchWithGoogle(strings: string[]): Promise<Map<string, string> | null> {
  try {
    const joined = strings.join(BATCH_SEPARATOR);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(
      joined
    )}`;
    const response = await fetch(url);
    if (!response.ok) return null;

    const data = await response.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) return null;

    const fullTranslated = data[0]
      .map((part: unknown) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
      .join('');

    const parts = fullTranslated.split(/\s*⟦\s*S\s*⟧\s*/);
    if (parts.length !== strings.length) {
      // Fallback: if separator count drifted, don't misalign nodes
      return null;
    }

    const result = new Map<string, string>();
    for (let i = 0; i < strings.length; i++) {
      const translated = parts[i]?.trim();
      if (translated) {
        result.set(strings[i], translated);
      }
    }
    return result;
  } catch {
    return null;
  }
}

async function translateSingleWithMyMemory(text: string): Promise<string | null> {
  try {
    const safeQuery = text.length > 480 ? text.slice(0, 480) : text;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      safeQuery
    )}&langpair=en|hi`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    const translated = data?.responseData?.translatedText;
    if (
      typeof translated === 'string' &&
      translated.trim() &&
      !translated.toUpperCase().includes('MYMEMORY WARNING')
    ) {
      return translated.trim();
    }
    return null;
  } catch {
    return null;
  }
}

async function translateStringsViaApi(strings: string[]): Promise<Map<string, string>> {
  const results = new Map<string, string>();
  if (strings.length === 0) return results;

  // Group into batches of up to ~1,100 characters for Google Translate
  const batches: string[][] = [];
  let currentBatch: string[] = [];
  let currentLength = 0;

  for (const s of strings) {
    if (currentBatch.length >= 16 || (currentLength + s.length > 1100 && currentBatch.length > 0)) {
      batches.push(currentBatch);
      currentBatch = [];
      currentLength = 0;
    }
    currentBatch.push(s);
    currentLength += s.length + BATCH_SEPARATOR.length;
  }
  if (currentBatch.length > 0) {
    batches.push(currentBatch);
  }

  let googleBlocked = false;

  for (const batch of batches) {
    if (activeLanguage !== 'hi') break;

    let batchMap: Map<string, string> | null = null;
    if (!googleBlocked) {
      batchMap = await translateBatchWithGoogle(batch);
      if (!batchMap && batch.length > 1) {
        // Test single item or mark Google blocked for this wave
        googleBlocked = true;
      }
    }

    if (batchMap) {
      for (const [src, dst] of batchMap.entries()) {
        results.set(src, dst);
      }
    } else {
      // Fallback to MyMemory API in controlled parallel slices of 4
      for (let i = 0; i < batch.length; i += 4) {
        if (activeLanguage !== 'hi') break;
        const slice = batch.slice(i, i + 4);
        const translatedSlice = await Promise.all(
          slice.map(async (item) => {
            const dst = await translateSingleWithMyMemory(item);
            return [item, dst] as const;
          })
        );
        for (const [src, dst] of translatedSlice) {
          if (dst) {
            results.set(src, dst);
          }
        }
      }
    }
  }

  return results;
}

function flushPendingTranslations(sessionId: number) {
  if (sessionId !== activeSessionId || activeLanguage !== 'hi') return;

  const uniqueKeys: string[] = [];

  for (const [key, nodes] of pendingTextNodes.entries()) {
    const existingWaiters = inflightTextWaiters.get(key);
    if (existingWaiters) {
      for (const n of nodes) existingWaiters.add(n);
    } else {
      inflightTextWaiters.set(key, new Set(nodes));
      if (!inflightPlaceholderWaiters.has(key)) {
        uniqueKeys.push(key);
      }
    }
  }
  pendingTextNodes.clear();

  for (const [key, els] of pendingPlaceholders.entries()) {
    const existingWaiters = inflightPlaceholderWaiters.get(key);
    if (existingWaiters) {
      for (const el of els) existingWaiters.add(el);
    } else {
      inflightPlaceholderWaiters.set(key, new Set(els));
      if (!inflightTextWaiters.has(key)) {
        uniqueKeys.push(key);
      }
    }
  }
  pendingPlaceholders.clear();

  if (uniqueKeys.length === 0) return;

  void translateStringsViaApi(uniqueKeys).then((translatedMap) => {
    const isCurrentSession = sessionId === activeSessionId && activeLanguage === 'hi';

    for (const src of uniqueKeys) {
      const dst = translatedMap.get(src);
      const waitingNodes = inflightTextWaiters.get(src);
      const waitingPlaceholders = inflightPlaceholderWaiters.get(src);
      inflightTextWaiters.delete(src);
      inflightPlaceholderWaiters.delete(src);

      if (dst) {
        setCachedTranslation(src, dst);
        if (isCurrentSession) {
          if (waitingNodes) {
            for (const node of waitingNodes) {
              applyTextNodeTranslation(node, dst);
            }
          }
          if (waitingPlaceholders) {
            for (const el of waitingPlaceholders) {
              applyPlaceholderTranslation(el, dst);
            }
          }
        }
      }
    }
  });
}

function scheduleFlush(sessionId: number) {
  if (pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
  }
  pendingTimer = window.setTimeout(() => {
    pendingTimer = null;
    flushPendingTranslations(sessionId);
  }, 55);
}

function processTextNode(node: Text, sessionId: number) {
  if (!node.isConnected || isInsideSkippedElement(node.parentNode)) return;

  const currentVal = node.nodeValue ?? '';
  const lastApplied = lastAppliedTextMap.get(node);

  // If this node already shows our applied Hindi translation, skip
  if (lastApplied !== undefined && currentVal === lastApplied) {
    return;
  }

  // Record fresh English source text (supports React dynamically updating text nodes)
  const sourceVal = originalTextMap.has(node) && currentVal === lastApplied
    ? originalTextMap.get(node)!
    : currentVal;

  if (shouldSkipText(sourceVal)) return;

  originalTextMap.set(node, sourceVal);
  trackedTextNodes.add(node);

  const trimmed = sourceVal.trim();
  const cached = getCachedTranslation(trimmed);
  if (cached) {
    applyTextNodeTranslation(node, cached);
    return;
  }

  let bucket = pendingTextNodes.get(trimmed);
  if (!bucket) {
    bucket = new Set<Text>();
    pendingTextNodes.set(trimmed, bucket);
  }
  bucket.add(node);
  scheduleFlush(sessionId);
}

function processPlaceholder(el: HTMLElement, sessionId: number) {
  if (!el.isConnected || isInsideSkippedElement(el)) return;
  const placeholder = el.getAttribute('placeholder');
  if (!placeholder) return;

  const lastApplied = lastAppliedPlaceholderMap.get(el);
  if (lastApplied !== undefined && placeholder === lastApplied) return;

  if (shouldSkipText(placeholder)) return;

  originalPlaceholderMap.set(el, placeholder);
  trackedPlaceholderEls.add(el);

  const trimmed = placeholder.trim();
  const cached = getCachedTranslation(trimmed);
  if (cached) {
    applyPlaceholderTranslation(el, cached);
    return;
  }

  let bucket = pendingPlaceholders.get(trimmed);
  if (!bucket) {
    bucket = new Set<HTMLElement>();
    pendingPlaceholders.set(trimmed, bucket);
  }
  bucket.add(el);
  scheduleFlush(sessionId);
}

function walkAndTranslate(root: Node, sessionId: number) {
  if (root.nodeType === Node.TEXT_NODE) {
    processTextNode(root as Text, sessionId);
    return;
  }

  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
    return;
  }

  if (root.nodeType === Node.ELEMENT_NODE) {
    const el = root as HTMLElement;
    if (SKIP_TAGS.has(el.tagName) || el.getAttribute('data-no-translate') === 'true') {
      return;
    }
    if (el.hasAttribute('placeholder')) {
      processPlaceholder(el, sessionId);
    }
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let current: Node | null = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) {
      processTextNode(current as Text, sessionId);
    } else if (current.nodeType === Node.ELEMENT_NODE) {
      const el = current as HTMLElement;
      if (el.hasAttribute('placeholder')) {
        processPlaceholder(el, sessionId);
      }
    }
    current = walker.nextNode();
  }
}

export function applySiteLanguage(lang: 'en' | 'hi') {
  activeLanguage = lang;
  activeSessionId += 1;
  const sessionId = activeSessionId;

  if (pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  pendingTextNodes.clear();
  pendingPlaceholders.clear();
  inflightTextWaiters.clear();
  inflightPlaceholderWaiters.clear();

  if (domObserver) {
    domObserver.disconnect();
    domObserver = null;
  }

  const root = document.getElementById('root') || document.body;
  if (!root) return;

  if (lang === 'en') {
    isApplyingMutations = true;
    for (const node of Array.from(trackedTextNodes)) {
      if (node.isConnected) {
        const orig = originalTextMap.get(node);
        const lastApplied = lastAppliedTextMap.get(node);
        // Only restore if node still holds our translated value (do not clobber newer React text)
        if (orig !== undefined && (lastApplied === undefined || node.nodeValue === lastApplied)) {
          node.nodeValue = orig;
        }
      }
      lastAppliedTextMap.delete(node);
      trackedTextNodes.delete(node);
    }

    for (const el of Array.from(trackedPlaceholderEls)) {
      if (el.isConnected) {
        const orig = originalPlaceholderMap.get(el);
        if (orig !== undefined) {
          el.setAttribute('placeholder', orig);
        }
      }
      lastAppliedPlaceholderMap.delete(el);
      trackedPlaceholderEls.delete(el);
    }
    isApplyingMutations = false;
    return;
  }

  // Hindi mode: translate entire current DOM immediately and observe future route/modal/state changes
  walkAndTranslate(root, sessionId);

  domObserver = new MutationObserver((mutations) => {
    if (isApplyingMutations || activeLanguage !== 'hi' || sessionId !== activeSessionId) {
      return;
    }

    for (const mutation of mutations) {
      if (mutation.type === 'characterData' && mutation.target.nodeType === Node.TEXT_NODE) {
        processTextNode(mutation.target as Text, sessionId);
      } else if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((added) => {
          walkAndTranslate(added, sessionId);
        });
      }
    }
  });

  domObserver.observe(root, {
    childList: true,
    subtree: true,
    characterData: true
  });
}
