import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Award, 
  Users, 
  Target, 
  Shield, 
  ArrowRight, 
  Clock, 
  Headphones, 
  RefreshCw, 
  MapPin, 
  Phone, 
  Mail, 
  HeartHandshake, 
  Globe2, 
  Building2,
  Check
} from 'lucide-react';
import { ThemeConfig, PageRoute } from '../../types';
import { COMPANY_INFO, FUN_FACTS, TEAM_MEMBERS } from '../../data/qulandData';
import { PageBanner } from './PageBanner';

interface AboutUsViewProps {
  currentTheme: ThemeConfig;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const AboutUsView: React.FC<AboutUsViewProps> = ({
  currentTheme,
  onNavigate,
  onOpenQuoteModal
}) => {
  return (
    <div id="about-us-page" className="w-full bg-white">
      
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="About Us"
        subtitle="Local To Global - We Present In All Your IT Needs. In Web World Since 16+ Years Delivering Fast, Reliable & Secure Digital Services."
        badge="Meet THE IT CAFE"
        currentPageName="About Us"
        onNavigate={onNavigate}
      />

      {/* Statements Behalf Organization (Founder & Company Heritage) */}
      <section className="w-full bg-gradient-to-b from-purple-50/60 via-white to-white py-16 lg:py-20 border-b border-gray-100">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl border border-purple-100/80 relative overflow-hidden">
            
            {/* Top decorative badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#794AFF] animate-ping" />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#794AFF]">
                  Statements Behalf Organization
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <Clock className="w-3.5 h-3.5" />
                <span>Since 16+ Years in Web World</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-8 space-y-5">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101828] leading-tight">
                  Firstly, Heartly Welcome to <span className="text-[#794AFF]">THE IT CAFE</span>
                </h2>

                <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
                  We are here in the web world since <strong>16+ years</strong> providing various IT services in the Odisha region and across the globe. Hence we also give maintenance of all technical solutions.
                </p>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  We are active across <strong>Education, Technology, Media, and Social</strong> related fields. The services we offer span multiple critical sectors such as:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    'Web Designing & Enterprise Portals',
                    'High-Speed Hosting Provider & VPS',
                    'Android & iOS App Developments',
                    'SEO & Targeted Digital Marketing',
                    'Ollywood Box Office & Event Promotions',
                    'iTunes Promotions & Media Distribution',
                    'Mobile Download Portals & Aggregators',
                    'Back To Humanism Socializing Services'
                  ].map((service, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-gray-800 bg-gray-50/80 px-3 py-2 rounded-xl border border-gray-100">
                      <Check className="w-4 h-4 text-[#00DF8E] flex-shrink-0" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 p-5 rounded-2xl bg-purple-50/70 border border-purple-100 text-gray-800 text-sm leading-relaxed space-y-2">
                  <p className="font-semibold text-[#101828]">
                    "Our target is to give more affordable services in future. Cause we live in Odisha, and love Odisha... Our power is unity... We work in a trust and truth environment. We are friendly and helpful. Our little try to reach Odisha towards Digitalization and Globalization."
                  </p>
                  <p className="text-xs font-bold text-[#794AFF] uppercase tracking-wider">
                    — Grow Up With "SR Web Network - Where Trust Never Compromises"
                  </p>
                </div>
              </div>

              {/* Right Side: SR Web Network Card */}
              <div className="lg:col-span-4 bg-gradient-to-br from-gray-900 to-[#101828] text-white p-7 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/srlogo.png" 
                      alt="SR Web Network" 
                      className="w-12 h-12 object-contain bg-white/10 rounded-xl p-1"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-purple-300 font-bold">Parent Enterprise</div>
                      <h4 className="text-xl font-extrabold text-white">
                        <a
                          href="https://srwebnet.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#00DF8E] hover:underline transition-colors"
                        >
                          SR WEB NETWORK
                        </a>
                      </h4>
                    </div>
                  </div>
                  
                  <div className="border-t border-white/10 pt-4">
                    <div className="text-sm italic text-gray-300">
                      "Where Trust Never Compromises"
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2 text-xs text-gray-300">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#00DF8E] flex-shrink-0 mt-0.5" />
                      <span>Near PNB Alekhbazar, Siju, Kujang, Paradeep, Jagatsinghpur, Odisha, 754141</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#00DF8E] flex-shrink-0" />
                      <span>+91 7978-636-835 / 737-770-0608</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#00DF8E] flex-shrink-0" />
                      <span>support@theitcafe.in</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-purple-300 font-medium">Local to Global Support</span>
                  <span className="px-2.5 py-1 rounded-full bg-[#00DF8E]/20 text-[#00DF8E] text-[11px] font-bold">
                    Active 24/7
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Main Story: Meet THE IT CAFE */}
      <section className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100 relative group">
              <img
                src={COMPANY_INFO.aboutMainImg}
                alt="THE IT CAFE Corporate Workspace"
                referrerPolicy="no-referrer"
                className="w-full h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.src = '/corporate-it-floor.webp';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00DF8E]">Modern Tech Workplace</span>
                  <h4 className="text-lg font-bold text-white">Full-Stack Engineering & Cloud Infrastructure Floor</h4>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 max-w-[280px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#794AFF] flex items-center justify-center font-bold text-lg">
                  16+
                </div>
                <div>
                  <div className="text-xs font-bold text-[#101828]">Years of Proven Track Record</div>
                  <div className="text-[11px] text-gray-500">Odisha to Global Deployments</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-xs font-bold uppercase tracking-wider text-[#794AFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828] tracking-tight leading-tight">
              MEET THE IT CAFE — Your One-Stop Solution Provider
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
              <strong>"THE IT CAFE"</strong> is the one stop solution provider which fulfils all the IT needs of the customers. You need not go here and there for your requirements.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Apart from this we mostly focus on the <strong>time which is most important for customers</strong>. We work on the assignments keeping the deadline in mind and before deadline we definitely cover the way.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Led by a strong team of qualified professionals with long and sound experience, we live to discover your needs, your desires and craft them into reality for you.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Single-source provider for Domains, Hosting, App Development, Web Portals & SEO',
                'Obsession with customer deadlines: Guaranteed early delivery before scheduled cutoffs',
                'Experienced engineering specialists with deep technical and regional domain mastery',
                'Transparent pricing and zero compromises on security, uptime, or data privacy'
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#00DF8E] flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="px-7 py-3.5 rounded-full text-sm font-bold text-white shadow-md hover:opacity-95 transition-opacity"
                style={{ backgroundColor: currentTheme.primaryColor }}
              >
                Get Free Consultation
              </button>

              <button
                onClick={() => onNavigate('services')}
                className="px-6 py-3.5 rounded-full text-sm font-bold text-[#101828] bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Explore Services
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us (Core Pillars & Guarantees from Old Website) */}
      <section className="bg-[#F9F8FA] py-16 lg:py-24 border-y border-gray-100">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#794AFF] bg-purple-50 px-3.5 py-1.5 rounded-full">
              Best Hosting & IT Services
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101828]">
              WHY CHOOSE US
            </h3>
            <p className="text-sm text-gray-600">
              Guarantees and core operating principles that ensure every customer project thrives with zero downtime and uncompromising quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* 1. 99.9% Uptime Guarantee */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#794AFF] flex items-center justify-center font-extrabold text-xl">
                <Target className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#101828]">99.9% Uptime Guarantee</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Share processes and data securely on a need-to-know basis. Our enterprise-grade redundant servers keep your web assets accessible around the clock.
              </p>
            </div>

            {/* 2. Safe and Secured */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#00DF8E] flex items-center justify-center">
                <Shield className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#101828]">Safe and Secured</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Our team assures your website is always safe and secure. Hardened firewalls, daily automated backups, and real-time vulnerability monitoring safeguard your data.
              </p>
            </div>

            {/* 3. Our Dedicated Support */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#F2844D] flex items-center justify-center">
                <Headphones className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#101828]">Our Dedicated Support</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We finally found a host that truly understood the unique requirements of high-concurrency web portals. Fast, personalized technical assistance Mon-Sat 9am-6pm IST.
              </p>
            </div>

            {/* 4. 30 Days Money Back Guarantee */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#007AFF] flex items-center justify-center">
                <RefreshCw className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#101828]">30 Days Money Back Guarantee</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                It allows customers to request a full refund within 30 days of purchase if they are not satisfied with a product or service. Total confidence and zero risk.
              </p>
            </div>

            {/* 5. Build and Protect Your Brand */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#101828]">Build and Protect Your Brand</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Protect your brand legally through trademark registration and monitor your reputation, addressing any digital security or identity issues promptly.
              </p>
            </div>

            {/* 6. Local To Global */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Globe2 className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#101828]">Local To Global Reach</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Local To Global - We present in all your IT needs. Delivering the fastest turnaround services within the timeframe, scaling businesses from Odisha worldwide.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Life at THE IT CAFE / Office Gallery */}
      <section className="py-16 lg:py-20 border-b border-gray-100">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-xs font-bold text-[#794AFF] mb-2 uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>Our Office</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101828]">
                LIFE AT THE IT CAFE
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xl">
                A collaborative, high-energy environment where software developers, UI designers, and system administrators build impactful solutions together.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('contact-us')}
                className="px-6 py-3 rounded-full text-xs font-bold text-white shadow-sm"
                style={{ backgroundColor: currentTheme.primaryColor }}
              >
                Do you want to join our Team? Apply Now
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-md group relative h-64 bg-gray-100">
              <img
                src="/corporate-it-floor.webp"
                alt="Corporate IT Floor"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                <span className="text-xs font-bold text-white">Main Tech Office Workstation Floor</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-md group relative h-64 bg-gray-100">
              <img
                src="/office-img-1.jpg"
                alt="THE IT CAFE Office Collaboration"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = '/corporate-it-floor.webp'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                <span className="text-xs font-bold text-white">Engineering Sprint Desk</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-md group relative h-64 bg-gray-100">
              <img
                src="/office-img-2.jpg"
                alt="THE IT CAFE Tech Discussion"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = '/corporate-it-floor.webp'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                <span className="text-xs font-bold text-white">Client Briefing & Architecture</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-md group relative h-64 bg-gray-100">
              <img
                src="/office-img-3.jpg"
                alt="THE IT CAFE Systems Work"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = '/corporate-it-floor.webp'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                <span className="text-xs font-bold text-white">System Admin & QA Testing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Highlight (Real Team from Old Website) */}
      <section className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#794AFF]">Our Experts</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101828] mt-1">
              MEET OUR TEAM
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              The seasoned engineers, designers, administrators, and strategists behind THE IT CAFE.
            </p>
          </div>

          <button
            onClick={() => onNavigate('teams')}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#794AFF] hover:gap-3 transition-all"
          >
            <span>View All Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((m) => (
            <div 
              key={m.id} 
              className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-xl hover:border-purple-200 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gray-50 relative border border-gray-100">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = '/team-rrs.webp';
                  }}
                />
              </div>

              <div className="pt-4 pb-1 text-center space-y-1.5 flex-1 flex flex-col justify-start">
                <h4 className="text-base sm:text-lg font-bold text-[#101828] group-hover:text-[#794AFF] transition-colors">
                  {m.name}
                </h4>
                <p className="text-xs font-bold text-[#794AFF]">
                  {m.role}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed pt-1">
                  {m.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fun Facts Row */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16 border-t border-gray-100">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FUN_FACTS.map((fact, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm text-center space-y-2 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#794AFF]">
                  {fact.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-gray-700">
                  {fact.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-[#101828] text-white">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-bold text-[#00DF8E]">
            <HeartHandshake className="w-4 h-4" />
            <span>SR Web Network — Where Trust Never Compromises</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold text-white max-w-2xl mx-auto">
            Ready to bring your IT vision into reality with guaranteed deadlines?
          </h3>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
            Local To Global - We Present In All Your IT Needs. From Web Design and Application Development to Secure High-Speed Hosting and Brand Registration.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-3.5 rounded-full text-sm font-bold text-white shadow-lg hover:opacity-95 transition-opacity"
              style={{ backgroundColor: currentTheme.primaryColor }}
            >
              Get Free Instant Quote
            </button>
            <button
              onClick={() => onNavigate('contact-us')}
              className="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-colors"
            >
              Contact Our Office
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
