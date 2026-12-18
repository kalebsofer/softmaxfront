/**
 * Store links for the traxn mobile app, shared by the marketing
 * site, the landing page and the invite flow so the ids live in one place.
 */

export const TRACTION_APP_STORE_ID = '6758675167';
export const TRACTION_ANDROID_PACKAGE = 'com.kalebrsofer.tractionhealth';

/** Locale-less App Store URL; Apple redirects to the visitor's storefront. */
export const APP_STORE_URL = `https://apps.apple.com/app/id${TRACTION_APP_STORE_ID}`;

export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${TRACTION_ANDROID_PACKAGE}`;

/**
 * Play Store URL carrying an install-referrer so the source of the install
 * survives through to the app's first launch. Apple has no equivalent without
 * an App Store Connect campaign token, so iOS links stay plain.
 */
export function playStoreUrlWithReferrer(source: string, medium = 'landing'): string {
  const referrer = new URLSearchParams({
    utm_source: source,
    utm_medium: medium,
  }).toString();
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}

export type MobilePlatform = 'ios' | 'android' | 'desktop';

export function detectPlatform(userAgent: string): MobilePlatform {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return 'ios';
  if (/Android/i.test(userAgent)) return 'android';
  return 'desktop';
}

/** Link previews and crawlers that open a link without a person behind it. */
const BOT_RE = /bot|crawler|spider|slurp|facebookexternalhit|embedly|preview|whatsapp|telegram|discord|skype/i;

export function isBot(userAgent: string): boolean {
  return BOT_RE.test(userAgent);
}

/**
 * Owned channels for softmaxco.io/traction/<channel>. Each one reaches
 * AppsFlyer as media source `traxn_<channel>`, so the list is closed: a typo
 * in a bio must never invent a media source. Adding a channel is one line.
 *
 * Never add a name that is also a folder or file route under app/traction
 * (get, data, privacy, terms, ...); those routes win and the channel would be
 * unreachable. A test reads app/traction and enforces this.
 */
export const TRACTION_CHANNELS = [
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
] as const;

export type TractionChannel = (typeof TRACTION_CHANNELS)[number];

/** The public link for an owned channel. */
export function channelLink(channel: TractionChannel): string {
  return `https://www.softmaxco.io/traction/${channel}`;
}

export function isTractionChannel(value: string): value is TractionChannel {
  return (TRACTION_CHANNELS as readonly string[]).includes(value);
}

/**
 * The AppsFlyer media source for an owned channel. It never ends in `_int`
 * (reserved for integrated ad networks), so a TikTok bio click never reads
 * as a paid TikTok ad.
 */
export function channelMediaSource(channel: TractionChannel): string {
  return `traxn_${channel}`;
}

/** Shared slug rule for anything a link carries into a redirect. */
export const SLUG_PATTERN = /^[a-z0-9_-]{1,32}$/;

/** Campaign used when a link names none, so reports never show a blank. */
export const DEFAULT_CAMPAIGN = 'always_on';

/** A campaign slug, or null when it is missing or breaks the slug rule. */
export function parseCampaign(raw: string | null | undefined): string | null {
  return raw && SLUG_PATTERN.test(raw) ? raw : null;
}

/** The OneLink template URL from the environment, or null when unset or not https. */
export function oneLinkBase(raw: string | undefined): URL | null {
  const value = (raw ?? '').trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

export type ChannelRedirect = {
  channel: TractionChannel;
  campaign: string | null;
  userAgent: string;
  /** The OneLink template, or null to fall back to the stores directly. */
  oneLink: URL | null;
};

/** Where a channel link sends someone: a path on this site or an absolute URL. */
export function channelDestination({ channel, campaign, userAgent, oneLink }: ChannelRedirect): string {
  /** Previews get the landing page's card, never AppsFlyer's or Apple's. */
  if (isBot(userAgent)) return '/traction';

  const platform = detectPlatform(userAgent);
  /** The OneLink desktop fallback cannot point here, so desktop never goes through it. */
  if (platform === 'desktop') return '/traction';

  if (oneLink) {
    const url = new URL(oneLink);
    url.searchParams.set('pid', channelMediaSource(channel));
    url.searchParams.set('c', campaign ?? DEFAULT_CAMPAIGN);
    url.searchParams.set('af_channel', channel);
    return url.toString();
  }

  return platform === 'ios' ? APP_STORE_URL : playStoreUrlWithReferrer('softmaxco', channel);
}

/**
 * The landing page's store badge target. Phones go through the channel
 * route so the install is attributed; desktop keeps the store web pages,
 * since the route would send a desktop click straight back to the landing.
 */
export function landingStoreHref(platform: MobilePlatform, store: 'ios' | 'android', campaign: string | null): string {
  if (platform === 'desktop') return store === 'ios' ? APP_STORE_URL : playStoreUrlWithReferrer('softmaxco', 'landing');
  return campaign ? `/traction/landing?c=${campaign}` : '/traction/landing';
}
