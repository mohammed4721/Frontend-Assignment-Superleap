import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from '../ui/Button';

export default function ErrorState({
  message = 'Something went wrong while loading leads.',
  onRetry,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-rose-200 bg-white px-6 py-14 text-center shadow-sm"
      role="alert"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-500">
        <AlertCircle size={22} strokeWidth={2} />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Unable to load data</h3>
        <p className="mt-1.5 max-w-md text-sm text-slate-500">{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          <RefreshCw size={16} className="text-slate-500" />
          Try again
        </Button>
      )}
    </div>
  );
}
