import apiClient from '../utils/apiClient';

// Auth
export const loginUser = (email, password) => apiClient.post('/auth/login', { email, password }).then(r => r.data);
export const registerUser = (name, email, phone, password) => apiClient.post('/auth/register', { name, email, phone, password }).then(r => r.data);
export const getMe = () => apiClient.get('/auth/me').then(r => r.data);

// Products
export const getProducts = () => apiClient.get('/products').then(r => r.data);
export const getProduct = (id) => apiClient.get(`/products/${id}`).then(r => r.data);

// Team
export const getTeam = () => apiClient.get('/team').then(r => r.data);

// Customer
export const getMyOrders = () => apiClient.get('/orders/my').then(r => r.data);
export const getProfile = () => apiClient.get('/profile').then(r => r.data);
export const updateProfile = (data) => apiClient.put('/profile', data).then(r => r.data);
export const submitReview = (data) => apiClient.post('/reviews', data).then(r => r.data);
export const createOrder = (items) => apiClient.post('/payment/create-order', { items }).then(r => r.data);
export const verifyPayment = (data) => apiClient.post('/payment/verify', data).then(r => r.data);

// Admin
export const adminGetProducts = () => apiClient.get('/admin/products').then(r => r.data);
export const adminAddProduct = (data) => apiClient.post('/admin/products', data).then(r => r.data);
export const adminUpdateProduct = (id, data) => apiClient.put(`/admin/products/${id}`, data).then(r => r.data);
export const adminDeleteProduct = (id) => apiClient.delete(`/admin/products/${id}`).then(r => r.data);

export const adminGetOrders = () => apiClient.get('/admin/orders').then(r => r.data);
export const adminUpdateOrderStatus = (id, status) => apiClient.put(`/admin/orders/${id}/status`, { status }).then(r => r.data);

export const adminGetUsers = () => apiClient.get('/admin/users').then(r => r.data);
export const adminUpdateUser = (id, data) => apiClient.put(`/admin/users/${id}`, data).then(r => r.data);
export const adminDeleteUser = (id) => apiClient.delete(`/admin/users/${id}`).then(r => r.data);

export const adminGetStats = () => apiClient.get('/admin/stats').then(r => r.data);

// Contact Requests
export const submitContactRequest = (data) => apiClient.post('/contact-requests', data).then(r => r.data);
export const adminGetRequests = () => apiClient.get('/admin/requests').then(r => r.data);
export const adminMarkRequestRead = (id, is_read) => apiClient.put(`/admin/requests/${id}/read`, { is_read }).then(r => r.data);
export const adminDeleteRequest = (id) => apiClient.delete(`/admin/requests/${id}`).then(r => r.data);

// Reviews
export const adminGetReviews = () => apiClient.get('/admin/reviews').then(r => r.data);
export const adminDeleteReview = (id) => apiClient.delete(`/admin/reviews/${id}`).then(r => r.data);

// Team Members
export const adminGetTeam = () => apiClient.get('/admin/team').then(r => r.data);
export const adminAddTeamMember = (data) => apiClient.post('/admin/team', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
export const adminUpdateTeamMember = (id, data) => apiClient.put(`/admin/team/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
export const adminDeleteTeamMember = (id) => apiClient.delete(`/admin/team/${id}`).then(r => r.data);

