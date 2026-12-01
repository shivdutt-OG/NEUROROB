import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MessageSquare, Send } from 'lucide-react';
import { submitContactRequest } from '../services/api';
import useStore from '../store/useStore';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({ email: '', mobile: '' });

  const user = useStore(state => state.user);
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const isNonCustomer = isAuthenticated && user && user.role !== 'customer';

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateMobile = (mobile) => /^[0-9]{10}$/.test(mobile);

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'email' && value) {
      setFieldErrors(prev => ({ ...prev, email: validateEmail(value) ? '' : 'Invalid email address' }));
    }
    if (name === 'mobile' && value) {
      setFieldErrors(prev => ({ ...prev, mobile: validateMobile(value) ? '' : 'Mobile number must be exactly 10 digits' }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitStatus(null);
    
    const isEmailValid = validateEmail(formData.email);
    const isMobileValid = validateMobile(formData.mobile);
    
    if (!isEmailValid || !isMobileValid) {
      setFormError('Please enter a valid email and mobile number');
      setFieldErrors({
        email: isEmailValid ? '' : 'Invalid email address',
        mobile: isMobileValid ? '' : 'Mobile number must be exactly 10 digits'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContactRequest(formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', mobile: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary-bg/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-poppins uppercase tracking-wide">
            Get In <span className="text-primary-accent text-glow">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-primary-accent mx-auto rounded-full glow-orange" />
          <p className="text-secondary-text mt-6 max-w-xl mx-auto">
            Have a project in mind, a robotics question, or just want to say hi? Drop us a message.
          </p>
        </div>

        {isNonCustomer ? (
          <div className="max-w-3xl mx-auto glass-panel rounded-3xl p-8 md:p-12 border border-border-color relative text-center">
            <MessageSquare className="w-16 h-16 text-secondary-text opacity-50 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-primary-text mb-2">Administrators Cannot Submit Requests</h3>
            <p className="text-secondary-text">Admins cannot submit customer contact requests. Please use a customer account or log out to submit a request.</p>
          </div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl mx-auto bg-card-bg/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-primary-accent/20 hover:border-primary-accent/40 shadow-[0_0_30px_rgba(255,122,0,0.05)] hover:shadow-[0_0_40px_rgba(255,122,0,0.1)] transition-all duration-500 relative"
          >
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-center font-medium">
                Thank you! Your message has been sent. We will get back to you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center font-medium">
                Something went wrong. Please try again later.
              </div>
            )}

            {formError && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center font-medium">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {/* Name */}
              <div className="relative group">
                <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-primary-accent/70 group-focus-within:text-primary-accent transition-colors duration-300 pointer-events-none" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full bg-[#1A1A1A] border border-border-color hover:border-primary-accent/50 rounded-xl py-4 pl-12 pr-4 text-primary-text focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,122,0,0.15)] transition-all duration-300 placeholder-gray-500"
                />
              </div>

              {/* Email */}
              <div>
                <div className="relative group">
                  <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-primary-accent/70 group-focus-within:text-primary-accent transition-colors duration-300 pointer-events-none" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your Email"
                    required
                    className={`w-full bg-[#1A1A1A] border ${fieldErrors.email ? 'border-red-500' : 'border-border-color hover:border-primary-accent/50'} rounded-xl py-4 pl-12 pr-4 text-primary-text focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,122,0,0.15)] transition-all duration-300 placeholder-gray-500`}
                  />
                </div>
                {fieldErrors.email && <p className="text-red-500 text-sm mt-1 ml-2">{fieldErrors.email}</p>}
              </div>
            </div>

            {/* Mobile */}
            <div className="mb-5">
              <div className="relative group">
                <Phone className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-primary-accent/70 group-focus-within:text-primary-accent transition-colors duration-300 pointer-events-none" />
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Mobile Number"
                  pattern="[0-9]{10}"
                  required
                  className={`w-full bg-[#1A1A1A] border ${fieldErrors.mobile ? 'border-red-500' : 'border-border-color hover:border-primary-accent/50'} rounded-xl py-4 pl-12 pr-4 text-primary-text focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,122,0,0.15)] transition-all duration-300 placeholder-gray-500`}
                />
              </div>
              {fieldErrors.mobile && <p className="text-red-500 text-sm mt-1 ml-2">{fieldErrors.mobile}</p>}
            </div>

            {/* Message */}
            <div className="relative group mb-8">
              <MessageSquare className="w-5 h-5 absolute left-4 top-4 text-primary-accent/70 group-focus-within:text-primary-accent transition-colors duration-300 pointer-events-none" />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                required
                className="w-full bg-[#1A1A1A] border border-border-color hover:border-primary-accent/50 rounded-xl py-4 pl-12 pr-4 text-primary-text focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,122,0,0.15)] transition-all duration-300 placeholder-gray-500 resize-none"
              />
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto bg-primary-accent hover:bg-hover-accent text-primary-bg font-bold py-4 px-8 rounded-xl transition-all duration-300 glow-orange-hover flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mx-auto"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
