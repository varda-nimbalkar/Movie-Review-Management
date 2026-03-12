import api from './api';

/**
 * User Service - Handles user profile and user-related API calls
 */

// Get user profile
export const getUserProfile = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};

// Update user profile
export const updateUserProfile = async (userData) => {
  const response = await api.put('/users/profile', userData);
  return response.data;
};

// Change password
export const changePassword = async (passwordData) => {
  const response = await api.put('/users/change-password', passwordData);
  return response.data;
};

// Delete user account
export const deleteUserAccount = async () => {
  const response = await api.delete('/users/account');
  return response.data;
};

export default {
  getUserProfile,
  updateUserProfile,
  changePassword,
  deleteUserAccount,
};
