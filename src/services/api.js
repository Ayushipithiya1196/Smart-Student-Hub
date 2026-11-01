const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Helper for HTTP requests with automatic JWT token attachment
const fetchAPI = async (endpoint, options = {}) => {
  const userStr = localStorage.getItem('ssh_current_user');
  let token = null;

  if (userStr) {
    try {
      const parsed = JSON.parse(userStr);
      token = parsed.token;
    } catch (e) {
      console.error('Error parsing token:', e);
    }
  }

  const headers = {
    ...options.headers,
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
};

export const api = {
  // Authentication & Profile API
  auth: {
    login: (credentials) =>
      fetchAPI('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
    register: (userData) =>
      fetchAPI('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      }),
    getMe: () => fetchAPI('/auth/me'),
    updateProfile: (profileData) =>
      fetchAPI('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData),
      }),
    changePassword: (passwords) =>
      fetchAPI('/auth/change-password', {
        method: 'PUT',
        body: JSON.stringify(passwords),
      }),
  },

  // Student Dashboard & Activities API
  activities: {
    getMyActivities: (params = '') => fetchAPI(`/activities/my${params}`),
    getAllActivities: (params = '') => fetchAPI(`/activities${params}`),
    getActivityById: (id) => fetchAPI(`/activities/${id}`),
    createActivity: (activityData) =>
      fetchAPI('/activities', {
        method: 'POST',
        body: JSON.stringify(activityData),
      }),
    updateActivity: (id, activityData) =>
      fetchAPI(`/activities/${id}`, {
        method: 'PUT',
        body: JSON.stringify(activityData),
      }),
    resubmitActivity: (id, activityData) =>
      fetchAPI(`/activities/${id}/resubmit`, {
        method: 'PUT',
        body: JSON.stringify(activityData),
      }),
    deleteActivity: (id) =>
      fetchAPI(`/activities/${id}`, {
        method: 'DELETE',
      }),
  },

  // Faculty Review & Dashboard API
  faculty: {
    getDashboard: () => fetchAPI('/faculty/dashboard'),
    getPendingQueue: (params = '') => fetchAPI(`/faculty/pending${params}`),
    getReviewedActivities: () => fetchAPI('/faculty/reviewed'),
    approveActivity: (id, remarks = '') =>
      fetchAPI(`/faculty/activities/${id}/approve`, {
        method: 'PUT',
        body: JSON.stringify({ remarks }),
      }),
    rejectActivity: (id, rejectionReason, remarks = '') =>
      fetchAPI(`/faculty/activities/${id}/reject`, {
        method: 'PUT',
        body: JSON.stringify({ rejectionReason, remarks }),
      }),
  },

  // Admin Management & Reports API
  admin: {
    getDashboard: () => fetchAPI('/admin/dashboard'),
    getUsers: (params = '') => fetchAPI(`/admin/users${params}`),
    updateUserStatus: (id, isActive) =>
      fetchAPI(`/admin/users/${id}/status`, {
        method: 'PUT',
        body: JSON.stringify({ isActive }),
      }),
    updateUserRole: (id, role) =>
      fetchAPI(`/admin/users/${id}/role`, {
        method: 'PUT',
        body: JSON.stringify({ role }),
      }),
    getReports: (params = '') => fetchAPI(`/reports${params}`),
    exportCSVUrl: `${API_BASE_URL}/reports/csv`,
  },

  // Opportunities API
  opportunities: {
    getAll: (params = '') => fetchAPI(`/opportunities${params}`),
    create: (oppData) =>
      fetchAPI('/opportunities', {
        method: 'POST',
        body: JSON.stringify(oppData),
      }),
    update: (id, oppData) =>
      fetchAPI(`/opportunities/${id}`, {
        method: 'PUT',
        body: JSON.stringify(oppData),
      }),
    delete: (id) =>
      fetchAPI(`/opportunities/${id}`, {
        method: 'DELETE',
      }),
  },

  // Notifications API
  notifications: {
    getAll: () => fetchAPI('/notifications'),
    markAsRead: (id) =>
      fetchAPI(`/notifications/${id}/read`, {
        method: 'PUT',
      }),
    markAllAsRead: () =>
      fetchAPI('/notifications/read-all', {
        method: 'PUT',
      }),
  },

  // Verified Digital Portfolio API
  portfolio: {
    getMyPortfolio: () => fetchAPI('/portfolio/me'),
    getByStudentId: (studentId) => fetchAPI(`/portfolio/student/${studentId}`),
  },

  // Certificate Upload API
  certificates: {
    upload: (formData) =>
      fetchAPI('/certificates/upload', {
        method: 'POST',
        body: formData,
      }),
    getByActivity: (activityId) => fetchAPI(`/certificates/activity/${activityId}`),
  },
};

export default api;
