export type OrderStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED';

export interface Order {
  id: number;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CreateOrderRequest {
  totalAmount: number;
  status: OrderStatus;
}
