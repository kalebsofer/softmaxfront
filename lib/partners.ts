import { PLAY_STORE_URL, TRACTION_APP_STORE_ID } from '@/lib/traction';

/**
 * traxn Pro partner codes, for the `/p/[code]` landing page.
 *
 * The page reads the partner from the traxn backend with the site's own
 * secret (`PARTNER_SITE_AUTH`, sent as the whole Authorization header), and
 * counts one click per render with the code, platform and country only.
 * Server code only: the secret has no NEXT_PUBLIC_ prefix, so it is never
 * bundled for the browser.
 * The backend owns every rule about a code; this file only shapes links and
 * words.
 */

/**
 * Same alphabet as the backend's `normalizeCode`: 4 to 12 letters and
 * digits, upper case, no look-alike characters (no I, L, O, 0 or 1).
 */
const CODE_RE = /^[A-HJKMNP-Z2-9]{4,12}$/;

/** How long the page waits for the backend before it renders without it. */
const BACKEND_TIMEOUT_MS = 2500;

/** Link previews and crawlers that open a link without a person behind it. */
const BOT_RE = /bot|crawler|spider|slurp|facebookexternalhit|embedly|preview|whatsapp|telegram|discord|skype/i;

export type PartnerPlatform = 'ios' | 'android' | 'desktop';

/** A partner whose code can be used now. `endsAt` is an ISO time or null. */
export interface Partner {
  code: string;
  displayName: string;
  level: number;
  endsAt: string | null;
}

/**
 * What the page renders for a code.
 * `unavailable`: the backend could not be asked (not configured, down, slow),
 * so the page still shows the code and the store button, without a name.
 */
export type PartnerLookup =
  | { state: 'active'; partner: Partner }
  | { state: 'ended' | 'country'; displayName: string }
  | { state: 'unknown' }
  | { state: 'unavailable' };

/** A code in the form it is stored in, or null when it cannot be a code. */
export function normalizePartnerCode(value: string): string | null {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    return null;
  }
  const code = decoded.trim().toUpperCase();
  return CODE_RE.test(code) ? code : null;
}

/** The public link a partner shares; the QR code and the copy button use it. */
export function partnerLink(code: string): string {
  return `https://www.softmaxco.io/p/${code}`;
}

/** The app's own scheme, for the "Open in traxn" fallback. */
export function partnerDeepLink(code: string): string {
  return `tractionhealth://p/${code}`;
}

/**
 * Apple's redemption page with the offer code filled in. Each partner's
 * Apple custom code is spelled exactly as their traxn code.
 */
export function appStoreRedeemUrl(code: string): string {
  const params = new URLSearchParams({ ctx: 'offercodes', id: TRACTION_APP_STORE_ID, code });
  return `https://apps.apple.com/redeem?${params.toString()}`;
}

/**
 * Google Play with the code in the install referrer. On first open the app
 * reads `partner_code` with `Application.getInstallReferrerAsync()`; the utm
 * keys keep the install readable in Play's own acquisition reports.
 */
export function playStoreUrlWithPartnerCode(code: string): string {
  const referrer = new URLSearchParams({
    partner_code: code,
    utm_source: 'partner',
    utm_medium: 'landing',
    utm_campaign: code,
  }).toString();
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}

/** The offer in words, as board 12 draws it. Play's partner offers open with 7 days free; Apple's codes do not. */
export function offerLine(level: number, platform: PartnerPlatform): string {
  const base = `${level}% off your first year of traxn Pro`;
  return platform === 'android' ? `${base}, after 7 days free.` : `${base}.`;
}

/** "Sam's", for the code label and the ended heading. */
export function possessive(name: string): string {
  return `${name}’s`;
}

/** "31 January 2027", in the UK, where traxn is run from. */
export function formatEndDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/London',
  }).format(date);
}

export function isBot(userAgent: string): boolean {
  return BOT_RE.test(userAgent);
}

/** A two-letter country from Vercel's edge, or null outside Vercel. */
export function visitorCountry(header: string | null): string | null {
  return header && /^[A-Za-z]{2}$/.test(header) ? header.toUpperCase() : null;
}

function backend(): { base: string; auth: string } | null {
  const base = (process.env.PARTNER_API_URL ?? '').trim().replace(/\/+$/, '');
  const auth = (process.env.PARTNER_SITE_AUTH ?? '').trim();
  return base && auth ? { base, auth } : null;
}

interface LookupError {
  error?: { reason?: string; displayName?: string };
}

/** Ask the backend what to show for a code. Never throws. */
export async function lookupPartner(code: string, country: string | null): Promise<PartnerLookup> {
  const api = backend();
  if (!api) return { state: 'unavailable' };
  const query = country ? `?country=${encodeURIComponent(country)}` : '';
  try {
    const res = await fetch(`${api.base}/api/partners/lookup/${encodeURIComponent(code)}${query}`, {
      headers: { Authorization: api.auth },
      cache: 'no-store',
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });
    if (res.ok) {
      const body = (await res.json()) as Partial<Partner>;
      if (typeof body.displayName !== 'string' || typeof body.level !== 'number') return { state: 'unavailable' };
      return {
        state: 'active',
        partner: {
          code: typeof body.code === 'string' ? body.code : code,
          displayName: body.displayName,
          level: body.level,
          endsAt: typeof body.endsAt === 'string' ? body.endsAt : null,
        },
      };
    }
    if (res.status === 404) {
      const body = (await res.json().catch(() => ({}))) as LookupError;
      const reason = body.error?.reason;
      const displayName = body.error?.displayName;
      if ((reason === 'ended' || reason === 'country') && typeof displayName === 'string') {
        return { state: reason, displayName };
      }
      return { state: 'unknown' };
    }
    console.error(`[partners] lookup answered ${res.status}`);
    return { state: 'unavailable' };
  } catch (error) {
    console.error('[partners] lookup failed:', error);
    return { state: 'unavailable' };
  }
}

/** Count one opening of a partner's link. Never throws; a lost click is not worth a slower page. */
export async function recordPartnerClick(code: string, platform: PartnerPlatform, country: string | null): Promise<void> {
  const api = backend();
  if (!api) return;
  try {
    const res = await fetch(`${api.base}/api/partners/clicks`, {
      method: 'POST',
      headers: { Authorization: api.auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, platform, country }),
      cache: 'no-store',
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });
    if (!res.ok) console.error(`[partners] click answered ${res.status}`);
  } catch (error) {
    console.error('[partners] click failed:', error);
  }
}
