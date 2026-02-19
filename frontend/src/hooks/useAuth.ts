import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/authApi';
import { userApi } from '../api/userApi';
import type { LoginRequest, RegisterRequest } from '../types/auth.types';

export function useAuth() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const setUser = useAuthStore((s) => s.setUser);

  const login = useCallback(
    async (data: LoginRequest) => {
      const { data: res } = await authApi.login(data);
      setAuth(res.token, null);
      const { data: profile } = await userApi.getMe();
      setUser(profile);
      navigate('/orders', { replace: true });
    },
    [navigate, setAuth, setUser]
  );

  const register = useCallback(
    async (data: RegisterRequest) => {
      const { data: res } = await authApi.register(data);
      setAuth(res.token, null);
      const { data: profile } = await userApi.getMe();
      setUser(profile);
      navigate('/orders', { replace: true });
    },
    [navigate, setAuth, setUser]
  );

  const logout = useCallback(() => {
    useAuthStore.getState().logout();
    navigate('/login', { replace: true });
  }, [navigate]);

  return { login, logout, register };
}
