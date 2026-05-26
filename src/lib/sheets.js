import { sheetsEndpoint } from '../config/restaurant';

// Fire-and-forget log to a Google Apps Script web app. If no endpoint is
// configured, this is a no-op — the WhatsApp flow must never depend on it.
// `no-cors` keeps it simple (we don't read the response); Apps Script appends a row.
export function logToSheet(type, payload) {
  if (!sheetsEndpoint) return;
  try {
    fetch(sheetsEndpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type, ...payload, ts: new Date().toISOString() }),
    }).catch(() => {});
  } catch (_) {
    // never block the user
  }
}

export const logReservation = (payload) => logToSheet('reservation', payload);
export const logOrder = (payload) => logToSheet('order', payload);
