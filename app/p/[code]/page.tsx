import { cache } from 'react';
import { headers } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import QRCode from 'qrcode';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import OpenInAppButton from '@/components/OpenInAppButton';
import { tractionLanding as landing } from '@/content/copy';
import { APP_STORE_URL, PLAY_STORE_URL, detectPlatform } from '@/lib/traction';
import {
  appStoreRedeemUrl,
  formatEndDate,
  isBot,
  lookupPartner,
  normalizePartnerCode,
  offerLine,
  partnerDeepLink,
  partnerLink,
  playStoreUrlWithPartnerCode,
  possessive,
  recordPartnerClick,
  visitorCountry,
  type Partner,
  type PartnerLookup,
  type PartnerPlatform,
} from '@/lib/partners';
import RedeemButton from './RedeemButton';

/**
 * A creator's link, softmaxco.io/p/<code> (traxn Pro partner offers, board 12).
 *
 * It always renders and never redirects by itself, because TikTok's and
 * Instagram's in-app browsers do not reliably hand a link to an app or a
 * store. With the app installed and the link verified, the phone opens the
 * app at /p/<code> and this page is never seen.
 */
export const dynamic = 'force-dynamic';

/** One backend read per request, shared by the metadata and the page. */
const lookup = cache((code: string, country: string | null) => lookupPartner(code, country));

function requestContext() {
  const h = headers();
  const userAgent = h.get('user-agent') ?? '';
  return {
    userAgent,
    platform: detectPlatform(userAgent) as PartnerPlatform,
    country: visitorCountry(h.get('x-vercel-ip-country')),
  };
}

export async function generateMetadata({ params }: { params: { code: string } }): Promise<Metadata> {
  const code = normalizePartnerCode(params.code);
  const result: PartnerLookup = code ? await lookup(code, requestContext().country) : { state: 'unknown' };
  const title = result.state === 'active' ? `A gift from ${result.partner.displayName}` : 'traxn';
  return {
    title,
    /** Outside the partner's countries the page says nothing of the offer (K83), nor does its preview. */
    description: result.state === 'country' ? landing.hero.lead : 'A traxn Pro offer from a creator you follow.',
    /** Partner links are shared by creators, not found by search. */
    robots: { index: false, follow: false },
  };
}

export default async function PartnerPage({ params }: { params: { code: string } }) {
  const code = normalizePartnerCode(params.code);
  const { userAgent, platform, country } = requestContext();

  if (!code) {
    /** Still 200, as on /invite: a 404 under /p/* would hurt link verification. */
    return <Unknown platform={platform} />;
  }

  const [result] = await Promise.all([
    lookup(code, country),
    isBot(userAgent) ? Promise.resolve() : recordPartnerClick(code, platform, country),
  ]);

  switch (result.state) {
    case 'active':
      return <Active partner={result.partner} platform={platform} />;
    case 'ended':
      return <Ended name={result.displayName} code={code} platform={platform} />;
    case 'country':
      return <Plain platform={platform} />;
    case 'unavailable':
      return <Unavailable code={code} platform={platform} />;
    default:
      return <Unknown platform={platform} code={code} />;
  }
}

/* ------------------------------------------------------------------ states */

function Active({ partner, platform }: { partner: Partner; platform: PartnerPlatform }) {
  const { code, displayName, level, endsAt } = partner;
  const ends = endsAt ? formatEndDate(endsAt) : null;
  const foot = <Foot lead={`For new members.${ends ? ` Ends ${ends}.` : ''}`} />;

  if (platform === 'desktop') {
    return (
      <Desktop
        code={code}
        codeLabel={`${possessive(displayName)} code`}
        line={`Scan with your phone’s camera to get ${possessive(displayName)} ${level}% off your first year of traxn Pro.`}
        foot={foot}
      />
    );
  }

  return (
    <Shell foot={foot}>
      <Heading>A gift from {displayName}</Heading>
      <Lead>{offerLine(level, platform)}</Lead>
      <CodeCard label={`${possessive(displayName)} code`} code={code} />
      <PlatformButtons code={code} platform={platform} />
      <Note>
        {platform === 'android'
          ? `${possessive(displayName)} code is applied when you open traxn. There is nothing to type.`
          : `This copies ${possessive(displayName)} link and opens the App Store with the code filled in. Subscribe there, then download traxn.`}
      </Note>
    </Shell>
  );
}

