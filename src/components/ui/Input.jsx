export default function Input({ label, id, error, className = '', ...props }) {
  const inputId = id || props.name;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={[
          'block w-full h-11 rounded-xl border bg-white px-4 text-sm text-slate-900',
          'placeholder:text-slate-400 transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400',
          error ? 'border-rose-300 focus:ring-rose-100 focus:border-rose-400' : 'border-slate-200',
          className,
        ].join(' ')}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-sm text-rose-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
