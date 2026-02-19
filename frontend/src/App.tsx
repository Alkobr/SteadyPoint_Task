import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppRouter } from './router/AppRouter';
import { useAuthStore } from './store/authStore';
import { userApi } from './api/userApi';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AuthRestore() {
  const loadFromSession = useAuthStore((s) => s.loadFromSession);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const savedToken = loadFromSession();
    if (savedToken) {
      userApi
        .getMe()
        .then(({ data }) => setUser(data))
        .catch(() => useAuthStore.getState().logout());
    }
  }, []);

  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthRestore />
      <AppRouter />
    </QueryClientProvider>
  );
}

export default App;
