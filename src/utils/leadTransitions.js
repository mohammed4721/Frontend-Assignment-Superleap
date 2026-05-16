export const allowedTransitions = {
  NEW: ['CONTACTED', 'LOST'],
  CONTACTED: ['QUALIFIED', 'LOST'],
  QUALIFIED: ['CONVERTED', 'LOST'],
  CONVERTED: [],
  LOST: [],
};

export function getNextStatuses(currentStatus) {
  return allowedTransitions[currentStatus] ?? [];
}

export function isFinalStatus(status) {
  return status === 'CONVERTED' || status === 'LOST';
}

export function canTransition(fromStatus, toStatus) {
  return getNextStatuses(fromStatus).includes(toStatus);
}
