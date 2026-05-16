import { useMemo, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useLeads } from '../hooks/useLeads';
import LeadTable from '../components/leads/LeadTable';
import SearchBar from '../components/leads/SearchBar';
import StatusFilter from '../components/leads/StatusFilter';
import LoadingState from '../components/leads/LoadingState';
import ErrorState from '../components/leads/ErrorState';
import EmptyState from '../components/leads/EmptyState';
import Button from '../components/ui/Button';

function filterLeads(leads, search, statusFilter) {
  const query = search.trim().toLowerCase();

  return leads.filter((lead) => {
    const matchesStatus = statusFilter === 'ALL' || lead.status === statusFilter;
    const matchesSearch =
      !query ||
      lead.name.toLowerCase().includes(query) ||
      lead.email.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });
}

export default function LeadsPage() {
  const { data: leads = [], isLoading, isError, error, refetch } = useLeads();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const handleSearchChange = useCallback((value) => {
    setSearch(value);
  }, []);

  const filteredLeads = useMemo(
    () => filterLeads(leads, search, statusFilter),
    [leads, search, statusFilter]
  );

  const hasFilters = search.trim() !== '' || statusFilter !== 'ALL';

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Leads
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage and track your sales pipeline
        </p>
      </header>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar value={search} onChange={handleSearchChange} />
          <StatusFilter value={statusFilter} onChange={setStatusFilter} />
        </div>
        <Link to="/leads/new" className="shrink-0">
          <Button className="w-full sm:w-auto">
            <Plus size={16} strokeWidth={2} />
            Create Lead
          </Button>
        </Link>
      </div>

      {isLoading && <LoadingState />}

      {isError && (
        <ErrorState
          message={error?.message || 'Failed to load leads. Is the API server running?'}
          onRetry={refetch}
        />
      )}

      {!isLoading && !isError && leads.length === 0 && <EmptyState />}

      {!isLoading && !isError && leads.length > 0 && filteredLeads.length === 0 && (
        <EmptyState
          title="No matching leads"
          description="Try adjusting your search or filter criteria."
          showCreateLink={false}
        />
      )}

      {!isLoading && !isError && filteredLeads.length > 0 && (
        <section className="space-y-3">
          <p className="text-sm text-slate-500">
            Showing{' '}
            <span className="font-medium text-indigo-600">{filteredLeads.length}</span> of{' '}
            <span className="font-medium text-slate-700">{leads.length}</span> leads
            {hasFilters && <span className="text-slate-400"> · filtered</span>}
          </p>
          <LeadTable leads={filteredLeads} />
        </section>
      )}
    </div>
  );
}
