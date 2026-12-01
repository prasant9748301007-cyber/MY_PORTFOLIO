export const CONTACT_COOLDOWN_MS = 60 * 1000;
const LAST_SENT_STORAGE_KEY = 'portfolio_contact_last_sent_at';

let memoryLastSentAt = 0;

function isConfiguredValue(value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  return Boolean(trimmed) && !trimmed.startsWith('your_');
}

/**
 * Reads EmailJS configuration from Vite public environment variables.
 */
export function getEmailJsConfig(env = import.meta.env) {
  const serviceId = (env?.VITE_EMAILJS_SERVICE_ID || '').trim();
  const templateId = (env?.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const publicKey = (env?.VITE_EMAILJS_PUBLIC_KEY || '').trim();

  const isConfigured =
    isConfiguredValue(serviceId) &&
    isConfiguredValue(templateId) &&
    isConfiguredValue(publicKey);

  return { serviceId, templateId, publicKey, isConfigured };
}

export function getLastSentTimestamp() {
  try {
    const raw = window.localStorage.getItem(LAST_SENT_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? Math.max(parsed, memoryLastSentAt) : memoryLastSentAt;
  } catch {
    return memoryLastSentAt;
  }
}

export function recordSentTimestamp(timestamp = Date.now()) {
  memoryLastSentAt = timestamp;
  try {
    window.localStorage.setItem(LAST_SENT_STORAGE_KEY, String(timestamp));
  } catch {
    // Ignore storage quota / privacy mode failures; in-memory fallback remains active.
  }
}

export function getRemainingCooldownSeconds(
  now = Date.now(),
  lastSentAt = getLastSentTimestamp(),
  cooldownMs = CONTACT_COOLDOWN_MS
) {
  if (!lastSentAt) {
    return 0;
  }
  const remainingMs = cooldownMs - (now - lastSentAt);
  return remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0;
}
