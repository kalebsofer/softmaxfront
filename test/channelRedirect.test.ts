import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { GET as channelGET } from '@/app/traction/[channel]/route';
import { GET as getGET } from '@/app/traction/get/route';
import { APP_STORE_URL } from '@/lib/traction';
import { UA } from './userAgents';

const SITE = 'https://www.softmaxco.io';

function request(path: string, userAgent: string): NextRequest {
  return new NextRequest(`${SITE}${path}`, { headers: { 'user-agent': userAgent } });
}

function channel(path: string, userAgent: string) {
  const name = new URL(path, SITE).pathname.split('/')[2];
  return channelGET(request(path, userAgent), { params: { channel: name } });
}

let saved: string | undefined;
beforeEach(() => {
  saved = process.env.TRACTION_ONELINK_URL;
  process.env.TRACTION_ONELINK_URL = 'https://traxn.onelink.me/uK54';
});
afterEach(() => {
  if (saved === undefined) delete process.env.TRACTION_ONELINK_URL;
  else process.env.TRACTION_ONELINK_URL = saved;
});

describe('/traction/[channel]', () => {
  it('302s a phone to the OneLink and is never cached', () => {
    const res = channel('/traction/instagram?c=newyear26', UA.iphone);
    expect(res.status).toBe(302);
    expect(res.headers.get('cache-control')).toBe('private, no-store');
    expect(res.headers.get('location')).toBe(
      'https://traxn.onelink.me/uK54?pid=traxn_instagram&c=newyear26&af_channel=instagram',
    );
  });

  it('drops a campaign that breaks the slug rule', () => {
    const res = channel('/traction/x?c=%3Cscript%3E', UA.android);
    expect(new URL(res.headers.get('location')!).searchParams.get('c')).toBe('always_on');
  });

  it('sends desktop and previews to the landing page', () => {
    expect(channel('/traction/tiktok', UA.windows).headers.get('location')).toBe(`${SITE}/traction`);
    expect(channel('/traction/tiktok', UA.facebookPreview).headers.get('location')).toBe(`${SITE}/traction`);
  });

  it('sends an unknown channel to the landing page, never a 404', () => {
    const res = channel('/traction/tiktk', UA.iphone);
    expect(res.status).toBe(302);
    expect(res.headers.get('location')).toBe(`${SITE}/traction`);
  });

  it('still reaches a store when the OneLink is unset', () => {
    delete process.env.TRACTION_ONELINK_URL;
    expect(channel('/traction/tiktok', UA.iphone).headers.get('location')).toBe(APP_STORE_URL);
    const play = new URL(channel('/traction/tiktok', UA.android).headers.get('location')!);
    expect(play.hostname).toBe('play.google.com');
    expect(play.searchParams.get('referrer')).toBe('utm_source=softmaxco&utm_medium=tiktok');
  });
});

describe('/traction/get alias', () => {
  it('behaves as /traction/<src>', () => {
    expect(getGET(request('/traction/get?src=qr', UA.iphone)).headers.get('location')).toBe(
      'https://traxn.onelink.me/uK54?pid=traxn_qr&c=always_on&af_channel=qr',
    );
  });

  it('treats a missing or unknown src as the landing page, so a phone still gets a store', () => {
    for (const path of ['/traction/get', '/traction/get?src=nope', '/traction/get?src=Bad%20Value']) {
      const location = new URL(getGET(request(path, UA.android)).headers.get('location')!);
      expect(location.searchParams.get('pid'), path).toBe('traxn_landing');
    }
  });

  it('sends desktop to the landing page', () => {
    expect(getGET(request('/traction/get?src=qr', UA.mac)).headers.get('location')).toBe(`${SITE}/traction`);
  });
});
