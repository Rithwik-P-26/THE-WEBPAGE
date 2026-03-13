'use client';

import { useState, useEffect, useCallback } from 'react';

const SESSION_KEY = 'dadc-loading-shown';

export function useLoadingComplete() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem(SESSION_KEY);
    if (!shown) {
      setShouldShow(true);
    } else {
      setHasLoaded(true);
    }
  }, []);

  const onComplete = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, 'true');
    setHasLoaded(true);
  }, []);

  return { hasLoaded, shouldShow, onComplete };
}
