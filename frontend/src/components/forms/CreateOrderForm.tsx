import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import type { CreateOrderRequest, OrderStatus } from '../../types/order.types';

const createOrderSchema = z.object({
  totalAmount: z.coerce.number().positive('Amount must be positive'),
  status: z.enum(['PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED'] as const),
});

type CreateOrderFormData = {
  totalAmount: number;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED';
};

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'PROCESSING', label: 'Processing' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
];

interface CreateOrderFormProps {
  onSubmit: (data: CreateOrderRequest) => Promise<void>;
  isLoading?: boolean;
}

export function CreateOrderForm({ onSubmit, isLoading }: CreateOrderFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateOrderFormData>({
    resolver: zodResolver(createOrderSchema) as never,
    defaultValues: { totalAmount: 0, status: 'PENDING' },
  });

  const handleFormSubmit = async (data: CreateOrderFormData) => {
    await onSubmit({ totalAmount: data.totalAmount, status: data.status });
    reset({ totalAmount: 0, status: 'PENDING' });
  };

  return (
    <form onSubmit={handleSubmit((data) => handleFormSubmit(data as CreateOrderFormData))} className="space-y-4">
      <Input
        label="Total amount"
        type="number"
        step="0.01"
        min="0.01"
        error={errors.totalAmount?.message}
        {...register('totalAmount')}
      />
      <div>
        <label htmlFor="status" className="mb-1 block text-sm font-medium text-slate-700">
          Status
        </label>
        <select
          id="status"
          className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          {...register('status')}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" isLoading={isLoading}>
        Create order
      </Button>
    </form>
  );
}
