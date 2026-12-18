import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  APP_STORE_URL,
  DEFAULT_CAMPAIGN,
  TRACTION_CHANNELS,
  channelDestination,
  channelLink,
  channelMediaSource,
  isBot,
  isTractionChannel,
  landingStoreHref,
  oneLinkBase,
  parseCampaign,
  playStoreUrlWithReferrer,
} from '@/lib/traction';
import { UA } from './userAgents';

const ONELINK = new URL('https://traxn.onelink.me/uK54');

/** Next.js file conventions that become routes of their own under a folder. */
const METADATA_ROUTES = ['opengraph-image', 'twitter-image', 'icon', 'apple-icon', 'sitemap', 'robots', 'manifest'];

/** Every route name under /traction that a static file or folder already owns. */
function reservedTractionNames(): string[] {
  const dir = fileURLToPath(new URL('../app/traction/', import.meta.url));
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return /^[_[(@]/.test(entry.name) ? [] : [entry.name];
    const base = entry.name.replace(/\.[^.]+$/, '');
    return METADATA_ROUTES.includes(base) ? [base] : [];
  });
}

describe('channel allow-list', () => {
  it('starts with the agreed channels', () => {
    expect([...TRACTION_CHANNELS]).toEqual([
      'tiktok',
      'instagram',
      'youtube',
      'x',
      'threads',
      'facebook',
      'linkedin',
      'reddit',
      'email',
      'qr',
      'landing',
    ]);
  });

  it('is unique and every name follows the slug rule', () => {
    expect(new Set(TRACTION_CHANNELS).size).toBe(TRACTION_CHANNELS.length);
    for (const channel of TRACTION_CHANNELS) expect(channel).toMatch(/^[a-z0-9_-]{1,32}$/);
  });

  it('never shadows a static route under /traction', () => {
    const reserved = reservedTractionNames();
    expect(reserved).toEqual(expect.arrayContaining(['get', 'data', 'privacy', 'terms', 'qr-code', 'opengraph-image']));
    for (const name of reserved) expect(isTractionChannel(name)).toBe(false);
  });

  it('rejects unknown and differently cased names', () => {
    expect(isTractionChannel('tiktok')).toBe(true);
    expect(isTractionChannel('TikTok')).toBe(false);
    expect(isTractionChannel('tiktk')).toBe(false);
    expect(isTractionChannel('')).toBe(false);
  });

  it('maps each channel to a traxn_ media source that is never an integration name', () => {
    for (const channel of TRACTION_CHANNELS) {
      const pid = channelMediaSource(channel);
      expect(pid).toBe(`traxn_${channel}`);
      expect(pid.endsWith('_int')).toBe(false);
    }
  });
});

describe('channelLink', () => {
  it('is the public URL of the channel route', () => {
    expect(channelLink('qr')).toBe('https://www.softmaxco.io/traction/qr');
  });
});

describe('parseCampaign', () => {
  it('keeps slugs and drops everything else', () => {
    expect(parseCampaign('newyear26')).toBe('newyear26');
    expect(parseCampaign('spring_push-2')).toBe('spring_push-2');
    expect(parseCampaign('a'.repeat(32))).toBe('a'.repeat(32));
    expect(parseCampaign('a'.repeat(33))).toBeNull();
    expect(parseCampaign('NewYear')).toBeNull();
    expect(parseCampaign('new year')).toBeNull();
    expect(parseCampaign('x&pid=evil')).toBeNull();
    expect(parseCampaign('')).toBeNull();
    expect(parseCampaign(null)).toBeNull();
    expect(parseCampaign(undefined)).toBeNull();
  });
});

describe('oneLinkBase', () => {
  it('accepts an https URL and nothing else', () => {
    expect(oneLinkBase(' https://traxn.onelink.me/uK54 ')?.toString()).toBe('https://traxn.onelink.me/uK54');
    expect(oneLinkBase(undefined)).toBeNull();
    expect(oneLinkBase('')).toBeNull();
    expect(oneLinkBase('   ')).toBeNull();
    expect(oneLinkBase('http://traxn.onelink.me/uK54')).toBeNull();
    expect(oneLinkBase('not a url')).toBeNull();
  });
});

describe('isBot', () => {
  it('catches link previews and crawlers', () => {
    for (const ua of [
      UA.facebookPreview,
      UA.twitterPreview,
      UA.linkedinPreview,
      UA.slackPreview,
      UA.whatsappPreview,
      UA.telegramPreview,
      UA.discordPreview,
      UA.googlebotMobile,
    ]) {
      expect(isBot(ua), ua).toBe(true);
    }
  });

  it('lets people through, in-app browsers included', () => {
    for (const ua of [UA.iphone, UA.instagramIphone, UA.tiktokAndroid, UA.android, UA.mac, UA.windows]) {
      expect(isBot(ua), ua).toBe(false);
    }
  });
});

describe('channelDestination', () => {
  const base = { channel: 'tiktok' as const, campaign: null, oneLink: ONELINK };

  it('sends phones to the OneLink with pid, campaign and channel', () => {
    for (const ua of [UA.iphone, UA.instagramIphone, UA.android, UA.tiktokAndroid]) {
      const url = new URL(channelDestination({ ...base, userAgent: ua }));
      expect(url.origin + url.pathname).toBe('https://traxn.onelink.me/uK54');
      expect(url.searchParams.get('pid')).toBe('traxn_tiktok');
      expect(url.searchParams.get('c')).toBe(DEFAULT_CAMPAIGN);
      expect(url.searchParams.get('af_channel')).toBe('tiktok');
    }
  });

  it('carries a named campaign', () => {
    const url = new URL(channelDestination({ ...base, campaign: 'newyear26', userAgent: UA.iphone }));
    expect(url.searchParams.get('c')).toBe('newyear26');
  });

  it('does not change the OneLink template it was given', () => {
    channelDestination({ ...base, userAgent: UA.iphone });
    expect(ONELINK.toString()).toBe('https://traxn.onelink.me/uK54');
  });

  it('sends desktop and previews to the landing page', () => {
    for (const ua of [UA.mac, UA.windows, '', UA.facebookPreview, UA.twitterPreview, UA.googlebotMobile]) {
      expect(channelDestination({ ...base, userAgent: ua }), ua).toBe('/traction');
    }
  });

  it('falls back to the stores when the OneLink is not configured', () => {
    expect(channelDestination({ ...base, oneLink: null, userAgent: UA.iphone })).toBe(APP_STORE_URL);
    expect(channelDestination({ ...base, oneLink: null, userAgent: UA.android })).toBe(
      playStoreUrlWithReferrer('softmaxco', 'tiktok'),
    );
    expect(channelDestination({ ...base, oneLink: null, userAgent: UA.mac })).toBe('/traction');
  });
});

describe('landingStoreHref', () => {
  it('routes phone badges through /traction/landing with the campaign', () => {
    expect(landingStoreHref('ios', 'ios', null)).toBe('/traction/landing');
    expect(landingStoreHref('android', 'android', 'spring')).toBe('/traction/landing?c=spring');
  });

  it('keeps desktop badges on the store pages, since the route would bounce desktop back', () => {
    expect(landingStoreHref('desktop', 'ios', 'spring')).toBe(APP_STORE_URL);
    expect(landingStoreHref('desktop', 'android', null)).toBe(playStoreUrlWithReferrer('softmaxco', 'landing'));
  });
});
