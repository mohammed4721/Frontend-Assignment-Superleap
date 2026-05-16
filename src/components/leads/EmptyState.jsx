import { Link } from 'react-router-dom';
import { Users, Plus } from 'lucide-react';
import Button from '../ui/Button';

export default function EmptyState({
  title = 'No leads found',
  description = 'Get started by creating your first lead.',
  showCreateLink = true,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200 bg-white py-16 text-center shadow-sm transition-all duration-200 hover:border-indigo-300 hover:shadow-md">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
        <Users size={24} strokeWidth={1.5} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-slate-500">{description}</p>
      {showCreateLink && (
        <Link to="/leads/new" className="mt-6">
          <Button>
            <Plus size={16} />
            Create lead
          </Button>
        </Link>
      )}
    </div>
  );
}
