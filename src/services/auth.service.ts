import apiClient from './api.service';
import type { LoginCredentials, RegisterCredentials, AuthResponse, User } from '@shared/types';

export const authService = {
  // Register a new user
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/register/', credentials);
    return response.data;
  },

  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/login/', credentials);
    return response.data;
  },

  // Logout user
  logout: async (): Promise<void> => {
    await apiClient.post('/logout/');
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<User>('/me/');
    return response.data;
  },

  // Verify QR code
  verifyQR: async (qrId: string): Promise<{ message: string; user: User }> => {
    const response = await apiClient.post(`/verify/${qrId}/`);
    return response.data;
  },
};
