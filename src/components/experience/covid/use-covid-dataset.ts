'use client';

import { useCallback, useEffect, useState } from 'react';
import { loadCovidDataset, type CovidDataset } from '@/lib/covid-uk';

export type CovidDatasetState = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; data: CovidDataset };

/** Loads and validates the bundled dataset. A failed load (network or validation) is an `error` state that `retry` clears. */
export function useCovidDataset(loader: () => Promise<CovidDataset> = loadCovidDataset) {
  const [state, setState] = useState<CovidDatasetState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    loader().then(
      (data) => { if (live) setState({ status: 'ready', data }); },
      (error: unknown) => { if (live) setState({ status: 'error', message: error instanceof Error ? error.message : 'The data could not be loaded.' }); },
    );
    return () => { live = false; };
  }, [loader, attempt]);

  const retry = useCallback(() => { setState({ status: 'loading' }); setAttempt((n) => n + 1); }, []);
  return { state, retry };
}
