export const LEAD_STATUS = {
  NEW: 'NEW',
  CONTACTED: 'CONTACTED',
  QUALIFIED: 'QUALIFIED',
  CONVERTED: 'CONVERTED',
  LOST: 'LOST',
};

export const STATUS_OPTIONS = [
  { value: 'ALL', label: 'All Statuses' },
  { value: LEAD_STATUS.NEW, label: 'New' },
  { value: LEAD_STATUS.CONTACTED, label: 'Contacted' },
  { value: LEAD_STATUS.QUALIFIED, label: 'Qualified' },
  { value: LEAD_STATUS.CONVERTED, label: 'Converted' },
  { value: LEAD_STATUS.LOST, label: 'Lost' },
];

export const STATUS_LABELS = {
  [LEAD_STATUS.NEW]: 'New',
  [LEAD_STATUS.CONTACTED]: 'Contacted',
  [LEAD_STATUS.QUALIFIED]: 'Qualified',
  [LEAD_STATUS.CONVERTED]: 'Converted',
  [LEAD_STATUS.LOST]: 'Lost',
};
