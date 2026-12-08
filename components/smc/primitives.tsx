import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

/** Joins class names, skipping empty ones. */
export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ');

// The SMC mark. Geometry is the supplied original and is never redrawn.
const SM =
  'M360 12Q295 12 238 0.5Q181-11 137.5-37Q94-63 69-105.5Q44-148 44-210Q44-214 44-219Q44-224 45-227L218-227Q218-224 217.5-219.5Q217-215 217-212Q217-180 233.5-160.5Q250-141 280-132.5Q310-124 350-124Q372-124 391-126Q410-128 425-133Q440-138 451.5-145.5Q463-153 468.5-163.5Q474-174 474-188Q474-211 456.5-226Q439-241 409.5-251Q380-261 343-270Q306-279 266-289Q226-299 189-314Q152-329 122.5-352Q93-375 75.5-409.5Q58-444 58-493Q58-547 81-586.5Q104-626 144.5-651Q185-676 238-687.5Q291-699 351-699Q410-699 461.5-687Q513-675 553-649.5Q593-624 615.5-585.5Q638-547 639-493L639-481L467-481L467-488Q467-511 454.5-528.5Q442-546 417-556.5Q392-567 355-567Q318-567 292.5-560Q267-553 253.5-540Q240-527 240-509Q240-487 257.5-473Q275-459 305-449Q335-439 372-430.5Q409-422 448.5-412.5Q488-403 525-388.5Q562-374 592-351.5Q622-329 639.5-296Q657-263 657-216Q657-134 618.5-84Q580-34 512.5-11Q445 12 360 12ZM890 0L727 0L727-687L988-687L1071-381Q1076-365 1083-337.5Q1090-310 1097-280Q1104-250 1109-226L1117-226Q1121-245 1127-271.5Q1133-298 1140-327.5Q1147-357 1153-382L1237-687L1491-687L1491 0L1317 0L1317-293Q1317-336 1317.5-380Q1318-424 1319-460Q1320-496 1320-512L1312-512Q1309-497 1302.5-468.5Q1296-440 1288.5-409.5Q1281-379 1275-357L1175 0L1031 0L930-357Q925-377 918-405Q911-433 904.5-462Q898-491 893-511L885-511Q886-485 887-447.5Q888-410 889-369.5Q890-329 890-293L890 0Z';
const C =
  'M1912 12Q1801 12 1723.5-26.5Q1646-65 1606-144Q1566-223 1566-344Q1566-522 1655.5-610.5Q1745-699 1912-699Q2005-699 2077-667.5Q2149-636 2189.5-573.5Q2230-511 2230-418L2055-418Q2055-462 2037.5-493.5Q2020-525 1988.5-542Q1957-559 1912-559Q1856-559 1820-536Q1784-513 1767-470Q1750-427 1750-366L1750-321Q1750-260 1767-216.5Q1784-173 1819.5-150.5Q1855-128 1911-128Q1959-128 1992.5-144Q2026-160 2043.5-191.5Q2061-223 2061-267L2230-267Q2230-174 2190.5-112Q2151-50 2079.5-19Q2008 12 1912 12Z';

/** The SMC logo: "SM" in the current text color, the "C" in signal orange. */
export function Logo({ height, className }: { height: number; className?: string }) {
  return (
    <svg
      role="img"
      aria-label="SMC"
      viewBox="44 -699 2186 711"
      className={className}
      style={{ height, width: Math.round(height * 3.075), flex: 'none' }}
    >
      <path fill="currentColor" d={SM} />
      <path className="fill-smc-signal" d={C} />
    </svg>
  );
}

/** Solid square: a client engagement. Outlined square: the proprietary product. */
export function Marker({ kind }: { kind: 'client' | 'product' }) {
  return <span aria-hidden="true" className={kind === 'client' ? 's-sq' : 's-osq'} />;
}

export function Stamp({ children = 'Illustrative' }: { children?: ReactNode }) {
  return <span className="s-m s-st">{children}</span>;
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {items.map((item) => (
        <li key={item} className="s-ch">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Ruled header row that opens a section: "NN / Name" left, figure references right. */
export function SectionHeader({
  n,
  name,
  right,
  bare,
}: {
  n: string;
  name: string;
  right?: string;
  /** On an ink band the header has no rule above it. */
  bare?: boolean;
}) {
  return (
    <div className="s-sh" style={bare ? { borderTop: 0, paddingTop: 0 } : undefined}>
      <span className="s-m">
        {n} / {name}
      </span>
      {right ? <span className="s-m s-mut">{right}</span> : null}
    </div>
  );
}

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/** An anchor that uses the router for internal routes. */
export function A({
  href,
  className,
  style,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  'aria-label'?: string;
  'aria-current'?: 'page';
}) {
  if (isExternal(href) || href.startsWith('#')) {
    return (
      <a href={href} className={className} style={style} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style} {...rest}>
      {children}
    </Link>
  );
}

/** The one call to action. Ink on paper, or reversed on an ink band. */
export function Button({
  href,
  children,
  dot,
  arrow = '→',
  reversed,
  className,
}: {
  href: string;
  children: ReactNode;
  dot?: boolean;
  arrow?: string;
  reversed?: boolean;
  className?: string;
}) {
  return (
    <A href={href} className={cx('s-btn', reversed && 's-btn-rev', className)}>
      {dot ? <span aria-hidden="true" className="s-dot" /> : null}
      <span>{children}</span>
      <span aria-hidden="true">{arrow}</span>
    </A>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <A href={href} className={cx('s-lnk', className)}>
      {children}
    </A>
  );
}

export function RuledList({ items, mono }: { items: ReactNode[]; mono?: boolean }) {
  return (
    <ul className={cx('s-rl', mono && 's-rl-mono')}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** A stack of paragraphs. */
export function Paras({
  items,
  muted = true,
  className,
  gap = 16,
}: {
  items: string[];
  muted?: boolean;
  className?: string;
  gap?: number;
}) {
  return (
    <div className={cx('s-col', className)} style={{ gap }}>
      {items.map((p) => (
        <p key={p} className={cx('s-p', muted && 's-mut')}>
          {p}
        </p>
      ))}
    </div>
  );
}

export const MICROCOPY = 'Speak directly with an engineer. No cost, no obligation.';
