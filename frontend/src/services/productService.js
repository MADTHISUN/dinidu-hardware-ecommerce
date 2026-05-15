import api from './api';

export const getProducts = async (keyword = '', category = '', pageNumber = 1) => {
  const params = new URLSearchParams();
  if (keyword) params.append('keyword', keyword);
  if (category) params.append('category', category);
  if (pageNumber) params.append('pageNumber', pageNumber);

  const response = await api.get(`/products?${params.toString()}`);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getFeaturedProducts = async () => {
  const response = await api.get('/products/featured');
  return response.data;
};

export const getTopProducts = async () => {
  const response = await api.get('/products/top');
  return response.data;
};

export const createProductReview = async (productId, review) => {
  const response = await api.post(`/products/${productId}/reviews`, review);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post('/products', productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
