import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

const api = axios.create({ baseURL: BASE_URL });

export const productApi = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/product/${id}`),
  getImageUrl: (id) => `${BASE_URL}/product/${id}/image`,
  search: (keyword) => api.get(`/product/search?keyword=${keyword}`),
  add: (formData) => api.post('/product', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) => api.put(`/product/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id) => api.delete(`/product/${id}`),
};

export const orderApi = {
  place: (orderRequest) => api.post('/orders/place', orderRequest),
  getAll: () => api.get('/orders'),
};

export default api;
