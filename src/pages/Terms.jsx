import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeader from '../components/SectionHeader';

const Terms = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-24 z-10">
        <SectionHeader title="Terms and Conditions" align="center" />
        <div className="max-w-4xl mx-auto glass-panel p-8 rounded-2xl text-secondary-text space-y-6">
          <p>Last updated: July 3, 2026</p>
          
          <h2 className="text-xl font-bold text-white mt-8 mb-4">1. Agreement to Terms</h2>
          <p>
            By accessing our website and purchasing our robotics kits or components, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you disagree with any part of the terms, you may not access the service.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">2. Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of NeuroRob and its licensors. Our hardware designs, software code, educational materials, and documentation are protected by copyright and intellectual property laws.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">3. User Accounts</h2>
          <p>
            When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">4. Purchasing and Payments</h2>
          <p>
            If you wish to purchase any product or service made available through the Service, Purchase, you may be asked to supply certain information relevant to your Purchase including, without limitation, your credit card number, the expiration date of your credit card, your billing address, and your shipping information. All payments are processed securely through Razorpay.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">5. Limitation of Liability</h2>
          <p>
            In no event shall NeuroRob, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">6. Changes to Terms</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Terms;
