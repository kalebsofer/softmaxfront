import Image from 'next/image';
import type { ReactNode } from 'react';
import type { CaseStudy, Outcome } from '@/content/smc/work';
import { experience, type Principle } from '@/content/smc/pages';
import { site } from '@/content/smc/site';
import { Button, MICROCOPY, Marker, Paras, SectionHeader, cx } from './primitives';

/** Opening block of an inner page: sheet label, H1, then a ruled lead and introduction. */
export function PageHead({
  sheet,
  label,
  title,
  lead,
  paras,
  children,
}: {
  sheet: string;
  label: string;
  title: string;
  lead: string;
  paras: string[];
  children?: ReactNode;
}) {
  return (
    <div className="s-w pb-10 pt-8 md:pb-14 md:pt-12 desk:pb-20 desk:pt-14">
      <div className="mb-7 flex justify-between gap-4 desk:mb-14">
        <span className="s-m">{label}</span>
        <span className="s-m s-mut whitespace-nowrap">
          Sheet {sheet} / 0{site.totalSheets}
        </span>
      </div>
      <h1 className="s-h s-h1b mb-6 max-w-[1100px] md:mb-10 desk:mb-14">{title}</h1>
      <div className="s-g2 border-t border-smc-ink pt-5 desk:pt-7">
        <p className="s-lead max-w-[480px] font-medium">{lead}</p>
        <Paras items={paras} className="max-w-[640px]" />
      </div>
      {children}
    </div>
  );
}

/** The closing call to action: the one button, with its line of reassurance. */
export function CtaSection({
  n,
  title,
  body,
  micro = MICROCOPY,
  id,
  big,
}: {
  n: string;
  title: string;
  body: string[];
  micro?: string;
  id?: string;
  /** Home sets the headline at display-1; inner pages use display-2. */
  big?: boolean;
}) {
  return (
    <section className="s-w s-sec s-sec-flush" id={id}>
      <SectionHeader n={n} name="Contact" />
      <div className="s-g2r">
        <h2 className={cx('s-h', big ? 's-h1' : 's-h1b')}>{title}</h2>
        <div className="s-col justify-end gap-6">
          {body.map((text, i) => (
            <p key={text} className={i === 0 ? 's-lead' : 's-p s-mut'}>
              {text}
            </p>
          ))}
          <Button href="/contact" dot className="md:self-start">
            {site.cta}
          </Button>
          <div className="s-m-plain s-mut">{micro}</div>
        </div>
      </div>
    </section>
  );
}

/** Numbered principles on an ink band. */
export function Principles({
  n,
  label,
  title,
  items,
  intro,
}: {
  n: string;
  label: string;
  title: string;
  items: Principle[];
  intro?: ReactNode;
}) {
  return (
    <section className="s-ink">
      <div className="s-w s-sec">
        <SectionHeader n={n} name={label} bare />
        <div className="s-g2 mb-8 items-end desk:mb-16">
          <h2 className="s-h s-h2">{title}</h2>
          {intro}
        </div>
        <div className="s-c4x">
          {items.map((item, i) => (
            <div key={item.title} className="s-col gap-3.5 border-t border-smc-paper pt-5 desk:pr-6">
              <span className="s-m s-sig">0{i + 1}</span>
              <h3 className="s-h s-h4">{item.title}</h3>
              <p className="s-p s-mut s-small">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Outcome figures, each with its label and, where it has one, its qualifier. */
export function Outcomes({ items }: { items: Outcome[] }) {
  return (
    <div className="s-outs" style={{ ['--outs' as string]: items.length }}>
      {items.map((item) => (
        <div key={item.figure + item.label} className="s-out">
          <span className={cx('s-h s-num', item.figure.length > 7 && 's-num-long')}>{item.figure}</span>
          <span className="s-small" style={{ lineHeight: 1.4 }}>
            {item.label}
          </span>
          {item.qualifier ? <span className="s-cap">{item.qualifier}</span> : null}
        </div>
      ))}
    </div>
  );
}

/**
 * The label row of a case study: classification marker, label, and the
 * organisation's official logo at the right end.
 */
export function CaseLabel({
  study,
  tag,
  scale = 1,
  className,
}: {
  study: Pick<CaseStudy, 'kind' | 'logo'>;
  tag: string;
  scale?: number;
  className?: string;
}) {
  const height = Math.round(study.logo.size * scale);
  return (
    <div className={cx('flex items-center gap-3', className)}>
      <Marker kind={study.kind} />
      <span className="s-m">{tag}</span>
      <Image
        src={study.logo.src}
        alt={study.logo.alt}
        width={study.logo.width}
        height={study.logo.height}
        className="s-logo-img ml-auto"
        style={{ height: `calc(${height}px * var(--case-logo-scale, 1))` }}
      />
    </div>
  );
}

/**
 * Official logos of the team's previous employers, in single ink. They sit
 * only under "Our team's previous experience", never under "Clients".
 */
export function ExperienceLogos({ scale = 1 }: { scale?: number }) {
  return (
    <div className="s-col gap-4 border-t border-dashed border-smc-graphite pt-4">
      <span className="s-m">Our team&rsquo;s previous experience</span>
      <ul
        className={cx('s-explogos m-0 flex list-none flex-wrap items-center p-0', scale > 1 && 's-explogos-lg')}
        style={{ ['--k' as string]: scale }}
      >
        {experience.logos.map((logo) => {
          const img = (
            <Image
              src={logo.src}
              alt={logo.wordmark ? logo.name : ''}
              width={logo.width}
              height={logo.height}
              className="s-logo-img"
              style={{ height: `calc(${logo.size}px * var(--k) * var(--logo-scale, 1))` }}
            />
          );
          return (
            <li key={logo.name} className="flex flex-none items-center gap-2">
              {img}
              {logo.wordmark ? null : (
                <span
                  className="s-h"
                  style={{
                    fontSize: `calc(20px * var(--k) * var(--logo-scale, 1))`,
                    letterSpacing: '-0.01em',
                    lineHeight: 1,
                  }}
                >
                  {logo.name}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
