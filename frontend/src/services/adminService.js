import api from './api';

export const getAdminStats = () => api.get('/admin/stats').then(r => r.data);

export const getAdminProducts = (params = {}) =>
  api.get('/admin/products', { params }).then(r => r.data);
