import { apiClient } from './client';

export async function loginUser(credentials) {
  const { data } = await apiClient.post('/auth/login', credentials);
  return data;
}

export async function registerUser(payload) {
  const { data } = await apiClient.post('/auth/register', payload);
  return data;
}

export async function fetchLeagues(signal) {
  const { data } = await apiClient.get('/leagues', { signal });
  return data;
}

export async function fetchLeagueById(id, signal) {
  const { data } = await apiClient.get(`/leagues/${id}`, { signal });
  return data;
}

export async function createLeague(payload) {
  const { data } = await apiClient.post('/leagues', payload);
  return data;
}

export async function updateLeague(id, payload) {
  const { data } = await apiClient.put(`/leagues/${id}`, payload);
  return data;
}

export async function deleteLeague(id) {
  await apiClient.delete(`/leagues/${id}`);
}

export async function registerTeam(leagueId, payload) {
  const { data } = await apiClient.post(`/leagues/${leagueId}/teams`, payload);
  return data;
}

export async function deleteTeam(teamId) {
  await apiClient.delete(`/teams/${teamId}`);
}


export async function approveTeam(teamId) {
  const { data } = await apiClient.patch(`/teams/${teamId}/approve`);
  return data;
}

export async function rejectTeam(teamId) {
  const { data } = await apiClient.patch(`/teams/${teamId}/reject`);
  return data;
}

export async function recordResult(teamId, won) {
  const { data } = await apiClient.patch(`/teams/${teamId}/result`, null, { params: { won } });
  return data;
}