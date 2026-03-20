import axiosInstance from './axiosInstance';

// Send the login request to the backend.
export const loginUser = async (payload) => {
  const response = await axiosInstance.post('/api/auth/login', payload);
  return response.data;
};

// Send the registration request to the backend.
export const registerUser = async (payload) => {
  const response = await axiosInstance.post('/api/auth/register', payload);
  return response.data;
};

// Fetch the authenticated user's current profile from the server.
export const getCurrentUser = async () => {
  const response = await axiosInstance.get('/api/auth/me');
  return response.data;
};

// Log out the current user and clear the refresh token cookie server-side.
export const logoutUser = async () => {
  const response = await axiosInstance.post('/api/auth/logout');
  return response.data;
};
