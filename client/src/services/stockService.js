import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || (process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStocks = async () => {
  const response = await api.get('/stocks');
  return response.data;
};

export const getStock = async (id) => {
  const response = await api.get(`/stocks/${id}`);
  return response.data;
};

export const createStock = async (stock) => {
  const response = await api.post('/stocks', stock);
  return response.data;
};

export const updateStock = async (id, stock) => {
  const response = await api.put(`/stocks/${id}`, stock);
  return response.data;
};

export const deleteStock = async (id) => {
  await api.delete(`/stocks/${id}`);
};

