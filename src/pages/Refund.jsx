import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeader from '../components/SectionHeader';

const Refund = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-24 z-10">
        <SectionHeader title="Refund & Cancellation Policy" align="center" />
        <div className="max-w-4xl mx-auto glass-panel p-8 rounded-2xl text-secondary-text space-y-6">
          <p>Last updated: July 3, 2026</p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">1. No Refund Policy</h2>
          <p>
            Please note that <strong>we do not offer refunds</strong> for any products or kits purchased through our platform. All sales are considered final once the payment is successfully processed. We strongly encourage you to review the product details and specifications carefully before making a purchase.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">2. Order Cancellation</h2>
          <p>
            While refunds are not available, <strong>cancellation is permitted</strong> under the following conditions:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Orders can only be cancelled before they have been dispatched or shipped from our facility.</li>
            <li>Once an order status has changed to Shipped, the order cannot be cancelled.</li>
            <li>For digital services, cancellation must be requested at least 48 hours prior to the scheduled start time.</li>
          </ul>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">3. How to Request a Cancellation</h2>
          <p>
            To request an order cancellation, please contact our support team immediately at at our email or call us with your order ID. If the order meets the cancellation criteria, we will process the cancellation and provide store credit or reverse the transaction as per our internal policies.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">4. Defective or Damaged Products</h2>
          <p>
            If you receive a defective or damaged product, please contact us within 7 days of receiving the item. While we do not offer refunds, we will gladly arrange for a replacement of the defective parts or the entire kit upon verification of the issue.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Refund;
