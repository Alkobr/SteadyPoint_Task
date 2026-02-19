import { api } from './axios';
import type { UserProfile } from '../types/user.types';

export const userApi = {
  getMe: () => api.get<UserProfile>('/users/me'),
};
