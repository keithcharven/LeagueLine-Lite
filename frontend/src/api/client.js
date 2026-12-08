import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach stored token on outgoing requests if the user is logged in
apiClient.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('ll_lite_user');
    if (raw) {
      const user = JSON.parse(raw);
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  } catch {
    // Ignore malformed localStorage entries
  }
  return config;
});

/**
 * Normalizes Axios / Spring Boot errors into a predictable shape for UI banners and forms.
 */
export function parseApiError(err) {
  if (axios.isCancel(err) || err?.code === 'ERR_CANCELED') {
    return { canceled: true, message: '', fieldErrors: {} };
  }

  if (err?.response?.data) {
    const data = err.response.data;
    return {
      canceled: false,
      status: err.response.status,
      message: data.message || `Request failed with status ${err.response.status}.`,
      fieldErrors: data.fieldErrors || {},
    };
  }

  if (err?.request) {
    return {
      canceled: false,
      status: 0,
      message: 'Cannot reach the Spring Boot server (http://localhost:8080). Make sure the backend is running.',
      fieldErrors: {},
    };
  }

  return {
    canceled: false,
    status: 0,
    message: err?.message || 'An unexpected error occurred.',
    fieldErrors: {},
  };
}