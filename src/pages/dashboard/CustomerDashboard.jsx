/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyOrders, getProfile, updateProfile } from '../../services/api';
import useStore from '../../store/useStore';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ShoppingBag, Clock, User, Save, Star } from 'lucide-react';
import ReviewModal from '../../components/ReviewModal';
import { generateInvoice } from '../../utils/generateInvoice';

const CustomerDashboard = () => {
  console.log('[CustomerDashboard] Rendering started');
  
  const user = useStore(state => state.user);
  const updateUser = useStore(state => state.updateUser);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);

  const [profile, setProfile] = useState({ name: '', phone: '', address: '' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [fetchError, setFetchError] = useState('');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewProduct, setReviewProduct] = useState({ id: null, name: '', orderId: null });

  // Auth Guard
  useEffect(() => {
    if (!user) {
      console.log('[CustomerDashboard] No user found, redirecting to home');
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      console.log(`[CustomerDashboard] Fetching data for tab: ${activeTab}`);
      if (activeTab === 'orders' || activeTab === 'history') {
        const data = await getMyOrders();
        console.log('[CustomerDashboard] getMyOrders response:', data);
        setOrders(data || []);

      } else if (activeTab === 'profile') {
        const data = await getProfile();
        console.log('[CustomerDashboard] getProfile response:', data);
        setProfile({
          name: data?.name || '',
          phone: data?.phone || '',
          address: data?.address || ''
        });
      }
    } catch (error) {
      console.error('[CustomerDashboard] Fetch error:', error);
      setFetchError('Failed to load data. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [fetchData, user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    try {
      const data = await updateProfile(profile);
      updateUser({ 
        name: data?.name || profile.name,
        phone: data?.phone || profile.phone,
        address: data?.address || profile.address
      });
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
    } catch (error) {
      console.error('[CustomerDashboard] Profile update error:', error);
      setMessage({ text: 'Failed to update profile.', type: 'error' });
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'confirmed': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'shipped': return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
      case 'delivered': return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-500 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
  };

  if (!user) return null; // Wait for redirect

  return (
      <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white font-sans">
        <Navbar />
        
        <div className="flex-1 container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-heading">Welcome, {user?.name?.split(' ')[0] || 'User'}</h1>
            <p className="text-gray-400 mt-2">Manage your orders and profile</p>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 space-y-2">
              {[
                { id: 'orders', label: 'My Orders', icon: ShoppingBag },
                { id: 'history', label: 'Order History', icon: Clock },
                { id: 'profile', label: 'My Profile', icon: User },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === tab.id 
                      ? 'bg-primary-accent text-black font-bold shadow-[0_0_15px_rgba(255,107,0,0.3)]' 
                      : 'text-gray-400 hover:text-white hover:bg-[#1A1A1A]'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-[#111111] border border-gray-800 rounded-2xl p-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-primary-accent mt-4 font-medium">Loading...</p>
                </div>
              ) : fetchError ? (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl">
                  {fetchError}
                </div>
              ) : (
                <>
                  {(activeTab === 'orders' || activeTab === 'history') && (
                    <div>
                      <h2 className="text-xl font-bold mb-6 border-b border-gray-800 pb-4">
                        {activeTab === 'orders' ? 'Active Orders' : 'Order History'}
                      </h2>
                      
                      <div className="space-y-4">
                        {orders?.filter(o => activeTab === 'orders' ? !['delivered', 'cancelled'].includes(o?.status) : ['delivered', 'cancelled'].includes(o?.status))?.map(order => {
                          const itemsArray = typeof order?.items === 'string' ? JSON.parse(order.items) : (order?.items || []);
                          return (
                          <div key={order?.id} className="bg-[#1A1A1A] p-4 rounded-xl border border-gray-800 hover:border-primary-accent/30 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Order #{order?.id?.slice(0,8)}</p>
                                <p className="text-sm text-gray-400">{new Date(order?.created_at).toLocaleDateString()}</p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs border font-medium uppercase tracking-wider ${getStatusColor(order?.status)}`}>
                                {order?.status}
                              </span>
                            </div>
                            
                            <div className="space-y-2 mb-4">
                              {itemsArray.map((item, idx) => (
                                <div key={idx} className="flex flex-col gap-3 border-b border-gray-800/50 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
                                  <div className="flex flex-col sm:flex-row justify-between text-sm sm:items-center gap-2">
                                    <div className="flex justify-between w-full sm:w-auto flex-1">
                                      <span className="font-medium text-gray-200">{item?.quantity || item?.qty}x {item?.name}</span>
                                      <span className="text-primary-accent font-medium sm:hidden">₹{(item?.price || 0) * (item?.quantity || item?.qty || 0)}</span>
                                    </div>
                                    <div className="flex justify-between items-center w-full sm:w-auto gap-4">
                                      <span className="text-primary-accent font-medium hidden sm:block">₹{(item?.price || 0) * (item?.quantity || item?.qty || 0)}</span>
                                    </div>
                                  </div>
                                  {order?.status === 'delivered' && (
                                    <div className="flex justify-start sm:justify-end">
                                      <button
                                        onClick={() => {
                                          setReviewProduct({ id: item?.product_id || item?.id, name: item?.name, orderId: order?.id });
                                          setIsReviewModalOpen(true);
                                        }}
                                        className="flex items-center gap-2 text-sm px-4 py-2 bg-primary-accent hover:bg-[#ff8a00] text-black font-bold rounded-lg transition-all shadow-[0_0_10px_rgba(255,107,0,0.3)] hover:shadow-[0_0_15px_rgba(255,107,0,0.5)] transform hover:-translate-y-0.5"
                                      >
                                        <Star size={16} className="fill-black" /> Write a Review
                                      </button>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                            
                            <div className="border-t border-gray-800 pt-3 flex flex-wrap gap-4 justify-between items-center mt-4">
                              <div>
                                <span className="text-gray-400">Total Amount: </span>
                                <span className="text-lg font-bold text-white">₹{order?.total_amount}</span>
                              </div>
                              {['pending', 'confirmed', 'shipped', 'delivered'].includes(order?.status) && (
                                <button
                                  onClick={() => generateInvoice({...order, items: itemsArray, user_details: { ...profile, email: user?.email }})}
                                  className="text-sm px-4 py-2 bg-secondary-bg hover:bg-white/10 text-primary-text rounded-lg transition-colors border border-border-color flex items-center gap-2"
                                >
                                  Download Invoice
                                </button>
                              )}
                            </div>
                          </div>
                        )})}
                        
                        {orders?.filter(o => activeTab === 'orders' ? !['delivered', 'cancelled'].includes(o?.status) : ['delivered', 'cancelled'].includes(o?.status))?.length === 0 && (
                          <p className="text-gray-500 text-center py-8">No orders found.</p>
                        )}
                      </div>
                    </div>
                  )}


                  {activeTab === 'profile' && (
                    <div>
                      <h2 className="text-xl font-bold mb-6 border-b border-gray-800 pb-4">Profile Settings</h2>
                      
                      {message.text && (
                        <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                          {message.text}
                        </div>
                      )}

                      <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-lg">
                        <div>
                          <label className="block text-sm text-gray-400 mb-1">Email</label>
                          <input type="email" value={user?.email || ''} disabled className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 px-4 text-gray-500 cursor-not-allowed" />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                          <input type="text" required value={profile?.name || ''} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 px-4 focus:border-primary-accent outline-none text-white" />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                          <input type="tel" value={profile?.phone || ''} onChange={e => setProfile({...profile, phone: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 px-4 focus:border-primary-accent outline-none text-white" />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-1">Shipping Address</label>
                          <textarea rows="3" value={profile?.address || ''} onChange={e => setProfile({...profile, address: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg py-3 px-4 focus:border-primary-accent outline-none text-white"></textarea>
                        </div>
                        
                        <button type="submit" className="flex items-center gap-2 bg-primary-accent hover:bg-[#ff8533] text-black font-bold py-3 px-6 rounded-lg transition-all mt-6">
                          <Save size={18} />
                          Save Changes
                        </button>
                      </form>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <Footer />
        <ReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          productId={reviewProduct.id}
          orderId={reviewProduct.orderId}
          productName={reviewProduct.name}
        />
      </div>
    );
};

export default CustomerDashboard;
