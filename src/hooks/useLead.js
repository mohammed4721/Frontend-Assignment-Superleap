import { useQuery } from '@tanstack/react-query';
import { getLeadById } from '../api/leadsApi';

export function useLead(id) {
  return useQuery({
    queryKey: ['leads', id],
    queryFn: () => getLeadById(id),
    enabled: Boolean(id),
  });
}
