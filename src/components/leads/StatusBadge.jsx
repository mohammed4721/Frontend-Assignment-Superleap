import { STATUS_LABELS } from '../../constants/leadStatus';

const statusStyles = {
  NEW: 'bg-blue-100 text-blue-700',
  CONTACTED: 'bg-amber-100 text-amber-700',
  QUALIFIED: 'bg-violet-100 text-violet-700',
  CONVERTED: 'bg-emerald-100 text-emerald-700',
  LOST: 'bg-rose-100 text-rose-700',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        statusStyles[status] ?? 'bg-slate-100 text-slate-600',
      ].join(' ')}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
