export default function StarRating({ rating = 0 }) {
  return (
    <div className="flex items-center gap-1 text-secondary">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>{index < Math.round(rating) ? '★' : '☆'}</span>
      ))}
    </div>
  );
}
