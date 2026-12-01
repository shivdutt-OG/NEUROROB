import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import useStore from '../store/useStore';
import { loginUser, registerUser } from '../services/api';
import { useNavigate } from 'react-router-dom';

const LoginModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const login = useStore(state => state.login);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        console.log(`[Login Frontend] Login attempt started for email: ${formData.email}`);

        const response = await loginUser(formData.email, formData.password);

        if (!response) {
          setError('No response from server. Please try again.');
          return;
        }

        if (response.error) {
          setError(response.error);
          return;
        }

        if (!response.user || !response.token) {
          setError('Login failed. User data or token was not returned from server.');
          return;
        }

        const role = response.user?.role || 'customer';

        localStorage.setItem('neurorob_token', response.token);
        if (response.refresh_token) {
          localStorage.setItem('neurorob_refresh_token', response.refresh_token);
        }
        localStorage.setItem('neurorob_user', JSON.stringify(response.user));

        login(response.user, response.token, response.refresh_token);
        onClose();

        if (role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        const response = await registerUser(
          formData.name,
          formData.email,
          formData.phone,
          formData.password
        );

        if (!response) {
          setError('No response from server. Please try again.');
          return;
        }

        if (response.error) {
          setError(response.error);
          return;
        }

        setIsLogin(true);
        setFormData({
          name: '',
          email: formData.email,
          phone: '',
          password: ''
        });
        setError('Registration successful! Please login.');
      }
    } catch (err) {
      console.error('[Login Frontend] Error caught:', err);

      let errorMsg =
        err.response?.data?.error ||
        err.message ||
        'An error occurred. Please try again.';

      if (errorMsg.includes('Failed to fetch') || errorMsg.includes('Network Error')) {
        errorMsg =
          'Cannot connect to backend server - make sure the backend is running.';
      }

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-[#111111] border border-primary-accent/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,107,0,0.15)]"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-primary-accent/20">
            <h2 className="text-2xl font-bold font-heading text-white">NEUROROB</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-primary-accent transition-colors">
              <X size={24} />
            </button>
          </div>



          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className={`p-3 rounded-lg text-sm ${error.includes('successful') || error.includes('resent') || error.includes('sent') || error.includes('Enter') ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                {error}
              </div>
            )}


              {!isLogin && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,107,0,0.2)] transition-all"
                        placeholder="Your Name"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Phone (Optional)</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,107,0,0.2)] transition-all"
                        placeholder="+91 00000-00000"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,107,0,0.2)] transition-all"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 pl-10 pr-12 text-white focus:outline-none focus:border-primary-accent focus:shadow-[0_0_15px_rgba(255,107,0,0.2)] transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-primary-accent hover:bg-[#ff8533] disabled:opacity-50 text-black font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  isLogin ? 'Login' : 'Create Account'
                )}
              </button>
              
              <div className="text-center mt-6 text-sm text-gray-400">
                {isLogin ? (
                  <span>
                    New user ?{' '}
                    <button type="button" onClick={() => { setIsLogin(false); setError(''); }} className="text-primary-accent hover:underline font-medium">
                      Sign up
                    </button>
                  </span>
                ) : (
                  <span>
                    Already have an account ?{' '}
                    <button type="button" onClick={() => { setIsLogin(true); setError(''); }} className="text-primary-accent hover:underline font-medium">
                      Login
                    </button>
                  </span>
                )}
              </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default LoginModal;
