'use client';

import { useSyncExternalStore } from 'react';
import { getConsent, onConsentChange, resetCookieConsent, type Consent } from '@/lib/consent';

const LABEL: Record<Consent, string> = { accepted: 'Accepted all', rejected: 'Rejected all' };

/** Shows the stored choice and reopens the consent panel so the visitor can choose again. */
export default function CookiePreferences() {
  // undefined on the server and during hydration, then the stored choice.
  const consent: Consent | null | undefined = useSyncExternalStore(
    (notify) => onConsentChange(notify),
    getConsent,
    () => undefined,
  );

  return (
    <div className="cookie-prefs">
      <p className="cookie-prefs__status" aria-live="polite">
        Your current choice: <strong>{consent === undefined ? '…' : consent ? LABEL[consent] : 'Not chosen yet'}</strong>
      </p>
      <button type="button" className="cookie-prefs__button" onClick={resetCookieConsent}>Cookie preferences</button>
    </div>
  );
}
