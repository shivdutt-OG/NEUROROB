/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import useStore from '../../store/useStore';
import apiClient from '../../utils/apiClient';
import { 
  adminUpdateOrderStatus, adminAddProduct, adminUpdateProduct, adminDeleteProduct,
  adminUpdateUser, adminDeleteUser,
  adminGetRequests, adminMarkRequestRead, adminDeleteRequest, adminGetReviews, adminDeleteReview
} from '../../services/api';
import { Box, ShoppingBag, Users as UsersIcon, Calendar, LogOut, ArrowLeft, LayoutDashboard, Plus, Edit2, Trash2, X, TrendingUp, Package, CheckCircle, Clock, MessageSquare, Check, Mail, Phone, Star, Search } from 'lucide-react';

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Section Render Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500">
          <h3 className="font-bold mb-2">Rendering Error in Section</h3>
          <p className="text-sm">{this.state.error?.toString()}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const safeNumericValue = (value, fallback = 0) => {
  const parsed = Number(value ?? fallback);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const calculatePriceWithGST = (basePrice, gstPercentage) => {
  const safeBasePrice = safeNumericValue(basePrice, 0);
  const safeGstPercentage = safeNumericValue(gstPercentage, 0);

  if (safeBasePrice < 0 || safeGstPercentage < 0) {
    return 0;
  }

  return safeBasePrice + (safeBasePrice * safeGstPercentage) / 100;
};

const formatCurrencyValue = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0));

