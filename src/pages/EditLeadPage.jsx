import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import LeadForm from '../components/leads/LeadForm';
import LoadingState from '../components/leads/LoadingState';
import ErrorState from '../components/leads/ErrorState';
import { useLead } from '../hooks/useLead';
import { useUpdateLead } from '../hooks/useUpdateLead';

export default function EditLeadPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: lead, isLoading, isError, error, refetch } = useLead(id);
  const updateLead = useUpdateLead();

  const handleSubmit = (formData) => {
    updateLead.mutate(
      { id, payload: formData },
      {
        onSuccess: () => {
          toast.success('Lead updated successfully');
          navigate('/leads');
        },
        onError: () => {
          toast.error('Failed to update lead');
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <header>
          <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-9 w-48 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-2 h-4 w-64 animate-pulse rounded bg-slate-100" />
        </header>
        <LoadingState variant="form" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        message={error?.message || 'Lead not found or failed to load.'}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <Link
          to="/leads"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700"
        >
          <ArrowLeft size={16} />
          Back to leads
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Edit Lead
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Update details for <span className="font-medium text-slate-700">{lead.name}</span>
        </p>
      </header>

      <LeadForm
        key={lead.id}
        initialValues={{
          name: lead.name,
          email: lead.email,
          phone: lead.phone ?? '',
          source: lead.source ?? '',
        }}
        onSubmit={handleSubmit}
        isSubmitting={updateLead.isPending}
        submitLabel="Update lead"
      />
    </div>
  );
}
