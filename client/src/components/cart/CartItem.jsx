export default function CartItem({ item, onRemove }) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-black/10 bg-white p-4">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-zinc-600">Qty: {item.qty}</p>
      </div>
      <button onClick={() => onRemove(item.id)} className="text-secondary">Remove</button>
    </div>
  );
}
