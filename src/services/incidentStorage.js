/**
 * PRD v2: Incident/emergency history storage.
 * Persists incidents in localStorage (simulated database).
 * Keyed by user identifier for multi-user support.
 */

const STORAGE_KEY_PREFIX = 'ice_incidents_';

export function getIncidents(userId) {
  try {
    const key = STORAGE_KEY_PREFIX + (userId || 'anonymous');
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addIncident(userId, incident) {
  const incidents = getIncidents(userId);
  incidents.unshift(incident);
  const key = STORAGE_KEY_PREFIX + (userId || 'anonymous');
  localStorage.setItem(key, JSON.stringify(incidents));
  return incidents;
}

export function updateIncident(userId, requestId, updates) {
  const incidents = getIncidents(userId);
  const idx = incidents.findIndex((i) => i.request_id === requestId);
  if (idx >= 0) {
    incidents[idx] = { ...incidents[idx], ...updates };
    const key = STORAGE_KEY_PREFIX + (userId || 'anonymous');
    localStorage.setItem(key, JSON.stringify(incidents));
  }
  return incidents;
}
