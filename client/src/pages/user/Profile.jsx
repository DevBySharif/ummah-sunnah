import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function Profile() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const userDetails = useMemo(() => {
    if (!user) return null;
    return [
      { label: 'Name', value: user.displayName || 'N/A' },
      { label: 'Email', value: user.email || 'N/A' },
      { label: 'UID', value: user.uid },
    ];
  }, [user]);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span>/</span>
              <span>Profile</span>
            </div>
            <p className="text-xs">Manage your account information and preferences.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-secondary px-4 py-2 text-sm text-secondary hover:bg-secondary/10"
          >
            Back
          </button>
        </div>
        <h1 className="text-3xl font-display font-semibold text-primary">Profile</h1>
        {user ? (
          <div className="mt-6 space-y-4">
            {userDetails.map((item) => (
              <div key={item.label} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-sm font-semibold text-zinc-700">{item.label}</p>
                <p className="mt-1 text-base text-zinc-900">{item.value}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm text-zinc-600">You are not signed in. Please log in to view your profile.</p>
        )}
      </div>
    </main>
  );
}
