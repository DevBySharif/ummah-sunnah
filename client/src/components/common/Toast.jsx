export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 rounded-2xl bg-primary px-5 py-3 text-sm text-white shadow-xl">{message}</div>
  );
}
