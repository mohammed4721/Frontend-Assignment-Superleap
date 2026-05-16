import { useQuery } from '@tanstack/react-query';
import { getLeads } from '../api/leadsApi';

export const LEADS_QUERY_KEY = ['leads'];

export function useLeads() {
  return useQuery({
    queryKey: LEADS_QUERY_KEY,
    queryFn: getLeads,
  });
}
