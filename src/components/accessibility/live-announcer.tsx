'use client';

import { useEffect, useState } from 'react';

type Listener = (message: string) => void;
let listener: Listener | null = null;

/** Announces a short status message to screen readers (polite live region). Safe to call before the region mounts. */
export function announce(message: string): void {
  listener?.(message);
}

/** The single polite live region for status messages (SC 4.1.3). Mounted once in the root layout. */
export default function LiveAnnouncer() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    // A repeated message must still be announced, so it is cleared first and set on the next frame.
    listener = (next) => {
      setMessage('');
      requestAnimationFrame(() => setMessage(next));
    };
    return () => {
      listener = null;
    };
  }, []);
  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}
