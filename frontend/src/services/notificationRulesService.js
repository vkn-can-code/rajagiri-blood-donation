// Admin notification-rules API client (NEX-68).
// Contract: GET/PUT /api/admin/notification-rules (NEX-42 backend-gap §1, implemented in NEX-67).
// PUT is a partial update and returns the full rules object.
//
// Set REACT_APP_MOCK_NOTIFICATION_RULES=true to run against the in-memory mock below.
// To use the real API, unset the flag (or set it to anything else). That is the only change.
import api from './api';

export const USE_MOCK = process.env.REACT_APP_MOCK_NOTIFICATION_RULES === 'true';

export const DEFAULT_RULES = Object.freeze({
  cooldown_days: 90,
  radius_km: Object.freeze({ normal: 25, high: 50, critical: null }), // null = unlimited
  include_donors_without_location: true,
  default_quiet_hours: Object.freeze({ start: '22:00', end: '07:00' }),
  critical_bypass_quiet_hours: false,
  daily_push_cap: 3,
  max_pushes_per_request: 1,
  volunteer_cap_multiplier: 3,
});

const clone = (o) => JSON.parse(JSON.stringify(o));

// ---- mock (same shapes and validation errors as the backend) ----
let mockRules = clone(DEFAULT_RULES);
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));
const mockError = (status, data) => Object.assign(new Error(data.message), { response: { status, data } });

const mockGet = async () => { await delay(); return clone(mockRules); };
const mockPut = async (patch) => {
  await delay(600);
  if (patch.cooldown_days !== undefined && patch.cooldown_days < 56) {
    throw mockError(400, {
      message: 'Invalid notification rules', code: 'VALIDATION_ERROR',
      errors: [{ field: 'cooldown_days', message: 'must be an integer from 56 to 365' }],
    });
  }
  mockRules = { ...mockRules, ...clone(patch) };
  return clone(mockRules);
};

export const getNotificationRules = async () => {
  try {
    if (USE_MOCK) return await mockGet();
    return (await api.get('/admin/notification-rules')).data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Error loading notification rules');
  }
};

/** Resolves to the full saved rules. Rejects with Error carrying `.fieldErrors` ({field: message}) on 400. */
export const updateNotificationRules = async (patch) => {
  try {
    if (USE_MOCK) return await mockPut(patch);
    return (await api.put('/admin/notification-rules', patch)).data;
  } catch (error) {
    const err = new Error(error.response?.data?.message || 'Error saving notification rules');
    err.fieldErrors = Object.fromEntries((error.response?.data?.errors || []).map((e) => [e.field, e.message]));
    throw err;
  }
};
