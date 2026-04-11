import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.PROD ? '/api' : 'https://chronoweave-6zf6.onrender.com/api',
});

// Since we have an auth middleware we could use an interceptor later, 
// for now we don't know where the token is stored, presumably localStorage.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `${token}`;
  }
  return config;
});

export default api;
