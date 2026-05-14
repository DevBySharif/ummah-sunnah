import AdminSidebar from '../../components/admin/AdminSidebar';

export default function Analytics() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Analytics</h1>
          <p className="text-zinc-600">Sales, traffic, and product performance dashboards.</p>
        </div>
      </div>
    </main>
  );
}
