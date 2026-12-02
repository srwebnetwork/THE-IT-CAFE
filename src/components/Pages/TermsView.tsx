import React from 'react';
import { PageRoute } from '../../types';
import { PageBanner } from './PageBanner';

interface TermsViewProps {
  onNavigate: (page: PageRoute) => void;
}

export const TermsView: React.FC<TermsViewProps> = ({ onNavigate }) => {
  return (
    <div id="terms-page" className="w-full">
      {/* Latest Style Professional Header Banner */}
      <PageBanner
        title="Terms of Service"
        subtitle="Last updated: January 1, 2026. Please review our legal terms governing digital services, assets, and retainers."
        badge="Legal Documentation"
        currentPageName="Terms of Service"
        onNavigate={onNavigate}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-gray-600 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the THE IT CAFE website, digital services, APIs, and digital downloads, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access our services.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">2. Engineering Services & Retainers</h2>
          <p>
            All custom development, SEO advisory, and cloud infrastructure work is governed by written Statement of Work (SOW) documents executed between THE IT CAFE and the client. Project milestones, delivery schedules, and acceptance criteria are outlined in individual project agreements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">3. Digital Product Licenses</h2>
          <p>
            Products purchased from the THE IT CAFE Digital Asset Store include a non-exclusive, worldwide commercial license allowing use in up to 10 commercial client projects. Reselling, redistributing, or sublicensing the raw digital files is strictly prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#101828]">4. Intellectual Property</h2>
          <p>
            Upon receipt of full payment for custom software deliverables, clients retain full ownership and intellectual property rights to the custom code produced, excluding THE IT CAFE proprietary core libraries or third-party open-source dependencies.
          </p>
        </section>
      </div>
    </div>
  );
};
