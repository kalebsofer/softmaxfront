'use client';

import { useEffect } from 'react';

/** Takes the provider's answer out of the address bar and the browser history. */
export default function ForgetAnswer() {
  useEffect(() => {
    window.history.replaceState(null, '', window.location.pathname);
  }, []);
  return null;
}
