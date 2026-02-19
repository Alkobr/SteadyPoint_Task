import { useState } from 'react';
import { useOrders } from '../hooks/useOrders';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { CreateOrderForm } from '../components/forms/CreateOrderForm';
import { OrderList } from '../components/orders/OrderList';
import type { CreateOrderRequest } from '../types/order.types';

export function OrdersPage() {
  const [toast, setToast] = useState<string | null>(null);
  const { data: orders = [], isLoading, createOrder, isCreating } = useOrders();

  const handleCreateOrder = async (data: CreateOrderRequest) => {
    try {
      await createOrder(data);
      setToast('Order created successfully.');
      setTimeout(() => setToast(null), 3000);
    } catch {
      setToast('Failed to create order.');
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="space-y-8">
      {toast && (
        <div
          className={`rounded-lg px-4 py-3 ${
            toast.includes('Failed')
              ? 'bg-red-50 text-red-700'
              : 'bg-emerald-50 text-emerald-700'
          }`}
          role="alert"
        >
          {toast}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Create order</CardTitle>
            </CardHeader>
            <CreateOrderForm onSubmit={handleCreateOrder} isLoading={isCreating} />
          </Card>
        </div>
        <div className="lg:col-span-2">
          <OrderList orders={orders} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
