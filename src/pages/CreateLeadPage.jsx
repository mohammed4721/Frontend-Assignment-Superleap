import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import LeadForm from '../components/leads/LeadForm';
import { useCreateLead } from '../hooks/useCreateLead';

export default function CreateLeadPage() {
  const navigate = useNavigate();
  const createLead = useCreateLead();

  const handleSubmit = (formData) => {
    createLead.mutate(formData, {
      onSuccess: () => {
        toast.success('Lead created successfully');
        navigate('/leads');
      },
      onError: () => {
        toast.error('Failed to create lead');
      },
    });
  };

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
          Create Lead
        </h1>
        <p className="mt-2 text-sm text-slate-500">Add a new lead to your pipeline</p>
      </header>

      <LeadForm
        onSubmit={handleSubmit}
        isSubmitting={createLead.isPending}
        submitLabel="Create lead"
      />
    </div>
  );
}
