import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useAuth } from '../hooks/useAuth';
import { RegisterForm } from '../components/forms/RegisterForm';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';

export function RegisterPage() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/orders';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, from, navigate]);

  const handleSubmit = async (data: { name: string; email: string; password: string }) => {
    setErrorMessage(null);
    setIsLoading(true);
    try {
      await registerUser(data);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string }; status?: number }; code?: string; message?: string };
      let message: string;
      if (!axiosErr.response) {
        message =
          'Cannot connect to the server. Ensure the backend is running and you opened the app at http://localhost:5173 (not file://). ' +
          'Restart the frontend (npm run dev) after changing proxy config. If no request in Network tab, try incognito.';
      } else if (typeof axiosErr.response?.data?.message === 'string') {
        message = axiosErr.response.data.message;
      } else if (axiosErr.response?.status === 409) {
        message = 'This email is already registered. Try signing in or use a different email.';
      } else {
        message = 'Registration failed. Please try again.';
      }
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Sign up</CardTitle>
        </CardHeader>
        <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} errorMessage={errorMessage} />
        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
