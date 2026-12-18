import { NextResponse, type NextRequest } from 'next/server';
import { channelRedirect } from '@/lib/channelRedirect';
import { isTractionChannel } from '@/lib/traction';

/**
 * softmaxco.io/traction/<channel>[?c=<campaign>]: one link per owned
 * channel (bios, posts, email, QR codes, the landing page's own badges).
 *
 * Phones go to the AppsFlyer OneLink as media source `traxn_<channel>`;
 * desktop and link previews go to the landing page. An unknown channel also
 * goes to the landing page, never a 404, so a mistyped bio link still
 * reaches the app. Folder routes beside this one (get, data, privacy, terms)
 * take priority over it.
 */
export const dynamic = 'force-dynamic';

export function GET(request: NextRequest, { params }: { params: { channel: string } }) {
  if (!isTractionChannel(params.channel)) {
    return NextResponse.redirect(new URL('/traction', request.nextUrl), 302);
  }
  return channelRedirect(request, params.channel);
}