function Ended({ name, code, platform }: { name: string; code: string; platform: PartnerPlatform }) {
  return (
    <Shell foot={<Foot />}>
      <Heading>{possessive(name)} offer has ended</Heading>
      <Lead>traxn is free to use, and Pro is there when you want it.</Lead>
      <PlainStoreButtons platform={platform} deepLink={partnerDeepLink(code)} />
    </Shell>
  );
}

/**
 * A visitor outside the partner's countries (K83): the plain download page,
 * with no partner, no offer and no code, so the "Open in traxn" fallback is
 * left out too, as it would carry the code into the app.
 */
function Plain({ platform }: { platform: PartnerPlatform }) {
  return (
    <Shell foot={<Foot />}>
      <Heading>{landing.hero.title}</Heading>
      <Lead>{landing.hero.lead}</Lead>
      <PlainStoreButtons platform={platform} deepLink={null} />
    </Shell>
  );
}

function Unknown({ platform, code }: { platform: PartnerPlatform; code?: string }) {
  return (
    <Shell foot={<Foot />}>
      <Heading>We could not find that code</Heading>
      <Lead>traxn is free to use, and Pro is there when you want it.</Lead>
      <PlainStoreButtons platform={platform} deepLink={code ? partnerDeepLink(code) : null} />
    </Shell>
  );
}

/**
 * The backend could not be asked. The code still works in both stores, so the
 * page shows it with the store button and leaves out what only the backend
 * knows: the name, the level and the end date.
 */
function Unavailable({ code, platform }: { code: string; platform: PartnerPlatform }) {
  const foot = <Foot lead="For new members." />;
  if (platform === 'desktop') {
    return (
      <Desktop
        code={code}
        codeLabel="Your code"
        line={'Scan with your phone’s camera to use this code on traxn Pro.'}
        foot={foot}
      />
    );
  }
  return (
    <Shell foot={foot}>
      <Heading>A gift for you</Heading>
      <Lead>This code gives you money off your first year of traxn Pro.</Lead>
      <CodeCard label="Your code" code={code} />
      <PlatformButtons code={code} platform={platform} />
    </Shell>
  );
}

/* -------------------------------------------------------------- pieces */

async function Desktop({
  code,
  codeLabel,
  line,
  foot,
}: {
  code: string;
  codeLabel: string;
  line: string;
  foot: React.ReactNode;
}) {
  /** Made at a high width; CSS scales the SVG down, which keeps the grid crisp. */
  const qrSvg = await QRCode.toString(partnerLink(code), {
    type: 'svg',
    margin: 1,
    width: 640,
    color: { dark: '#1A1F2C', light: '#FAFAF7' },
  });

  return (
    <Shell foot={foot} wide>
      <Heading>Open this on your phone</Heading>
      <Lead wide>{line}</Lead>
      <div
        role="img"
        aria-label={`QR code for softmaxco.io/p/${code}`}
        className="inline-block p-5 md:p-8 rounded-2xl bg-[hsl(var(--surface))] border border-border shadow-[var(--shadow-card)] mb-8 md:mb-10 w-56 md:w-64 [&_svg]:w-full [&_svg]:h-auto [&_svg]:block"
        dangerouslySetInnerHTML={{ __html: qrSvg }}
      />
      <p className="text-xs md:text-sm uppercase tracking-wider text-muted-foreground mb-2 md:mb-3">{codeLabel}</p>
      <p className="text-2xl md:text-4xl font-mono font-medium text-foreground tracking-[0.15em] mb-10 md:mb-12">
        {code}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
        <SecondaryLink href={APP_STORE_URL}>App Store</SecondaryLink>
        <SecondaryLink href={playStoreUrlWithPartnerCode(code)}>Google Play</SecondaryLink>
      </div>
    </Shell>
  );
}

