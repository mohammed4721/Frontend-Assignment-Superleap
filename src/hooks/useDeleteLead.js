import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteLead } from '../api/leadsApi';
import { LEADS_QUERY_KEY } from './useLeads';

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLead,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: LEADS_QUERY_KEY });

      const previousLeads = queryClient.getQueryData(LEADS_QUERY_KEY);

      queryClient.setQueryData(LEADS_QUERY_KEY, (old) =>
        old?.filter((lead) => String(lead.id) !== String(id))
      );

      return { previousLeads };
    },
    onError: (_error, _id, context) => {
      if (context?.previousLeads) {
        queryClient.setQueryData(LEADS_QUERY_KEY, context.previousLeads);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
    },
  });
}
