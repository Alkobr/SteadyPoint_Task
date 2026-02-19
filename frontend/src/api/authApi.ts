import { api } from './axios';
import type { AuthResponse } from '../types/auth.types';
import type { LoginRequest, RegisterRequest } from '../types/auth.types';

export const authApi = {
  register: (data: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', data),

  login: (data: LoginRequest) =>
    api.post<AuthResponse>('/auth/login', data),
};
