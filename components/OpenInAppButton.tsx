'use client';

import { useCallback } from 'react';

/**
 * Best-effort "open the native app" button, shared by the invite and
 * partner pages.
 *
 * On iOS/Android, if the app is installed AND the Universal Link / App Link
 * has been verified, the user never sees the page - iOS/Android intercepts
 * the HTTPS URL before the browser is asked to render anything. So this
 * button mostly exists for the edge cases where verification hasn't
 * propagated yet, where an in-app browser (TikTok, Instagram) kept the link,
 * or where the user explicitly chose "open in browser" from a long-press. In
 * those cases the tractionhealth:// scheme will prompt to open the app. If
 * the app is not installed, nothing visible happens and the user falls
 * through to the store button above it.
 */
export default function OpenInAppButton({ deepLink }: { deepLink: string }) {
  const onClick = useCallback(() => {
    window.location.href = deepLink;
  }, [deepLink]);

  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full text-sm md:text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-3 md:py-4 border border-border rounded-full"
    >
      Already have it? Open in traxn
    </button>
  );
}
