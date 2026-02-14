import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Projects API
export const projectsAPI = {
    getAll: () => api.get('/projects'),
    getFeatured: () => api.get('/projects/featured'),
    getById: (id) => api.get(`/projects/${id}`),
    create: (data) => api.post('/projects', data),
    update: (id, data) => api.patch(`/projects/${id}`, data),
    delete: (id) => api.delete(`/projects/${id}`),
};

// Contact API
export const contactAPI = {
    getAll: () => api.get('/contact'),
    create: (data) => api.post('/contact', data),
    update: (id, data) => api.patch(`/contact/${id}`, data),
    delete: (id) => api.delete(`/contact/${id}`),
};

// Health Check
export const healthCheck = () => api.get('/health');

export default api;