function PlatformButtons({ code, platform }: { code: string; platform: 'ios' | 'android' }) {
  return (
    <>
      {platform === 'ios' ? (
        <RedeemButton redeemUrl={appStoreRedeemUrl(code)} link={partnerLink(code)} />
      ) : (
        <PrimaryLink href={playStoreUrlWithPartnerCode(code)}>Get traxn on Google Play</PrimaryLink>
      )}
      <OpenInAppButton deepLink={partnerDeepLink(code)} />
    </>
  );
}

function PlainStoreButtons({ platform, deepLink }: { platform: PartnerPlatform; deepLink: string | null }) {
  if (platform === 'desktop') {
    return (
      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
        <SecondaryLink href={APP_STORE_URL}>App Store</SecondaryLink>
        <SecondaryLink href={PLAY_STORE_URL}>Google Play</SecondaryLink>
      </div>
    );
  }
  return (
    <>
      {platform === 'ios' ? (
        <PrimaryLink href={APP_STORE_URL}>Get traxn on the App Store</PrimaryLink>
      ) : (
        <PrimaryLink href={PLAY_STORE_URL}>Get traxn on Google Play</PrimaryLink>
      )}
      {deepLink ? <OpenInAppButton deepLink={deepLink} /> : null}
    </>
  );
}

function Shell({ children, foot, wide = false }: { children: React.ReactNode; foot: React.ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-16 md:py-24">
        <div className="w-full max-w-md md:max-w-2xl text-center">
          <Link
            href="/traction"
            className="inline-flex mb-10 md:mb-16 opacity-80 hover:opacity-100 transition-opacity"
          >
            <Image
              src="/images/traction/traction-lockup-horizontal.svg"
              alt="traxn"
              width={61}
              height={16}
              className="h-4 md:h-7 w-auto"
            />
          </Link>
          <div className={`${wide ? 'max-w-2xl' : 'max-w-md'} mx-auto`}>
            {children}
            {foot}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3 md:mb-5 text-balance">{children}</h1>
  );
}

function Lead({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <p
      className={`text-base md:text-xl text-muted-foreground mb-8 md:mb-12 leading-relaxed text-balance ${
        wide ? 'max-w-sm md:max-w-xl mx-auto' : ''
      }`}
    >
      {children}
    </p>
  );
}

function CodeCard({ label, code }: { label: string; code: string }) {
  return (
    <div className="rounded-2xl bg-[hsl(var(--surface))] border border-border px-3 pt-4 pb-5 mb-8 md:mb-10">
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</p>
      <p className="text-4xl md:text-5xl font-mono font-medium text-foreground tracking-[0.15em] break-all">{code}</p>
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-muted-foreground mt-6 md:mt-8 leading-relaxed">{children}</p>;
}

function Foot({ lead }: { lead?: string }) {
  return (
    <p className="mt-12 md:mt-16 pt-4 border-t border-border text-xs md:text-sm text-muted-foreground">
      {lead ? `${lead} ` : ''}
      <Link href="/traction/terms" className="underline underline-offset-2 hover:text-foreground">
        Terms
      </Link>{' '}
      and{' '}
      <Link href="/traction/privacy" className="underline underline-offset-2 hover:text-foreground">
        Privacy
      </Link>
      .
    </p>
  );
}

function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="block w-full text-sm md:text-xl font-semibold bg-foreground text-background py-3 md:py-5 rounded-full hover:opacity-90 transition-opacity mb-3 md:mb-4"
    >
      {children}
    </a>
  );
}

function SecondaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-sm md:text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-2 md:py-3 px-4 md:px-7 border border-border rounded-full"
    >
      {children}
    </a>
  );
}
