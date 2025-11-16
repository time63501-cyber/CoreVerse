import React, { useEffect } from 'react';

const PrivacyPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy - Coreverse';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Privacy policy for Coreverse — how we collect and use data, cookie usage, and third-party services.');
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="mb-4">Last updated: November 16, 2025</p>
      <p className="mb-4">Coreverse respects your privacy. This page explains the types of information we may collect, how we use it, and the choices you have.</p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">Information We Collect</h2>
      <p className="mb-4">We may collect non-sensitive information such as analytics data (page views, device, browser), and information you provide directly when you contact us or leave comments.</p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">Cookies & Tracking</h2>
      <p className="mb-4">We use cookies and third-party services (for analytics and ads). You can control certain tracking via your browser settings.</p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">Advertising</h2>
      <p className="mb-4">We use Google AdSense to display ads. Google may use cookies to display personalized ads based on your previous visits to this website and other sites. Learn how Google uses data: <a href="https://policies.google.com/technologies/ads" className="text-[var(--accent-color)]">Google Ads Data</a>.</p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">Contact</h2>
      <p className="mb-4">If you have questions about this policy, contact us via the Contact page.</p>
    </div>
  );
};

export default PrivacyPage;
