/**
 * Admin sign-in email, read on the server from the ADMIN_PANEL_EMAIL environment variable.
 * Empty when unset, which disables admin sign-in instead of falling back to a guessable default.
 * Not available in client components (non-public env vars are server-only); use the session email there.
 */
export const ADMIN_EMAIL = (process.env.ADMIN_PANEL_EMAIL ?? '').trim().toLowerCase()
