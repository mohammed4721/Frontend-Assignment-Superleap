import api from './axios';

const RESOURCE = '/leads';

export async function getLeads() {
  const { data } = await api.get(RESOURCE);
  return data;
}

export async function getLeadById(id) {
  const { data } = await api.get(`${RESOURCE}/${id}`);
  return data;
}

export async function createLead(payload) {
  const now = new Date().toISOString();
  const { data } = await api.post(RESOURCE, {
    ...payload,
    status: 'NEW',
    created_at: now,
    updated_at: now,
  });
  return data;
}

export async function updateLead(id, payload) {
  const { data } = await api.patch(`${RESOURCE}/${id}`, {
    ...payload,
    updated_at: new Date().toISOString(),
  });
  return data;
}

export async function deleteLead(id) {
  await api.delete(`${RESOURCE}/${id}`);
  return id;
}
