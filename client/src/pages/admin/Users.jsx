import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import userService from '../../services/userService';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await userService.getUsers();
        setUsers(response);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Users</h1>
          <p className="mt-2 text-zinc-600">View and manage user roles and accounts.</p>

          {loading ? (
            <div className="mt-8 text-zinc-600">Loading users...</div>
          ) : users.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 text-zinc-600">
              No registered users found.
            </div>
          ) : (
            <div className="mt-8 overflow-x-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <table className="min-w-full divide-y divide-zinc-200">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {users.map((user) => (
                    <tr key={user._id || user.id}>
                      <td className="px-6 py-4 text-sm text-zinc-900">{user.email}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{user.name || user.displayName || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{user.role || 'Customer'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
