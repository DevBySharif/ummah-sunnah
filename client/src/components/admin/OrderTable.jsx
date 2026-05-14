export default function OrderTable({ orders = [] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface text-zinc-600">
          <tr>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t border-black/5">
              <td className="px-4 py-4">#{order.id}</td>
              <td className="px-4 py-4">{order.customer}</td>
              <td className="px-4 py-4">{order.status}</td>
              <td className="px-4 py-4">{order.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
