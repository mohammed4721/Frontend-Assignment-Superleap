import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';
import { getInitials } from '../../utils/getInitials';
import StatusBadge from './StatusBadge';
import Button from '../ui/Button';

export default function ViewLeadDialog({ lead, isOpen, onClose }) {
  if (!isOpen || !lead) return null;

  const fields = [
    { label: 'Email', value: lead.email },
    { label: 'Phone', value: lead.phone || '—' },
    { label: 'Source', value: lead.source || '—' },
    { label: 'Created', value: formatDate(lead.created_at) },
    { label: 'Last Updated', value: formatDate(lead.updated_at) },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="view-lead-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Close dialog"
      />
      <section className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl transition-all duration-200">
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
              {getInitials(lead.name)}
            </span>
            <div>
              <h2 id="view-lead-title" className="text-lg font-semibold text-slate-900">
                {lead.name}
              </h2>
              <div className="mt-2">
                <StatusBadge status={lead.status} />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </header>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map(({ label, value }) => (
            <div key={label} className="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>

        <footer className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </footer>
      </section>
    </div>,
    document.body
  );
}
