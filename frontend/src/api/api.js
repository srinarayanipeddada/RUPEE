import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || `${window.location.origin}/api`;
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

const api = axios.create({
  baseURL: API_BASE_URL,
});

const attachAccessToken = (config, token) => {
  config.headers = config.headers || {};
  config.headers.Authorization = `Bearer ${token}`;
  return config;
};

// Attach JWT access token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (token) {
    attachAccessToken(config, token);
  }
  return config;
});

// Auto-refresh token on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem(REFRESH_TOKEN_KEY);
      if (refresh) {
        try {
          const { data } = await axios.post(`${API_BASE_URL}/token/refresh/`, { refresh });
          localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
          if (data.refresh) {
            localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh);
          }
          attachAccessToken(original, data.access);
          return api(original);
        } catch (e) {
          localStorage.removeItem(ACCESS_TOKEN_KEY);
          localStorage.removeItem(REFRESH_TOKEN_KEY);
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// --- Auth ---
export const registerUser = (payload) => api.post('/auth/register/', payload);
export const loginUser = (payload) => api.post('/auth/login/', payload);
export const getMe = () => api.get('/auth/me/');
export const getFinancialProfile = () => api.get('/auth/profile/');
export const updateFinancialProfile = (payload) => api.put('/auth/profile/', payload);
export const getTransactions = () => api.get('/auth/transactions/');
export const addTransaction = (payload) => api.post('/auth/transactions/', payload);

// --- Credit Score ---
export const generateCreditScore = () => api.post('/credit/generate/');
export const getLatestCreditScore = () => api.get('/credit/latest/');
export const getCreditScoreHistory = () => api.get('/credit/history/');

// --- Wallet ---
export const getWallet = () => api.get('/wallet/');
export const getSavingsGoals = () => api.get('/wallet/goals/');
export const createSavingsGoal = (payload) => api.post('/wallet/goals/', payload);
export const updateSavingsGoal = (id, payload) => api.put(`/wallet/goals/${id}/`, payload);
export const deleteSavingsGoal = (id) => api.delete(`/wallet/goals/${id}/`);
export const getSavingRecommendation = () => api.get('/wallet/recommendation/');

// --- Analytics ---
export const getDashboardAnalytics = () => api.get('/analytics/dashboard/');

// --- NLP Assistant ---
export const sendAssistantMessage = (message) => api.post('/assistant/chat/', { message });

export default api;
