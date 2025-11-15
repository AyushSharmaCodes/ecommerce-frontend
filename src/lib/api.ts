import axios from 'axios';

// Base URL for your Spring Boot backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      const { state } = JSON.parse(authStorage);
      if (state?.token) {
        config.headers.Authorization = `Bearer ${state.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - clear auth and redirect to login
      localStorage.removeItem('auth-storage');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints mapping for backend integration
export const endpoints = {
  // Auth
  login: '/auth/login',
  register: '/auth/register',
  verifyOtp: '/auth/verify-otp',
  
  // Products
  getProducts: '/products',
  getProduct: (id: string) => `/products/${id}`,
  createProduct: '/admin/products',
  updateProduct: (id: string) => `/admin/products/${id}`,
  deleteProduct: (id: string) => `/admin/products/${id}`,
  updateInventory: (id: string) => `/admin/products/${id}/inventory`,
  
  // Events
  getEvents: '/events',
  getEvent: (id: string) => `/events/${id}`,
  createEvent: '/admin/events',
  updateEvent: (id: string) => `/admin/events/${id}`,
  deleteEvent: (id: string) => `/admin/events/${id}`,
  registerEvent: (id: string) => `/events/${id}/register`,
  getEventRegistrations: (id: string) => `/admin/events/${id}/registrations`,
  
  // Blogs
  getBlogs: '/blogs',
  getBlog: (id: string) => `/blogs/${id}`,
  createBlog: '/admin/blogs',
  updateBlog: (id: string) => `/admin/blogs/${id}`,
  deleteBlog: (id: string) => `/admin/blogs/${id}`,
  
  // Cart & Orders
  createOrder: '/orders',
  getOrders: '/orders',
  getOrder: (id: string) => `/orders/${id}`,
  updateOrderStatus: (id: string) => `/admin/orders/${id}/status`,
  updatePaymentStatus: (id: string) => `/admin/orders/${id}/payment`,
  
  // Donate
  donate: '/donations',
  
  // Newsletter
  subscribe: '/newsletter/subscribe',
  
  // Gallery
  getGalleryImages: '/gallery/images',
  getGalleryVideos: '/gallery/videos',
  createGalleryImage: '/admin/gallery/images',
  updateGalleryImage: (id: string) => `/admin/gallery/images/${id}`,
  deleteGalleryImage: (id: string) => `/admin/gallery/images/${id}`,
  createGalleryVideo: '/admin/gallery/videos',
  updateGalleryVideo: (id: string) => `/admin/gallery/videos/${id}`,
  deleteGalleryVideo: (id: string) => `/admin/gallery/videos/${id}`,
  
  // User Profile
  updateProfile: '/users/profile',
  addAddress: '/users/addresses',
  updateAddress: (id: string) => `/users/addresses/${id}`,
  deleteAddress: (id: string) => `/users/addresses/${id}`,
  
  // Settings (Admin)
  getSettings: '/admin/settings',
  updateSettings: '/admin/settings',
  
  // User Management (Admin)
  getAllUsers: '/admin/users',
  getUserOrders: (userId: string) => `/admin/users/${userId}/orders`,
  createAdminUser: '/admin/users',
  updateUserRole: (userId: string) => `/admin/users/${userId}/role`,
};
