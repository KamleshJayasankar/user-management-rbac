import axiosInstance from './axiosInstance';

// Fetch paginated users for the admin users page and dashboard stats.
export const getUsers = async (page = 1, limit = 10) => {
  const response = await axiosInstance.get(`/api/users?page=${page}&limit=${limit}`);
  return response.data;
};

// Update a user's role from the admin panel.
export const updateUserRole = async (id, role) => {
  const response = await axiosInstance.put(`/api/users/${id}/role`, { role });
  return response.data;
};

// Toggle a user's active status from the admin panel.
export const toggleUserStatus = async (id) => {
  const response = await axiosInstance.put(`/api/users/${id}/status`);
  return response.data;
};

// Delete a user from the system.
export const deleteUserById = async (id) => {
  const response = await axiosInstance.delete(`/api/users/${id}`);
  return response.data;
};

// Update the logged-in user's profile name.
export const updateProfile = async (payload) => {
  const response = await axiosInstance.put('/api/users/profile', payload);
  return response.data;
};

// Change the logged-in user's password.
export const changePassword = async (payload) => {
  const response = await axiosInstance.put('/api/users/change-password', payload);
  return response.data;
};
