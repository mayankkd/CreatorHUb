const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

async function fetchAPI(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = localStorage.getItem('creatorhub_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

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

  getMe: () => fetchAPI('/auth/me'),
};

export const postsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.platform) query.append('platform', params.platform);
    if (params.status) query.append('status', params.status);
    if (params.contentType) query.append('contentType', params.contentType);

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
