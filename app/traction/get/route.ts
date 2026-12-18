import type { NextRequest } from 'next/server';
import { channelRedirect } from '@/lib/channelRedirect';
import { isTractionChannel } from '@/lib/traction';

/**
 * softmaxco.io/traction/get?src=<channel>: the older form of
 * /traction/<channel>, kept because links already posted use it.
 *
 * It promises a store on a phone, so a missing or unknown `src` counts as the
 * landing page's own channel rather than sending the phone to the landing.
 */
export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
  const source = request.nextUrl.searchParams.get('src') ?? '';
  return channelRedirect(request, isTractionChannel(source) ? source : 'landing');
}
