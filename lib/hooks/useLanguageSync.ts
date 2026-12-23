'use client';

/**
 * Standalone no-op.
 *
 * In CartShift this synced the language preference of authenticated portal
 * users to Firestore. The independent portfolio has no portal/auth, and the
 * hook only ever acted for signed-in portal users, so portfolio behavior is
 * unchanged.
 */
export function useLanguageSync() {}
