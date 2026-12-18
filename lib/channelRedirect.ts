import { NextResponse, type NextRequest } from 'next/server';
import { channelDestination, oneLinkBase, parseCampaign, type TractionChannel } from '@/lib/traction';

/**
 * The redirect for one channel link. Server only: the OneLink template comes
 * from TRACTION_ONELINK_URL, and with it unset the link still lands on the
 * right store, just without AppsFlyer's click.
 */
export function channelRedirect(request: NextRequest, channel: TractionChannel): NextResponse {
  const destination = channelDestination({
    channel,
    campaign: parseCampaign(request.nextUrl.searchParams.get('c')),
    userAgent: request.headers.get('user-agent') ?? '',
    oneLink: oneLinkBase(process.env.TRACTION_ONELINK_URL),
  });
  const response = NextResponse.redirect(new URL(destination, request.nextUrl), 302);
  /** The target depends on the user agent, so no shared cache may keep it. */
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
