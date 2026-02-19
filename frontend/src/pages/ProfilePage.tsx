import { useProfile } from '../hooks/useProfile';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function ProfilePage() {
  const { data: user, isLoading, isError, refetch } = useProfile();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-lg">
        <Card>
          <div className="animate-pulse space-y-4">
            <div className="h-6 w-1/3 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-2/3 rounded bg-slate-100" />
            <div className="h-4 w-1/2 rounded bg-slate-100" />
          </div>
        </Card>
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="mx-auto max-w-lg">
        <Card>
          <p className="text-slate-600">Failed to load profile.</p>
          <Button variant="secondary" className="mt-4" onClick={() => refetch()}>
            Retry
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <dl className="space-y-3">
          <div>
            <dt className="text-sm font-medium text-slate-500">Name</dt>
            <dd className="mt-0.5 text-slate-900">{user.name}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Email</dt>
            <dd className="mt-0.5 text-slate-900">{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Role</dt>
            <dd className="mt-0.5">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                  user.role === 'ADMIN' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-800'
                }`}
              >
                {user.role}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Member since</dt>
            <dd className="mt-0.5 text-slate-900">{formatDate(user.createdAt)}</dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}
