import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? process.env.REACT_APP_API_URL 
    : '',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  verify: () => api.get('/api/auth/verify')
};

export const servicesAPI = {
  getAll: () => api.get('/api/services'),
  getBySlug: (slug) => api.get(`/api/services/${slug}`),
  getById: (id) => api.get(`/api/services/${id}`),
  create: (data) => api.post('/api/services', data),
  update: (id, data) => api.put(`/api/services/${id}`, data),
  delete: (id) => api.delete(`/api/services/${id}`),
  getByCategory: (category) => api.get(`/api/services/category/${category}`),
  getFeatured: () => api.get('/api/services/featured')
};

export const projectsAPI = {
  getAll: () => api.get('/api/projects'),
  getById: (id) => api.get(`/api/projects/${id}`),
  create: (data) => api.post('/api/projects', data),
  update: (id, data) => api.put(`/api/projects/${id}`, data),
  delete: (id) => api.delete(`/api/projects/${id}`),
  getFeatured: () => api.get('/api/projects/featured')
};

export const teamAPI = {
  getAll: () => api.get('/api/team'),
  getById: (id) => api.get(`/api/team/${id}`),
  create: (data) => api.post('/api/team', data),
  update: (id, data) => api.put(`/api/team/${id}`, data),
  delete: (id) => api.delete(`/api/team/${id}`)
};

export const blogAPI = {
  getAll: () => api.get('/api/blog'),
  getPublished: () => api.get('/api/blog/published'),
  getById: (id) => api.get(`/api/blog/${id}`),
  getBySlug: (slug) => api.get(`/api/blog/${slug}`),
  create: (data) => api.post('/api/blog', data),
  update: (id, data) => api.put(`/api/blog/${id}`, data),
  delete: (id) => api.delete(`/api/blog/${id}`),
  getFeatured: () => api.get('/api/blog/featured')
};

export const testimonialsAPI = {
  getAll: () => api.get('/api/testimonials'),
  getById: (id) => api.get(`/api/testimonials/${id}`),
  create: (data) => api.post('/api/testimonials', data),
  update: (id, data) => api.put(`/api/testimonials/${id}`, data),
  delete: (id) => api.delete(`/api/testimonials/${id}`)
};

export const contactAPI = {
  getAll: () => api.get('/api/contact'),
  getById: (id) => api.get(`/api/contact/${id}`),
  create: (data) => api.post('/api/contact', data),
  delete: (id) => api.delete(`/api/contact/${id}`)
};

export const visitorsAPI = {
  getAll: () => api.get('/api/visitors'),
  track: (data) => api.post('/api/visitors', data),
  getStats: () => api.get('/api/visitors/stats'),
  getUnique: () => api.get('/api/visitors/unique'),
};

export const categoriesAPI = {
  getAll: () => api.get('/api/categories'),
  getAllAdmin: () => api.get('/api/categories/all'),
  getByType: (type) => api.get(`/api/categories/${type}`),
  getTypes: () => api.get('/api/categories/types/all'),
  create: (data) => api.post('/api/categories', data),
  update: (id, data) => api.put(`/api/categories/${id}`, data),
  delete: (id) => api.delete(`/api/categories/${id}`)
};

export const uploadAPI = {
  uploadImage: (formData) => api.post('/api/upload/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
};

export default api; 