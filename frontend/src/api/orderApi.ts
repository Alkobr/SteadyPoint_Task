import { api } from './axios';
import type { Order, CreateOrderRequest } from '../types/order.types';

export const orderApi = {
  create: (data: CreateOrderRequest) =>
    api.post<Order>('/orders', data),

  getAll: () => api.get<Order[]>('/orders'),

  getById: (id: number) => api.get<Order>(`/orders/${id}`),
};
