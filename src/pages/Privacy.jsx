import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeader from '../components/SectionHeader';

const Privacy = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-24 z-10">
        <SectionHeader title="Privacy Policy" align="center" />
        <div className="max-w-4xl mx-auto glass-panel p-8 rounded-2xl text-secondary-text space-y-6">
          <p>Last updated: July 3, 2026</p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when you create an account, make a purchase, or communicate with us. This may include your name, email address, phone number, shipping address, and payment information.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to process your orders, deliver products and services, communicate with you about your account or transactions, and improve our website and services.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">3. Payment Information</h2>
          <p>
            All payment transactions are processed through our secure payment provider (Razorpay). We do not store your full credit card information on our servers.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">4. Sharing of Information</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except to trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">5. Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">6. Your Rights</h2>
          <p>
            You have the right to access, update, or delete your personal information. You can do this by logging into your account settings or by contacting us directly.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Privacy;
