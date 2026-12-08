'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Item = { label: string; href: string; current: boolean };

/**
 * The navigation bar. Below 768px it collapses to the logo, the booking button
 * and a menu button, which opens the page links as a panel under the bar.
 * The bar's static content is rendered on the server and passed in.
 */
export default function NavMenu({
  items,
  brand,
  children,
}: {
  items: Item[];
  brand: React.ReactNode;
  /** Desktop links and the booking button. */
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="s-nav">
        {brand}
        <div className="flex items-center gap-2 md:gap-7 desk:gap-10">
          {children}
          <button
            type="button"
            className="s-menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="smc-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {open ? (
        <nav id="smc-menu" aria-label="Menu" className="s-menu">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="s-m"
              aria-current={item.current ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <span className={item.current ? 's-cur' : undefined}>{item.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}
