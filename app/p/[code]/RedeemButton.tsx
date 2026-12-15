'use client';

import { useCallback, type MouseEvent } from 'react';

/**
 * iPhone, before install: copy the partner's link, then open Apple's
 * redemption page with the code filled in. The follower subscribes there and
 * downloads traxn; on first open the app can ask "Who sent you?" and offer
 * Paste, which is why the link is copied first.
 *
 * It is a real link, so it still opens the App Store without JavaScript or
 * when the clipboard is refused. Navigation waits briefly for the copy,
 * because leaving the page can cancel a pending clipboard write.
 */
export default function RedeemButton({ redeemUrl, link }: { redeemUrl: string; link: string }) {
  const onClick = useCallback(
    async (event: MouseEvent<HTMLAnchorElement>) => {
      if (!navigator.clipboard?.writeText) return;
      event.preventDefault();
      try {
        await Promise.race([
          navigator.clipboard.writeText(link),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      } catch {
        /** A refused copy still goes to the App Store. */
      }
      window.location.href = redeemUrl;
    },
    [link, redeemUrl],
  );

  return (
    <a
      href={redeemUrl}
      onClick={onClick}
      className="block w-full text-sm md:text-xl font-semibold bg-foreground text-background py-3 md:py-5 rounded-full hover:opacity-90 transition-opacity mb-3 md:mb-4"
    >
      Redeem on the App Store
    </a>
  );
}
