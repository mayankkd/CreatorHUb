const rawBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5001/api')
  .trim()
  .replace(/\/+$/, '');

const BASE_URL = rawBaseUrl.endsWith('/api') ? rawBaseUrl : `${rawBaseUrl}/api`;

const ACCESS_TOKEN_KEY = 'creatorhub_token';
const REFRESH_TOKEN_KEY = 'creatorhub_refresh_token';

let refreshPromise = null;

const refreshAccessToken = async () => {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await fetch(`${BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success || !(data.accessToken || data.token)) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      window.dispatchEvent(new Event('creatorhub:auth-expired'));
      throw new Error(data.message || 'Session expired. Please log in again.');
    }

    const newAccessToken = data.accessToken || data.token;
    localStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken);

    if (data.refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
    }

    return newAccessToken;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
};

async function fetchAPI(endpoint, options = {}, isRetry = false) {
  const url = `${BASE_URL}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const isAuthEndpoint =
    endpoint.startsWith('/auth/login') ||
    endpoint.startsWith('/auth/register') ||
    endpoint.startsWith('/auth/refresh');

  if (response.status === 401 && !isRetry && !isAuthEndpoint) {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (refreshToken) {
      try {
        await refreshAccessToken();
        return fetchAPI(endpoint, options, true);
      } catch (refreshError) {
        const error = new Error(refreshError.message || 'Session expired');
        error.status = 401;
        throw error;
      }
    }
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMessage = data.message || `Request failed with status ${response.status}`;
    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const authAPI = {
  register: (userData) =>
    fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  refresh: (refreshToken) =>
    fetchAPI('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }),

  logout: (refreshToken) =>
    fetchAPI('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }),

  getMe: () => fetchAPI('/auth/me'),
};

export const postsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.platform) query.append('platform', params.platform);
    if (params.status) query.append('status', params.status);
    if (params.contentType) query.append('contentType', params.contentType);
    if (params.creatorId) query.append('creatorId', params.creatorId);

    const queryString = query.toString();
    return fetchAPI(`/posts${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => fetchAPI(`/posts/${id}`),

  create: (postData) =>
    fetchAPI('/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    }),

  update: (id, postData) =>
    fetchAPI(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
    }),

  delete: (id) =>
    fetchAPI(`/posts/${id}`, {
      method: 'DELETE',
    }),
};

export const platformsAPI = {
  getAll: () => fetchAPI('/platforms'),

  add: (platformData) =>
    fetchAPI('/platforms', {
      method: 'POST',
      body: JSON.stringify(platformData),
    }),

  remove: (id) =>
    fetchAPI(`/platforms/${id}`, {
      method: 'DELETE',
    }),
};

export const analyticsAPI = {
  getSummary: () => fetchAPI('/analytics'),
};

export const adminAPI = {
  getCreators: () => fetchAPI('/admin/creators'),
};

export const userAPI = {
  updateProfile: (profileData) =>
    fetchAPI('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),

  changePassword: (passwordData) =>
    fetchAPI('/users/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    }),
};
