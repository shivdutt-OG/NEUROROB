import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, MapPin } from 'lucide-react';
import useStore from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { createOrder, verifyPayment } from '../services/api';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { user, cart, getCartTotal, clearCart } = useStore();
  const [formData, setFormData] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  }));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        return resolve(true);
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const address = formData.address.trim();

    if (!name || !email || !address) {
      setError('Please fill in all required details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!/^\d{10,15}$/.test(phone)) {
      setError('Phone number must contain 10 to 15 digits.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        setError('Failed to load Razorpay SDK. Please check your internet connection.');
        setLoading(false);
        return;
      }

      // 1. Create Order on Backend
      const orderData = await createOrder(cart);

      // 2. Initialize Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'NeuroRob',
        description: 'Payment for your order',
        order_id: orderData.id,
        handler: async function (response) {
          // 3. Verify Payment on Backend
          try {
            const verifyData = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              items: cart,
              shipping_details: formData
            });

            // Update user in store so details are saved for next time
            useStore.getState().updateUser({
              name: formData.name,
              phone: formData.phone,
              address: formData.address
            });

            clearCart();
            onClose();
            navigate(`/order-success/${verifyData.order.id}`, { state: { order: {...verifyData.order, user_details: formData} } });
          } catch (err) {
            console.error(err);
            onClose();
            navigate('/order-failed');
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        theme: {
          color: '#FF6B00'
        }
      };

      const paymentObject = new window.Razorpay(options);
      
      paymentObject.on('payment.failed', function (response) {
        onClose();
        navigate('/order-failed');
      });

      paymentObject.open();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-card-bg border border-border-color rounded-2xl w-full max-w-md overflow-hidden shadow-2xl z-50"
            >
              <div className="p-6 border-b border-border-color flex justify-between items-center">
                <h2 className="text-xl font-bold font-poppins">Checkout Details</h2>
                <button onClick={onClose} className="text-secondary-text hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {error && (
                  <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-text" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-secondary-bg border border-border-color rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-primary-accent transition-colors"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-text" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-secondary-bg border border-border-color rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-primary-accent transition-colors"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-text" />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-secondary-bg border border-border-color rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-primary-accent transition-colors"
                      required
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-secondary-text" />
                    <textarea
                      name="address"
                      placeholder="Shipping Address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full bg-secondary-bg border border-border-color rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-primary-accent transition-colors min-h-[100px]"
                      required
                    />
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className={`w-full font-bold py-3 px-6 rounded-xl transition-all duration-300 mt-6 flex justify-center items-center ${
                    loading ? 'bg-secondary-bg text-secondary-text cursor-not-allowed' : 'bg-primary-accent hover:bg-hover-accent text-white glow-orange-hover'
                  }`}
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    `Pay ₹${getCartTotal().toFixed(2)}`
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
