import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '@services/auth.service';
import type { LoginCredentials, RegisterCredentials } from '@shared/types';
import { useAuthStore } from '@store/authStore';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { handleApiError } from '@services/api.service';

// Get current user
export const useCurrentUser = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: authService.getCurrentUser,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Login mutation
export const useLogin = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: async (data) => {
      console.log('Login success, received data:', data);
      console.log('Tokens:', data.tokens);
      setAuth(data.user, data.tokens.access, data.tokens.refresh);
      queryClient.setQueryData(['currentUser'], data.user);
      
      // Small delay to ensure localStorage write completes
      await new Promise(resolve => setTimeout(resolve, 100));
      
      console.log('Auth state after login:', useAuthStore.getState());
      toast.success(data.message || 'Welcome back!');
      navigate('/');
    },
    onError: (error) => {
      console.error('Login error:', error);
      toast.error(handleApiError(error));
    },
  });
};

// Register mutation
export const useRegister = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: RegisterCredentials) => authService.register(credentials),
    onSuccess: async (data) => {
      console.log('Register success, received data:', data);
      console.log('Tokens:', data.tokens);
      setAuth(data.user, data.tokens.access, data.tokens.refresh);
      queryClient.setQueryData(['currentUser'], data.user);
      
      // Small delay to ensure localStorage write completes
      await new Promise(resolve => setTimeout(resolve, 100));
      
      console.log('Auth state after register:', useAuthStore.getState());
      toast.success(data.message || 'Account created successfully!');
      navigate('/');
    },
    onError: (error) => {
      console.error('Register error:', error);
      toast.error(handleApiError(error));
    },
  });
};

// Logout mutation
export const useLogout = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      logout();
      queryClient.clear();
      toast.success('Logged out successfully');
      navigate('/login');
    },
    onError: () => {
      // Even if API call fails, logout locally
      logout();
      queryClient.clear();
      navigate('/login');
    },
  });
};
