import { toast } from 'sonner';
import { STATUS_LABELS } from '../../constants/leadStatus';
import { getNextStatuses, isFinalStatus } from '../../utils/leadTransitions';
import { useUpdateLead } from '../../hooks/useUpdateLead';

export default function StatusActions({ lead }) {
  const updateLead = useUpdateLead();
  const nextStatuses = getNextStatuses(lead.status);

  const handleStatusChange = (newStatus) => {
    updateLead.mutate(
      { id: lead.id, payload: { status: newStatus } },
      {
        onSuccess: () => {
          toast.success(`Lead moved to ${STATUS_LABELS[newStatus]}`);
        },
        onError: () => {
          toast.error('Failed to update status');
        },
      }
    );
  };

  if (isFinalStatus(lead.status)) {
    return (
      <span className="text-xs font-medium text-slate-400">Final Status</span>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {nextStatuses.map((status) => (
        <button
          key={status}
          type="button"
          disabled={updateLead.isPending}
          onClick={() => handleStatusChange(status)}
          aria-label={`Move to ${STATUS_LABELS[status]}`}
          className={[
            'rounded-lg px-2.5 py-1 text-xs font-medium transition-all duration-200',
            'focus:outline-none focus:ring-2 disabled:opacity-50 active:scale-[0.98]',
            status === 'LOST'
              ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 focus:ring-rose-200'
              : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 focus:ring-indigo-200',
          ].join(' ')}
        >
          {STATUS_LABELS[status]}
        </button>
      ))}
    </div>
  );
}
