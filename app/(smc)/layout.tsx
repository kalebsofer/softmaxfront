import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { site } from '@/content/smc/site';
import './smc.css';

// Self-hosted by next/font at build time; nothing is requested from Google at runtime.
const archivo = Archivo({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
  display: 'swap',
});
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  openGraph: { siteName: site.name, type: 'website', locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  alternateName: site.short,
  legalName: 'Softmax Ltd',
  url: site.url,
  logo: `${site.url}/brand/smc-primary.svg`,
  email: site.email,
  slogan: site.tagline,
  address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
};

/** Layout for the Softmax Co pages: Home, Expertise, Our work, case studies, About, Contact. */
export default function SmcLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`}>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
    </div>
  );
}
