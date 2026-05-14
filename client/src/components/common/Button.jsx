export default function Button({ variant = 'primary', children, className = '', ...props }) {
  const styles = {
    primary: 'rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-darkSurface shadow-glow hover:bg-[#b08c36]',
    secondary: 'rounded-full border border-secondary px-5 py-2 text-sm text-secondary hover:bg-secondary/10',
    ghost: 'rounded-full px-5 py-2 text-sm text-text hover:bg-black/5',
  };

  return (
    <button className={`${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
