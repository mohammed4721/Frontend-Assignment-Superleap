import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createLead } from '../api/leadsApi';
import { LEADS_QUERY_KEY } from './useLeads';

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
    },
  });
}
