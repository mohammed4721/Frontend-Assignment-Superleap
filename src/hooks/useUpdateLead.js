import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateLead } from '../api/leadsApi';
import { LEADS_QUERY_KEY } from './useLeads';

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateLead(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
      queryClient.setQueryData(['leads', String(data.id)], data);
    },
  });
}
