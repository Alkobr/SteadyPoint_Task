import { useQuery } from '@tanstack/react-query';
import { userApi } from '../api/userApi';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data } = await userApi.getMe();
      return data;
    },
  });
}
