import { contact } from '@/content/copy';

/** Site-wide facts for the Softmax Co pages. */
export const site = {
  url: 'https://www.softmaxco.io',
  name: 'Softmax Co',
  short: 'SMC',
  tagline: 'Complex problems. Experienced engineers. Frontier AI.',
  location: 'Based in London. Delivering globally.',
  email: 'hello@softmaxco.io',
  cta: 'Book a discovery call',
  // The booking provider, owner, duration and availability are configured in
  // Google Calendar and referenced once, in content/copy.ts. Do not duplicate it.
  bookingUrl: contact.booking.url,
  // As stated on the site's own privacy policy.
  registered: 'Softmax Ltd. Registered in England and Wales, company number 15897507.',
  privacyHref: '/privacy',
  totalSheets: 8,
} as const;

export type NavKey = 'expertise' | 'work' | 'about' | 'contact';

export const navLinks: Array<{ key: NavKey; label: string; href: string }> = [
  { key: 'expertise', label: 'Expertise', href: '/expertise' },
  { key: 'work', label: 'Our work', href: '/work' },
  { key: 'about', label: 'About', href: '/about' },
];

export const footerLinks = {
  explore: [
    ...navLinks.map(({ label, href }) => ({ label, href })),
    { label: 'Contact', href: '/contact' },
  ],
  connect: [
    { label: site.cta, href: '/contact' },
    { label: 'Email', href: `mailto:${site.email}` },
  ],
};
