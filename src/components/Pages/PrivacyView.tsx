import React from 'react';
import { PageRoute } from '../../types';
import { PageBanner } from './PageBanner';

interface PrivacyViewProps {
  onNavigate: (page: PageRoute) => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onNavigate }) => {
  return (
    <div id="privacy-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Privacy Policy"
        subtitle="Last updated: January 1, 2026. How we collect, safeguard, and respect enterprise data across our digital ecosystem."
        badge="Data Governance"
        currentPageName="Privacy Policy"
        onNavigate={onNavigate}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-gray-600 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when requesting a quote, creating an account, making a digital product purchase, subscribing to our newsletter, or requesting technical support.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">2. Use of Information</h2>
          <p>
            We utilize collected data to fulfill digital orders, provision licenses, send transactional invoices, provide audit analytics reports, and communicate regarding project status and technical updates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">3. Data Security & Encryption</h2>
          <p>
            THE IT CAFE implements enterprise-grade TLS 1.3 encryption for all data in transit and AES-256 encryption at rest. We partner with PCI-DSS certified payment processors and never store raw credit card numbers on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">4. Contact Our Data Protection Officer</h2>
          <p>
            If you have questions about your personal data or wish to exercise GDPR/CCPA data deletion rights, contact our security compliance squad at privacy@theitcafe.in.
          </p>
        </section>
      </div>
    </div>
  );
};
