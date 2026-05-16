import { createPortal } from 'react-dom';
import { AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';

export default function DeleteDialog({ lead, isOpen, isDeleting, onConfirm, onCancel }) {
  if (!isOpen || !lead) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity"
        onClick={onCancel}
        aria-label="Close dialog"
      />
      <section className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl transition-all duration-200">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
          <AlertTriangle size={20} />
        </span>
        <h2 id="delete-dialog-title" className="mt-4 text-lg font-semibold text-slate-900">
          Delete lead
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Are you sure you want to delete <span className="font-medium text-slate-700">{lead.name}</span>?
          This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel} disabled={isDeleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </section>
    </div>,
    document.body
  );
}
