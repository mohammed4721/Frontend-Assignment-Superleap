export default function Card({ children, className = '' }) {
  return (
    <div
      className={[
        'rounded-2xl border border-slate-200 bg-white shadow-sm',
        'transition-all duration-200 hover:border-indigo-100 hover:shadow-md',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