const AdminDashboard = () => {
  const logout = useStore(state => state.logout);
  const showToast = useStore(state => state.showToast);
  const fetchStoreProducts = useStore(state => state.fetchProducts);
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState('dashboard');
  const [recentOrderSearch, setRecentOrderSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState('all');
  const [productSearch, setProductSearch] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [partImageFiles, setPartImageFiles] = useState({});

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Separate State Variables
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [reviews, setReviews] = useState([]);

  // Separate Loading States
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);

  // Modals State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', description: '', category: '', price: '', price_without_gst: '', gst_percentage: '', price_with_gst: '', stock: '', image_url: '', rating: 0, is_active: true, included_parts: []
  });

  const [isOrderDetailsModalOpen, setIsOrderDetailsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [userForm, setUserForm] = useState({ name: '', phone: '', address: '' });
  const [editingUserEmail, setEditingUserEmail] = useState('');
  const [adminUserSearch, setAdminUserSearch] = useState('');
  const [customerUserSearch, setCustomerUserSearch] = useState('');

  // ---- Fetch functions with full error logging ----

  async function fetchProducts() {
    setLoadingProducts(true);
    try {
      const res = await apiClient.get('/admin/products');
      console.log('[Admin] Inventory:', res.data);
      setProducts(res.data.products ?? res.data ?? []);
    } catch (err) {
      console.error('[Admin] Inventory error:', err.response?.status, err.response?.data);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  }

  async function fetchOrders() {
    setLoadingOrders(true);
    try {
      const res = await apiClient.get('/admin/orders');
      console.log('[fetchOrders] raw response:', res.data);

      // Handle all possible response shapes from your backend:
      const ordersArray =
        res.data?.orders ??
        res.data?.data ??
        (Array.isArray(res.data) ? res.data : []);

      console.log('[fetchOrders] parsed array:', ordersArray);
      setOrders(ordersArray);
    } catch (err) {
      console.error('[fetchOrders] FAILED:', {
        status: err.response?.status,
        message: err.response?.data,
        url: err.config?.url,
      });
      setOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  }

  async function fetchUsers() {
    setLoadingUsers(true);
    try {
      const res = await apiClient.get('/admin/users');
      console.log('[fetchUsers] raw response:', res.data);

      const usersArray =
        res.data?.users ??
        res.data?.data ??
        (Array.isArray(res.data) ? res.data : []);

      console.log('[fetchUsers] parsed array:', usersArray);
      setUsers(usersArray);
    } catch (err) {
      console.error('[fetchUsers] FAILED:', {
        status: err.response?.status,
        message: err.response?.data,
      });
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  }

  async function fetchRequests() {
    setLoadingRequests(true);
    try {
      const res = await apiClient.get('/admin/requests');
      setRequests(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('[Admin] Requests error:', err);
      setRequests([]);
    } finally {
      setLoadingRequests(false);
    }
  }

  async function fetchReviews() {
    setLoadingReviews(true);
    try {
      const res = await adminGetReviews();
      setReviews(res.reviews || []);
    } catch (err) {
      console.error('[Admin] Reviews error:', err);
      setReviews([]);
    } finally {
      setLoadingReviews(false);
    }
  }

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const storedToken = localStorage.getItem('neurorob_token');
    const storedUser = localStorage.getItem('neurorob_user');

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user:', e);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !token) return;

    Promise.all([
      fetchProducts(),
      fetchOrders(),
      fetchUsers(),
      fetchRequests(),
      fetchReviews()
    ]).then(() => {
      console.log('[Admin] All dashboard data loaded');
    });
  }, [ready, token]);

  useEffect(() => {
    if (!ready || !token) return;

    if (activeSection === 'products') fetchProducts();
    if (activeSection === 'orders') fetchOrders();
    if (activeSection === 'users') fetchUsers();
    if (activeSection === 'requests') fetchRequests();
    if (activeSection === 'reviews') fetchReviews();
  }, [activeSection, ready, token]);


  const handleMarkRequestRead = async (id, currentStatus) => {
    try {
      await adminMarkRequestRead(id, !currentStatus);
      showToast('Request status updated');
      fetchRequests();
    } catch (error) {
      showToast('Failed to update request', 'error');
    }
  };

  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this request?')) return;
    try {
      await adminDeleteRequest(id);
      showToast('Request deleted successfully');
      setRequests(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      showToast('Failed to delete request', 'error');
    }
  };

  const handleDeleteReview = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await adminDeleteReview(id);
      showToast('Review deleted successfully');
      setReviews(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      showToast('Failed to delete review', 'error');
    }
  };

  // ---- Guards ----
  if (!ready) return null;

  if (!token || user?.role !== 'admin') return <Navigate to="/" />;

  // User Actions
  const openEditUser = (u) => {
    setEditingUserId(u.id);
    setUserForm({ name: u.name || '', phone: u.phone || '', address: u.address || '' });
    setEditingUserEmail(u.email);
    setIsUserModalOpen(true);
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    try {
      await adminUpdateUser(editingUserId, userForm);
      showToast('User updated successfully');
      setIsUserModalOpen(false);
      fetchUsers();
    } catch (error) {
      showToast(error.message || 'Failed to update user', 'error');
    }
  };

  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name || 'this user'}? This cannot be undone.`)) return;
    try {
      await adminDeleteUser(id);
      showToast('User deleted successfully');
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (error) {
      showToast('Failed to delete user', 'error');
    }
  };

  // Orders Actions
  const handleUpdateOrderStatus = async (id, status) => {
    if (status === 'delivered') {
      const confirm = window.confirm("Are you sure you want to mark this order as Delivered? Once delivered, the status cannot be changed.");
      if (!confirm) {
        setOrders([...orders]); // Force re-render to reset select value visually
        return;
      }
    }

    try {
      await adminUpdateOrderStatus(id, status);
      fetchOrders();
      showToast('Order status updated');
    } catch (error) {
      showToast('Failed to update status', 'error');
    }
  };

  // Product Actions
  const openAddProduct = () => {
    setEditingProductId(null);
    setProductForm({
      name: '', description: '', category: '', price: '', price_without_gst: '', gst_percentage: '', price_with_gst: '', stock: '', image_url: '', rating: 5, is_active: true, included_parts: []
    });
    setImageFile(null);
    setPartImageFiles({});
    setIsProductModalOpen(true);
  };

  const openEditProduct = (prod) => {
    const basePrice = prod.price_without_gst ?? prod.price ?? '';
    const gstPercentage = prod.gst_percentage ?? 0;
    const calculatedWithGST = calculatePriceWithGST(basePrice, gstPercentage);

    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name || '', description: prod.description || '', category: prod.category || '',
      price: basePrice,
      price_without_gst: basePrice,
      gst_percentage: gstPercentage,
      price_with_gst: calculatedWithGST,
      stock: prod.stock || 0, image_url: prod.image_url || '',
      rating: prod.rating || 5, is_active: prod.is_active ?? true, included_parts: prod.included_parts || []
    });
    setImageFile(null);
    setPartImageFiles({});
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const basePrice = safeNumericValue(productForm.price_without_gst ?? productForm.price ?? 0, 0);
      const gstPercentage = safeNumericValue(productForm.gst_percentage ?? 0, 0);

      if (basePrice < 0 || gstPercentage < 0) {
        showToast('Price and GST values cannot be negative.', 'error');
        return;
      }

      const formData = new FormData();
      formData.append('name', productForm.name);
      formData.append('description', productForm.description);
      formData.append('category', productForm.category);
      formData.append('price', String(basePrice));
      formData.append('price_without_gst', String(basePrice));
      formData.append('gst_percentage', String(gstPercentage));
      formData.append('stock', parseInt(productForm.stock, 10));
      formData.append('included_parts', JSON.stringify(productForm.included_parts));

      if (imageFile) {
        formData.append('image', imageFile);
      } else if (productForm.image_url) {
        formData.append('image_url', productForm.image_url);
      }
      
      Object.keys(partImageFiles).forEach(partId => {
        if (partImageFiles[partId]) {
          formData.append(`part_image_${partId}`, partImageFiles[partId]);
        }
      });
      
      if (editingProductId) {
        await adminUpdateProduct(editingProductId, formData);
        showToast('Product updated successfully');
      } else {
        formData.append('rating', 0); // Default for new products
        await adminAddProduct(formData);
        showToast('Product added successfully');
      }
      setIsProductModalOpen(false);
      fetchProducts();
      fetchStoreProducts();
    } catch (error) {
      showToast(error.message || 'Failed to save product', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await adminDeleteProduct(id);
      showToast('Product deleted');
      setProducts(prev => prev.filter(p => p.id !== id));
      fetchStoreProducts();
    } catch (error) {
      showToast('Failed to delete product', 'error');
    }
  };

  const TABS = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'products', label: 'Inventory', icon: Box },
    { id: 'users', label: 'Users', icon: UsersIcon },
    { id: 'requests', label: 'Requests', icon: MessageSquare },
    { id: 'reviews', label: 'Reviews', icon: Star },
  ];

  if (!user || user.role !== 'admin') return null;

  const renderDashboard = () => {
    console.log('[Debug] Rendering section: dashboard');
    const isLoading = loadingProducts || loadingOrders || loadingUsers;
    
    if (isLoading) {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {Array(8).fill(0).map((_, i) => (
            <div key={i} style={{ background: '#1A1A1A', borderRadius: '12px', height: '110px', animation: 'pulse 1.5s ease-in-out infinite', opacity: 0.5 }} />
          ))}
        </div>
      );
    }

    const computedStats = {
      totalRevenue: Array.isArray(orders)
        ? orders
            .filter(o => o.status !== 'cancelled')
            .reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0)
        : 0,

      monthlyRevenue: Array.isArray(orders)
        ? orders
            .filter(o => {
              if (o.status === 'cancelled') return false;
              const d = new Date(o.created_at);
              const now = new Date();
              return (
                d.getMonth() === now.getMonth() &&
                d.getFullYear() === now.getFullYear()
              );
            })
            .reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0)
        : 0,

      avgOrderValue: Array.isArray(orders) && orders.length > 0
        ? orders.reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0) /
          orders.length
        : 0,

      totalUsers: Array.isArray(users) ? users.length : 0,

      totalOrders: Array.isArray(orders) ? orders.length : 0,

      pendingOrders: Array.isArray(orders)
        ? orders.filter(o => o.status === 'pending' || o.status === 'processing').length
        : 0,

      deliveredOrders: Array.isArray(orders)
        ? orders.filter(o => o.status === 'delivered').length
        : 0,

      cancelledOrders: Array.isArray(orders)
        ? orders.filter(o => o.status === 'cancelled').length
        : 0,

      totalProducts: Array.isArray(products) ? products.length : 0,

      activeProducts: Array.isArray(products)
        ? products.filter(p => p.is_active).length
        : 0,

      ordersByStatus: Array.isArray(orders) ? orders.reduce((acc, o) => {
        acc[o.status] = (acc[o.status] || 0) + 1;
        return acc;
      }, {}) : {},

      recentOrders: Array.isArray(orders)
        ? [...orders]
            .filter(o => {
              if (!recentOrderSearch) return true;
              const searchLower = recentOrderSearch.toLowerCase();
              const customerName = (o.user_name ?? o.profiles?.name ?? o.user_id ?? 'Customer').toLowerCase();
              const orderId = String(o.id).toLowerCase();
              return customerName.includes(searchLower) || orderId.includes(searchLower);
            })
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
            .slice(0, 5)
        : [],
    };

    return (
      <div className="space-y-6">
        <style>{`@keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.8; } }`}</style>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#111111] border border-primary-accent/20 rounded-xl p-5 glow-orange">
            <p className="text-gray-400 text-sm mb-1">Total Revenue</p>
            <p className="text-3xl font-bold text-white">₹{computedStats.totalRevenue.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-[#111111] border border-primary-accent/20 rounded-xl p-5 glow-orange">
            <p className="text-gray-400 text-sm mb-1">Revenue This Month</p>
            <p className="text-3xl font-bold text-white">₹{computedStats.monthlyRevenue.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-[#111111] border border-primary-accent/20 rounded-xl p-5 glow-orange">
            <p className="text-gray-400 text-sm mb-1">Avg Order Value</p>
            <p className="text-3xl font-bold text-white">
              ₹{computedStats.totalOrders > 0 ? Math.round(computedStats.totalRevenue / computedStats.totalOrders).toLocaleString('en-IN') : 0}
            </p>
          </div>
          <div className="bg-[#111111] border border-primary-accent/20 rounded-xl p-5 glow-orange">
            <p className="text-gray-400 text-sm mb-1">Total Users</p>
            <p className="text-3xl font-bold text-white">{computedStats.totalUsers}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
              <h3 className="font-bold text-lg flex items-center gap-2"><Clock size={20} className="text-primary-accent"/> Recent Orders</h3>
              <input
                type="text"
                placeholder="Search orders..."
                value={recentOrderSearch}
                onChange={(e) => setRecentOrderSearch(e.target.value)}
                className="w-full sm:w-64 bg-[#1A1A1A] border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-accent"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-800">
                    <th className="pb-2">Order ID</th>
                    <th className="pb-2">Customer</th>
                    <th className="pb-2">Amount</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {computedStats.recentOrders.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="py-4 text-center text-gray-500">
                        No recent orders
                      </td>
                    </tr>
                  ) : (
                    computedStats.recentOrders.map(order => (
                      <tr key={order.id} className="border-b border-gray-800/50">
                        <td className="py-3 text-gray-400">#{String(order.id).slice(0, 8)}</td>
                        <td className="py-3 font-medium">{order.user_name ?? order.profiles?.name ?? order.user_id?.slice(0, 8) ?? 'Customer'}</td>
                        <td className="py-3">₹{parseFloat(order.total_amount || 0).toLocaleString('en-IN')}</td>
                        <td className="py-3">
                          <span style={{
                            color: order.status === 'delivered' ? '#22c55e'
                                 : order.status === 'cancelled' ? '#ef4444'
                                 : '#FF6B00',
                            fontWeight: 600,
                            textTransform: 'capitalize'
                          }}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><TrendingUp size={20} className="text-primary-accent"/> Catalog Overview</h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between p-4 bg-[#1A1A1A] rounded-lg items-center">
                <span className="text-gray-400">Total Products</span>
                <span className="text-xl font-bold">{computedStats.totalProducts}</span>
              </div>
              <div className="flex justify-between p-4 bg-[#1A1A1A] rounded-lg items-center">
                <span className="text-gray-400">Active Products</span>
                <span className="text-xl font-bold text-green-400">{computedStats.activeProducts}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderOrders = () => {
    if (loadingOrders) return <div className="flex justify-center p-12"><div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div></div>;
    
    const filteredOrders = (orders || []).filter(order => {
      const searchMatch = orderSearch === '' || 
        String(order.id).toLowerCase().includes((orderSearch || '').toLowerCase()) || 
        (order.profiles?.name && String(order.profiles.name).toLowerCase().includes((orderSearch || '').toLowerCase()));
      const filterMatch = orderFilter === 'all' || order.status === orderFilter;
      return searchMatch && filterMatch;
    });

    return (
      <div className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden min-h-[500px]">
        <div className="p-6 border-b border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-xl font-bold capitalize">Orders Management</h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Search by ID or Name..." 
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              className="bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary-accent w-full sm:w-64"
            />
            <select 
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              className="bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary-accent w-full sm:w-auto"
            >
              <option value="all">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xs uppercase text-gray-500 tracking-wider">
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer Name</th>
                <th className="p-3">Total Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? filteredOrders.map(order => (
                <tr key={order.id} className="border-b border-gray-800/50 hover:bg-[#1A1A1A] transition-colors cursor-pointer" onClick={() => { setSelectedOrder(order); setIsOrderDetailsModalOpen(true); }}>
                  <td className="p-3 font-mono text-gray-400">#{order.id.slice(0,8)}</td>
                  <td className="p-3 font-medium">{order.profiles?.name || 'Unknown'}</td>
                  <td className="p-3">₹{order.total_amount}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${order.status === 'delivered' ? 'bg-green-500/10 text-green-400' : order.status === 'cancelled' ? 'bg-red-500/10 text-red-400' : 'bg-primary-accent/10 text-primary-accent'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3 text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <select 
                      value={order.status} 
                      onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                      className={`bg-[#222] border border-gray-700 rounded px-2 py-1 outline-none focus:border-primary-accent text-white ${order.status === 'delivered' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      disabled={order.status === 'delivered'}
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              )) : <tr><td colSpan="6" className="p-6 text-center text-gray-500">No orders found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderProducts = () => {
    if (loadingProducts) return <div className="flex justify-center p-12"><div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div></div>;

    const filteredProducts = (products || []).filter(prod => 
      productSearch === '' || String(prod.name || '').toLowerCase().includes((productSearch || '').toLowerCase())
    );

    return (
      <div className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden min-h-[500px]">
        <div className="p-6 border-b border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-xl font-bold capitalize">Inventory Management</h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              className="bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary-accent w-full sm:w-64"
            />
            <button onClick={openAddProduct} className="flex shrink-0 items-center gap-2 px-4 py-2 bg-primary-accent text-black font-bold rounded-lg hover:bg-[#ff8a00] transition-colors">
              <Plus size={16} /> Add New Product
            </button>
          </div>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xs uppercase text-gray-500 tracking-wider">
                <th className="p-3">Product Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? filteredProducts.map(prod => (
                <tr key={prod.id} className="border-b border-gray-800/50 hover:bg-[#1A1A1A] transition-colors">
                  <td className="p-3 font-medium">{prod.name}</td>
                  <td className="p-3 text-gray-400">{prod.category || 'Other'}</td>
                  <td className="p-3">₹{prod.price}</td>
                  <td className="p-3"><span className={prod.stock < 5 ? 'text-red-400 font-bold' : ''}>{prod.stock}</span></td>
                  <td className="p-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${prod.is_active ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                      {prod.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-3">
                      <button onClick={() => openEditProduct(prod)} className="text-gray-400 hover:text-primary-accent transition-colors" title="Edit"><Edit2 size={16}/></button>
                      <button onClick={() => handleDeleteProduct(prod.id)} className="text-gray-400 hover:text-red-500 transition-colors" title="Delete"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </tr>
              )) : <tr><td colSpan="6" className="p-6 text-center text-gray-500">No products found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderUsers = () => {
    console.log('[Debug] Rendering section: users');
    console.log('[Debug] Data length:', users.length);
    console.log('[Debug] First item:', users[0]);
    if (loadingUsers) return <div className="flex justify-center p-12"><div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div></div>;

    const adminUsers = users.filter(u => u.role === 'admin' && (u.name?.toLowerCase().includes(adminUserSearch.toLowerCase()) || u.email?.toLowerCase().includes(adminUserSearch.toLowerCase())));
    const customerUsers = users.filter(u => u.role !== 'admin' && (u.name?.toLowerCase().includes(customerUserSearch.toLowerCase()) || u.email?.toLowerCase().includes(customerUserSearch.toLowerCase())));

    const renderUserTable = (userList, title, searchValue, setSearchValue) => (
      <div className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-bold capitalize">{title} ({userList.length})</h2>
          <div className="relative w-full sm:w-64">
            <input 
              type="text" 
              placeholder={`Search ${title.toLowerCase()}...`}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:border-primary-accent text-sm"
            />
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          </div>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xs uppercase text-gray-500 tracking-wider">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Address</th>
                <th className="p-3">Join Date</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {userList && userList.length > 0 ? userList.map(u => (
                <tr key={u.id} className="border-b border-gray-800/50 hover:bg-[#1A1A1A] transition-colors">
                  <td className="p-3 font-medium">{u.name || 'User'}</td>
                  <td className="p-3 text-gray-400">{u.email}</td>
                  <td className="p-3 text-gray-400">{u.phone || '-'}</td>
                  <td className="p-3 text-gray-400 truncate max-w-[200px]">{u.address || '-'}</td>
                  <td className="p-3 text-xs text-gray-500">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="p-3">
                    {user.id !== u.id && (
                      <div className="flex gap-3">
                        <button onClick={() => openEditUser(u)} className="text-[#FF6B00] border border-[#FF6B00] hover:bg-[#FF6B00] hover:text-black p-1.5 rounded transition-colors" title="Edit"><Edit2 size={14}/></button>
                        <button onClick={() => handleDeleteUser(u.id, u.name)} className="text-red-500 border border-red-500 hover:bg-red-500 hover:text-white p-1.5 rounded transition-colors" title="Delete"><Trash2 size={14}/></button>
                      </div>
                    )}
                  </td>
                </tr>
              )) : <tr><td colSpan="6" className="p-6 text-center text-gray-500">No {title.toLowerCase()} found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );

    return (
      <div>
        {renderUserTable(adminUsers, 'Admin Users', adminUserSearch, setAdminUserSearch)}
        {renderUserTable(customerUsers, 'Customer Users', customerUserSearch, setCustomerUserSearch)}
      </div>
    );
  };

  const renderRequests = () => {
    if (loadingRequests) return <div className="flex justify-center p-12"><div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div></div>;

    return (
      <div className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden min-h-[500px]">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold capitalize">Contact Requests</h2>
        </div>
        <div className="p-6">
          {requests && requests.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {requests.map(req => (
                <div key={req.id} className={`p-5 rounded-xl border transition-colors ${req.is_read ? 'bg-[#1A1A1A] border-gray-800' : 'bg-[#222222] border-primary-accent/50 shadow-[0_0_15px_rgba(255,107,0,0.1)]'}`}>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg truncate pr-2" title={req.name}>{req.name}</h3>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => handleMarkRequestRead(req.id, req.is_read)} className={`p-1.5 rounded transition-colors ${req.is_read ? 'text-gray-500 hover:text-white' : 'text-primary-accent bg-primary-accent/10 hover:bg-primary-accent hover:text-black'}`} title={req.is_read ? "Mark as unread" : "Mark as read"}>
                        <Check size={16} />
                      </button>
                      <button onClick={() => handleDeleteRequest(req.id)} className="text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white p-1.5 rounded transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1 mb-4 text-sm">
                    <p className="text-gray-400 flex items-center gap-2"><Mail size={14} className="text-gray-500 shrink-0"/> <a href={`mailto:${req.email}`} className="hover:text-primary-accent hover:underline truncate">{req.email}</a></p>
                    {req.mobile && <p className="text-gray-400 flex items-center gap-2"><Phone size={14} className="text-gray-500 shrink-0"/> <a href={`tel:${req.mobile}`} className="hover:text-primary-accent hover:underline truncate">{req.mobile}</a></p>}
                  </div>
                  <div className="bg-[#111111] p-3 rounded-lg text-sm text-gray-300 whitespace-pre-wrap max-h-[150px] overflow-y-auto custom-scrollbar">
                    {req.message}
                  </div>
                  <div className="mt-4 text-xs text-gray-500 text-right">
                    {new Date(req.created_at).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 text-gray-500">No contact requests found.</div>
          )}
        </div>
      </div>
    );
  };

  const renderReviews = () => {
    if (loadingReviews) return <div className="flex justify-center p-12"><div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div></div>;

    return (
      <div className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden min-h-[500px]">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold capitalize">Customer Reviews</h2>
        </div>
        <div className="p-6">
          {reviews && reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map(rev => (
                <div key={rev.id} className="p-5 rounded-xl border bg-[#1A1A1A] border-gray-800 hover:border-primary-accent/50 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div className="truncate pr-2">
                      <h3 className="font-bold text-lg truncate" title={rev.products?.name}>{rev.products?.name}</h3>
                      <p className="text-sm text-gray-400 truncate">by {rev.profiles?.name || 'Customer'}</p>
                    </div>
                    <button onClick={() => handleDeleteReview(rev.id)} className="shrink-0 text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white p-1.5 rounded transition-colors" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} className={star <= rev.rating ? 'fill-[#FF6B00] text-[#FF6B00]' : 'text-gray-600'} />
                    ))}
                    <span className="ml-2 text-sm font-bold text-primary-accent">{rev.rating}</span>
                  </div>
                  {rev.comment && (
                    <div className="bg-[#111111] p-3 rounded-lg text-sm text-gray-300 whitespace-pre-wrap max-h-[100px] overflow-y-auto custom-scrollbar">
                      {rev.comment}
                    </div>
                  )}
                  <div className="mt-4 text-xs text-gray-500 text-right">
                    {new Date(rev.created_at).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 text-gray-500">No reviews found.</div>
          )}
        </div>
      </div>
    );
  };



  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans flex flex-col lg:flex-row">
      <aside className="w-full lg:w-64 bg-[#111111] border-r border-primary-accent/20 lg:h-screen lg:sticky lg:top-0 flex flex-col">
        <div className="p-6 border-b border-primary-accent/20 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-primary-accent text-black flex items-center justify-center font-bold text-3xl mb-4">A</div>
          <h1 className="font-bold text-lg text-center">Admin Portal</h1>
          <p className="text-xs text-gray-400 text-center">{user?.email}</p>
        </div>
        <nav className="flex-1 py-6 overflow-y-auto hidden lg:block">
          <ul className="space-y-2 px-4">
            {TABS.map(tab => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveSection(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    activeSection === tab.id ? 'bg-primary-accent/20 text-primary-accent' : 'text-gray-400 hover:bg-[#1A1A1A] hover:text-white'
                  }`}
                >
                  <tab.icon size={20} className="shrink-0" />
                  <span className="font-medium text-left whitespace-nowrap">{tab.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex overflow-x-auto p-4 lg:hidden space-x-2 border-b border-gray-800">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                  activeSection === tab.id ? 'bg-primary-accent/20 text-primary-accent' : 'text-gray-400 hover:bg-[#1A1A1A] hover:text-white'
                }`}
              >
                <tab.icon size={16} className="shrink-0" />
                <span className="font-medium whitespace-nowrap">{tab.label}</span>
              </button>
            ))}
        </div>
        <div className="p-4 border-t border-primary-accent/20 mt-auto flex flex-col gap-2">
          <Link to="/" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#1A1A1A] hover:bg-[#222] text-white rounded-xl transition-colors text-sm font-medium">
            <ArrowLeft size={16} /> Back to Store
          </Link>
          <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors text-sm font-medium">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 lg:p-8 overflow-y-auto relative">
        <SectionErrorBoundary>
          {activeSection === 'dashboard' && renderDashboard()}
          {activeSection === 'orders' && renderOrders()}
          {activeSection === 'products' && renderProducts()}
          {activeSection === 'users' && renderUsers()}
          {activeSection === 'requests' && renderRequests()}
          {activeSection === 'reviews' && renderReviews()}
        </SectionErrorBoundary>
      </main>

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-primary-accent/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center sticky top-0 bg-[#111111] z-10">
              <h2 className="text-xl font-bold">{editingProductId ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setIsProductModalOpen(false)} className="text-gray-400 hover:text-white transition-colors"><X size={24}/></button>
            </div>
            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm text-gray-400">Product Name *</label>
                  <input required type="text" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent" />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm text-gray-400">Description</label>
                  <textarea rows="3" value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent"></textarea>
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Category</label>
                  <select required value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent">
                    <option value="" disabled>Choose your category</option>
                    <optgroup label="Homepage component categories">
                      <option value="Electronics & Power">Electronics &amp; Power</option>
                      <option value="Structure & Accessories">Structure &amp; Accessories</option>
                      <option value="Tools & Utility Parts">Tools &amp; Utility Parts</option>
                      <option value="Custom Robotic Attachments">Custom Robotic Attachments</option>
                      <option value="Motor & Motion">Motor &amp; Motion</option>
                      <option value="Sensor Mounts & Holders">Sensor Mounts &amp; Holders</option>
                      <option value="Electronics Mounting">Electronics Mounting</option>
                    </optgroup>
                    <optgroup label="Other product categories">
                      <option value="DIY Electronics">DIY Electronics</option>
                      <option value="Robotics Kits">Robotics Kits</option>
                      <option value="AI and IoT Kits">AI and IoT Kits</option>
                    </optgroup>
                    {productForm.category && ![
                      'Electronics & Power',
                      'Structure & Accessories',
                      'Tools & Utility Parts',
                      'Custom Robotic Attachments',
                      'Motor & Motion',
                      'Sensor Mounts & Holders',
                      'Electronics Mounting',
                      'DIY Electronics',
                      'Robotics Kits',
                      'AI and IoT Kits'
                    ].includes(productForm.category) && (
                      <option value={productForm.category}>{productForm.category} (current category)</option>
                    )}
                  </select>
                  <p className="text-xs text-gray-500">Choose a homepage category to show this product when visitors open that card.</p>
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Product Image (PNG/JPEG only, Max 550KB) {editingProductId && <span className="text-xs text-gray-500">(Leave empty to keep current)</span>}</label>
                  <input 
                    type="file" 
                    accept="image/png, image/jpeg"
                    onChange={e => {
                      const file = e.target.files[0];
                      if (file) {
                        if (file.type !== 'image/png' && file.type !== 'image/jpeg') {
                          showToast('Only PNG and JPEG images are allowed', 'error');
                          e.target.value = null;
                          setImageFile(null);
                          return;
                        }
                        if (file.size > 550 * 1024) {
                          showToast('Image size must be less than 550KB', 'error');
                          e.target.value = null;
                          setImageFile(null);
                          return;
                        }
                        setImageFile(file);
                      }
                    }} 
                    className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-accent file:text-black hover:file:bg-[#ff8a00] cursor-pointer" 
                  />
                  {editingProductId && productForm.image_url && !imageFile && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                      <img src={productForm.image_url} alt="Current" className="w-10 h-10 object-cover rounded border border-gray-700" />
                      <span>Current image</span>
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Price Without GST (₹) *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={productForm.price_without_gst}
                    onChange={(e) => {
                      const rawValue = e.target.value;
                      const nextBasePrice = rawValue === '' ? '' : rawValue;
                      const nextPrice = safeNumericValue(nextBasePrice, 0);
                      setProductForm({
                        ...productForm,
                        price: nextBasePrice,
                        price_without_gst: nextBasePrice,
                        price_with_gst: calculatePriceWithGST(nextPrice, productForm.gst_percentage || 0)
                      });
                    }}
                    className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">GST (%)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={productForm.gst_percentage}
                    onChange={(e) => {
                      const rawValue = e.target.value;
                      const nextGstValue = rawValue === '' ? '' : rawValue;
                      const gstNumber = safeNumericValue(nextGstValue, 0);
                      setProductForm({
                        ...productForm,
                        gst_percentage: nextGstValue,
                        price_with_gst: calculatePriceWithGST(productForm.price_without_gst || productForm.price || 0, gstNumber)
                      });
                    }}
                    className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Price With GST (₹)</label>
                  <input
                    type="text"
                    value={productForm.price_with_gst === '' ? '' : formatCurrencyValue(productForm.price_with_gst)}
                    readOnly
                    className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white opacity-90 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Stock *</label>
                  <input required type="number" min="0" value={productForm.stock} onChange={e => setProductForm({...productForm, stock: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent" />
                </div>

              </div>
              
              {/* Kit Parts Section */}
              <div className="border-t border-gray-800 pt-4 mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">Included Kit Parts</h3>
                  <button 
                    type="button" 
                    onClick={() => {
                      const newPart = { id: `part_${Date.now()}_${Math.random().toString(36).substring(7)}`, name: '', price: '', stock: '' };
                      setProductForm({...productForm, included_parts: [...(productForm.included_parts || []), newPart]});
                    }}
                    className="flex items-center gap-1 px-3 py-1 bg-[#1A1A1A] border border-gray-700 hover:border-primary-accent rounded text-sm transition-colors"
                  >
                    <Plus size={14} /> Add Part
                  </button>
                </div>
                <p className="text-xs text-gray-500 mb-3">
                  Add multiple components to this product. They will be previewed together on its product card.
                </p>
                
                {productForm.included_parts && productForm.included_parts.length > 0 ? (
                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
                    {productForm.included_parts.map((part, index) => (
                      <div key={part.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 bg-[#1A1A1A] border border-gray-800 rounded-lg relative group">
                        <button 
                          type="button"
                          onClick={() => {
                            const newParts = productForm.included_parts.filter(p => p.id !== part.id);
                            setProductForm({...productForm, included_parts: newParts});
                          }}
                          className="absolute top-2 right-2 text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={16} />
                        </button>
                        <div className="sm:col-span-6 space-y-1">
                          <label className="text-xs text-gray-400">Part Name *</label>
                          <input required type="text" value={part.name} onChange={e => {
                            const newParts = [...productForm.included_parts];
                            newParts[index].name = e.target.value;
                            setProductForm({...productForm, included_parts: newParts});
                          }} className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-accent" />
                        </div>
                        <div className="sm:col-span-3 space-y-1">
                          <label className="text-xs text-gray-400">Price (₹) *</label>
                          <input required type="text" inputMode="decimal" value={part.price} onChange={e => {
                            const newParts = [...productForm.included_parts];
                            newParts[index].price = e.target.value;
                            setProductForm({...productForm, included_parts: newParts});
                          }} className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-accent" />
                        </div>
                        <div className="sm:col-span-3 space-y-1">
                          <label className="text-xs text-gray-400">Stock *</label>
                          <input required type="number" min="0" value={part.stock} onChange={e => {
                            const newParts = [...productForm.included_parts];
                            newParts[index].stock = e.target.value;
                            setProductForm({...productForm, included_parts: newParts});
                          }} className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-accent" />
                        </div>
                        <div className="sm:col-span-12 space-y-1">
                          <label className="text-xs text-gray-400">Part Image (PNG/JPEG only, Max 250KB) {part.image_url && <span className="text-[10px] text-gray-500">(Leave empty to keep current)</span>}</label>
                          <input 
                            type="file" 
                            accept="image/png, image/jpeg"
                            onChange={e => {
                              const file = e.target.files[0];
                              if (file) {
                                if (file.type !== 'image/png' && file.type !== 'image/jpeg') {
                                  showToast('Only PNG and JPEG images are allowed', 'error');
                                  e.target.value = null;
                                  return;
                                }
                                if (file.size > 250 * 1024) {
                                  showToast('Part image size must be less than 250KB', 'error');
                                  e.target.value = null;
                                  return;
                                }
                                setPartImageFiles({...partImageFiles, [part.id]: file});
                              }
                            }} 
                            className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-accent file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary-accent file:text-black hover:file:bg-[#ff8a00] cursor-pointer" 
                          />
                          {part.image_url && !partImageFiles[part.id] && (
                            <div className="mt-1 flex items-center gap-2 text-[10px] text-gray-400">
                              <img src={part.image_url} alt="Part" className="w-6 h-6 object-cover rounded border border-gray-700" />
                              <span>Current image</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No individual parts added to this product.</p>
                )}
              </div>
              <div className="pt-6 flex gap-3 justify-end border-t border-gray-800 mt-6">
                <button type="button" onClick={() => setIsProductModalOpen(false)} className="px-6 py-2 rounded-lg text-gray-400 hover:bg-gray-800 transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary-accent text-black font-bold rounded-lg hover:bg-[#ff8a00] transition-colors shadow-[0_0_15px_rgba(255,107,0,0.4)]">
                  {editingProductId ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-primary-accent/30 rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-[#111111] rounded-t-2xl">
              <h2 className="text-xl font-bold">Edit User</h2>
              <button onClick={() => setIsUserModalOpen(false)} className="text-gray-400 hover:text-white transition-colors"><X size={24}/></button>
            </div>
            <form onSubmit={handleSaveUser} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm text-gray-400">Email (Read Only)</label>
                <input type="text" value={editingUserEmail} disabled className="w-full bg-[#1A1A1A] border border-gray-800 rounded-lg px-4 py-2 text-gray-500 cursor-not-allowed" />
              </div>
              <div className="space-y-1">
                <label className="text-sm text-gray-400">Name</label>
                <input type="text" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent" />
              </div>
              <div className="space-y-1">
                <label className="text-sm text-gray-400">Phone</label>
                <input type="text" value={userForm.phone} onChange={e => setUserForm({...userForm, phone: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent" />
              </div>
              <div className="space-y-1">
                <label className="text-sm text-gray-400">Address</label>
                <textarea rows="3" value={userForm.address} onChange={e => setUserForm({...userForm, address: e.target.value})} className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-accent"></textarea>
              </div>
              
              <div className="pt-6 flex gap-3 justify-end border-t border-gray-800 mt-6">
                <button type="button" onClick={() => setIsUserModalOpen(false)} className="px-6 py-2 rounded-lg text-gray-400 hover:bg-gray-800 transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary-accent text-black font-bold rounded-lg hover:bg-[#ff8a00] transition-colors shadow-[0_0_15px_rgba(255,107,0,0.4)]">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {isOrderDetailsModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-primary-accent/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center sticky top-0 bg-[#111111] z-10">
              <h2 className="text-xl font-bold flex items-center gap-2">
                Order <span className="text-primary-accent">#{selectedOrder.id.slice(0, 8)}</span>
              </h2>
              <button onClick={() => { setIsOrderDetailsModalOpen(false); setSelectedOrder(null); }} className="text-gray-400 hover:text-white transition-colors">
                <X size={24}/>
              </button>
            </div>
            
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-[#1A1A1A] p-5 rounded-xl border border-gray-800">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2"><UsersIcon size={16}/> Customer Details</h3>
                  <div className="space-y-3 text-sm">
                    <p><span className="text-gray-500">Name:</span> <span className="font-medium text-white">{selectedOrder.profiles?.name || 'Unknown'}</span></p>
                    <p><span className="text-gray-500">Email:</span> <span className="text-white break-all">{selectedOrder.profiles?.email || '-'}</span></p>
                    <p><span className="text-gray-500">Phone:</span> <span className="text-white">{selectedOrder.profiles?.phone || '-'}</span></p>
                    <p><span className="text-gray-500">Address:</span> <span className="text-white whitespace-pre-wrap">{selectedOrder.profiles?.address || '-'}</span></p>
                  </div>
                </div>
                
                <div className="bg-[#1A1A1A] p-5 rounded-xl border border-gray-800">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2"><ShoppingBag size={16}/> Order Summary</h3>
                  <div className="space-y-3 text-sm">
                    <p><span className="text-gray-500">Order ID:</span> <span className="font-mono text-gray-300">{selectedOrder.id}</span></p>
                    <p><span className="text-gray-500">Date:</span> <span className="text-white">{new Date(selectedOrder.created_at).toLocaleString()}</span></p>
                    <p><span className="text-gray-500">Total Amount:</span> <span className="font-bold text-primary-accent text-lg">₹{selectedOrder.total_amount}</span></p>
                    <p className="flex items-center gap-2">
                      <span className="text-gray-500">Status:</span>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${selectedOrder.status === 'delivered' ? 'bg-green-500/10 text-green-400' : selectedOrder.status === 'cancelled' ? 'bg-red-500/10 text-red-400' : 'bg-primary-accent/10 text-primary-accent'}`}>
                        {selectedOrder.status}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 overflow-hidden">
                  <div className="p-4 border-b border-gray-800 bg-[#1A1A1A]">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2"><Package size={16}/> Order Items & Components</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    {(() => {
                      let items = [];
                      try {
                        items = typeof selectedOrder.items === 'string' ? JSON.parse(selectedOrder.items) : selectedOrder.items;
                      } catch(e) {
                        items = [];
                      }
                      
                      if (!items || items.length === 0) {
                        return <p className="text-gray-500 italic text-sm">No items found for this order.</p>;
                      }
                      
                      return items.map((item, idx) => {
                        const product = products.find(p => p.id === item.product_id);
                        
                        return (
                          <div key={idx} className="bg-[#111111] border border-gray-700 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h4 className="font-bold text-base text-white">{item.name}</h4>
                                <p className="text-xs text-gray-500 font-mono mt-1">ID: {item.product_id}</p>
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-primary-accent">₹{item.price}</div>
                                <div className="text-xs text-gray-400">Qty: {item.quantity || 1}</div>
                              </div>
                            </div>
                            
                            {/* Included Components */}
                            {product && product.included_parts && product.included_parts.length > 0 ? (
                              <div className="mt-4 pt-3 border-t border-gray-800">
                                <h5 className="text-xs font-bold text-gray-400 mb-2 uppercase">Included Components (From Catalog)</h5>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {product.included_parts.map((part) => (
                                    <div key={part.id} className="flex items-center gap-2 bg-[#1A1A1A] p-2 rounded border border-gray-800">
                                      {part.image_url ? (
                                        <img src={part.image_url} alt={part.name} className="w-8 h-8 object-cover rounded bg-black" />
                                      ) : (
                                        <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
                                          <Package size={14} className="text-gray-500" />
                                        </div>
                                      )}
                                      <div>
                                        <p className="text-xs font-medium text-white">{part.name}</p>
                                        <p className="text-[10px] text-gray-500">Qty included: 1</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div className="mt-3 pt-3 border-t border-gray-800">
                                <p className="text-xs text-gray-500 italic">No components specified for this product.</p>
                              </div>
                            )}
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}



    </div>
  );
};

export default AdminDashboard;
