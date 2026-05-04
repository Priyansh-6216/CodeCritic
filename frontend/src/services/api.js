import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getCodeReview = async (diff, language) => {
  try {
    const response = await api.post('/review', { diff, language });
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error.response?.data?.error || 'Something went wrong';
  }
};

export default api;
