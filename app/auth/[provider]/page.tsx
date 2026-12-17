import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import ForgetAnswer from './ForgetAnswer';

/**
 * Where Apple's and TikTok's pages send a traxn sign-in back to. The app owns
 * these links (public/.well-known), so this page is only seen when the phone
 * did not hand the link over.
 */
const PROVIDERS: Record<string, string> = { apple: 'Apple', tiktok: 'TikTok' };

export const metadata: Metadata = {
  title: 'Signing in to traxn',
  robots: { index: false, follow: false },
  /** The address holds the provider's answer; nothing this page loads may be told it. */
  referrer: 'no-referrer',
};

export default function AuthReturnPage({ params }: { params: { provider: string } }) {
  const provider = PROVIDERS[params.provider];
  if (!provider) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ForgetAnswer />
      <main className="flex-1 flex items-center justify-center px-6 py-16 md:py-24">
        <div className="w-full max-w-md text-center">
          <Image
            src="/images/traction/traction-lockup-horizontal.svg"
            alt="traxn"
            width={61}
            height={16}
            className="h-4 md:h-8 w-auto mx-auto mb-12"
          />
          <h1 className="text-3xl font-bold text-foreground mb-3 text-balance">Go back to traxn</h1>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Your phone did not return you to the app, so signing in with {provider} did not finish.
            Open traxn and try again, or choose another way to sign in.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
