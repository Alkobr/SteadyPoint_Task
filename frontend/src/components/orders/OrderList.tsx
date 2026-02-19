import { OrderCard } from './OrderCard';
import type { Order } from '../../types/order.types';

interface OrderListProps {
  orders: Order[];
  isLoading: boolean;
}

function OrderListSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-100"
        />
      ))}
    </div>
  );
}

export function OrderList({ orders, isLoading }: OrderListProps) {
  if (isLoading) {
    return (
      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Your orders</h2>
        <OrderListSkeleton />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Your orders</h2>
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
          No orders yet. Create your first order above.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-slate-900">Your orders</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
