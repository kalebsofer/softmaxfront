import Link from 'next/link';
import type { ReactNode } from 'react';
import { footerLinks, navLinks, site, type NavKey } from '@/content/smc/site';
import FigureMotion from './FigureMotion';
import NavMenu from './NavMenu';
import { A, Logo } from './primitives';

/**
 * The page frame every Softmax Co page sits in: a hairline ink frame holding
 * the navigation, the page, the footer on an ink band and the title block
 * strip ("Softmax Co | Sheet NN / 08 · Page | location").
 */
export default function Sheet({
  sheet,
  name,
  current,
  children,
}: {
  /** Two-digit sheet number, "01" to "08". */
  sheet: string;
  /** Page name for the title block. */
  name: string;
  /** Which navigation item is the current page, if any. */
  current?: NavKey;
  children: ReactNode;
}) {
  const menuItems = footerLinks.explore.map((link) => ({
    ...link,
    current: link.href === `/${current}`,
  }));

  return (
    <div className="smc">
      <a href="#content" className="s-skip s-m">
        Skip to content
      </a>
      <div className="s-fr">
        <header>
          <NavMenu
            items={menuItems}
            brand={
              <Link href="/" aria-label="SMC, home" className="flex min-h-11 items-center">
                <Logo height={18} className="md:hidden" />
                <Logo height={22} className="hidden md:block" />
              </Link>
            }
          >
            <nav aria-label="Main" className="s-nav-links">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="s-m"
                  aria-current={current === link.key ? 'page' : undefined}
                >
                  <span className={current === link.key ? 's-cur' : undefined}>{link.label}</span>
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              className="s-m s-nav-cta"
              aria-current={current === 'contact' ? 'page' : undefined}
            >
              <span aria-hidden="true" className="s-dot" />
              <span>{site.cta}</span>
            </Link>
          </NavMenu>
        </header>

        <main id="content">{children}</main>

        <footer>
          <div className="s-ink">
            <div className="s-w pb-8 pt-10 desk:pt-[72px]">
              <div className="s-foot-grid">
                <div className="s-col gap-5">
                  <div className="flex items-center gap-3.5">
                    <Logo height={22} />
                    <span className="s-m">/ {site.name}</span>
                  </div>
                  <div className="s-h s-h4 max-w-[420px]">{site.tagline}</div>
                  <div className="s-mut">{site.location}</div>
                </div>
                <nav aria-label="Explore" className="s-col s-foot-links gap-1">
                  <span className="s-m s-mut mb-2">Explore</span>
                  {footerLinks.explore.map((link) => (
                    <A key={link.href} href={link.href}>
                      {link.label}
                    </A>
                  ))}
                </nav>
                <nav aria-label="Connect" className="s-col s-foot-links gap-1">
                  <span className="s-m s-mut mb-2">Connect</span>
                  {footerLinks.connect.map((link) => (
                    <A key={link.href} href={link.href}>
                      {link.label}
                    </A>
                  ))}
                </nav>
              </div>
              <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-smc-graphite pt-4 text-sm desk:mt-[72px]">
                <span>
                  © {new Date().getFullYear()} {site.name} ·{' '}
                  <Link href={site.privacyHref} className="inline-flex min-h-11 items-center underline underline-offset-4">
                    Privacy policy
                  </Link>
                </span>
                <span className="s-mut">{site.registered}</span>
              </div>
            </div>
          </div>
          <div className="s-tb">
            <div className="s-m">{site.name}</div>
            <div className="s-m">
              Sheet {sheet} / 0{site.totalSheets} · {name}
            </div>
            <div className="s-m">{site.location}</div>
          </div>
        </footer>
      </div>
      <FigureMotion />
    </div>
  );
}
