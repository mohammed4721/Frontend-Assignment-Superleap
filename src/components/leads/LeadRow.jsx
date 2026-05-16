import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';
import { getInitials } from '../../utils/getInitials';
import { useDeleteLead } from '../../hooks/useDeleteLead';
import StatusBadge from './StatusBadge';
import StatusActions from './StatusActions';
import DeleteDialog from './DeleteDialog';
import ViewLeadDialog from './ViewLeadDialog';

export default function LeadRow({ lead }) {
  const [showDelete, setShowDelete] = useState(false);
  const [showView, setShowView] = useState(false);
  const deleteLead = useDeleteLead();

  const handleDelete = () => {
    deleteLead.mutate(lead.id, {
      onSuccess: () => {
        toast.success('Lead deleted successfully');
        setShowDelete(false);
      },
      onError: () => {
        toast.error('Failed to delete lead');
      },
    });
  };

  return (
    <>
      <tr className="border-b border-slate-100 transition-colors duration-200 hover:bg-indigo-50/40">
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
              {getInitials(lead.name)}
            </span>
            <div>
              <p className="font-semibold text-slate-900">{lead.name}</p>
              <p className="text-sm text-slate-500">{lead.email}</p>
            </div>
          </div>
        </td>
        <td className="px-6 py-4">
          <StatusBadge status={lead.status} />
        </td>
        <td className="px-6 py-4 text-sm text-slate-600">{lead.source || '—'}</td>
        <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
          {formatDate(lead.updated_at)}
        </td>
        <td className="px-6 py-4">
          <StatusActions lead={lead} />
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowView(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 text-xs font-medium text-indigo-600 transition-all duration-200 hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-200 active:scale-[0.98]"
            >
              <Eye size={14} className="text-indigo-600" />
              View
            </button>
            <Link
              to={`/leads/${lead.id}/edit`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-200 active:scale-[0.98]"
            >
              <Pencil size={14} className="text-slate-500" />
              Edit
            </Link>
            <button
              type="button"
              onClick={() => setShowDelete(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-rose-50 px-2.5 text-xs font-medium text-rose-600 transition-all duration-200 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-200 active:scale-[0.98]"
            >
              <Trash2 size={14} className="text-rose-600" />
              Delete
            </button>
          </div>
        </td>
      </tr>

      <ViewLeadDialog lead={lead} isOpen={showView} onClose={() => setShowView(false)} />

      <DeleteDialog
        lead={lead}
        isOpen={showDelete}
        isDeleting={deleteLead.isPending}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </>
  );
}
