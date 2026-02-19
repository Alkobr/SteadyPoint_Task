import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export function Navbar() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-semibold text-white hover:text-slate-200">
              User & Order Management
            </Link>
            {isAuthenticated && (
              <div className="flex gap-4">
                <Link
                  to="/orders"
                  className="rounded px-3 py-2 text-slate-200 hover:bg-slate-800 hover:text-white"
                >
                  Orders
                </Link>
                <Link
                  to="/profile"
                  className="rounded px-3 py-2 text-slate-200 hover:bg-slate-800 hover:text-white"
                >
                  Profile
                </Link>
              </div>
            )}
          </div>
          <div>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded bg-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-600"
              >
                Logout
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/register"
                  className="rounded border border-slate-500 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                >
                  Sign up
                </Link>
                <Link
                  to="/login"
                  className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
