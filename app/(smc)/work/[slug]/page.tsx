import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CaseBlock } from '@/components/smc/CaseBlocks';
import Schematic from '@/components/smc/Schematic';
import Sheet from '@/components/smc/Sheet';
import { Plate, Shots } from '@/components/smc/figures';
import { Button, Chips, MICROCOPY, Paras, SectionHeader, Stamp } from '@/components/smc/primitives';
import { CaseLabel, Outcomes } from '@/components/smc/sections';
import { site } from '@/content/smc/site';
import {
  TRAXN_PRODUCT_URL,
  casePath,
  caseStudies,
  caseStudy,
  type CaseStudy,
} from '@/content/smc/work';

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const study = caseStudy(params.slug);
  if (!study) return {};
  return {
    title: `${study.name}: ${study.title.replace(/\.$/, '')}`,
    description: study.meta.description,
    alternates: { canonical: casePath(study.slug) },
    openGraph: { type: 'article' },
  };
}

/** The lead visual under the title block. */
function Lead({ study }: { study: CaseStudy }) {
  if (study.lead === 'schematic') {
    return (
      <div className="s-w pb-12 desk:pb-24">
        <figure className="s-cb-lead">
          <div className="flex items-center justify-between gap-3">
            <span className="s-m s-mut">Fig. 01 · System architecture</span>
            <Stamp />
          </div>
          <Schematic className="mx-auto w-full max-w-[1250px] desk:mt-2" />
          <figcaption className="s-cap">Company Brain system architecture.</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <div className="s-w pb-12 desk:pb-24">
      <figure className="s-col s-shp m-0 gap-2.5 p-3 md:p-4">
        {study.lead === 'plate' ? (
          <>
            <Plate priority className="aspect-[4/3] desk:aspect-[21/9]" />
            <figcaption className="s-cap">
              <b>Plate 01.</b> Workshop session.
            </figcaption>
          </>
        ) : (
          <>
            <Shots size="lead" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
              <figcaption className="s-cap">
                <b>Fig. 01.</b> traxn progress, home and group screens.
              </figcaption>
              <Link href={TRAXN_PRODUCT_URL} className="s-m inline-flex min-h-11 items-center underline underline-offset-4">
                Visit the traxn product page ↗
              </Link>
            </div>
          </>
        )}
      </figure>
    </div>
  );
}

export default function CaseStudyPage({ params }: Props) {
  const study = caseStudy(params.slug);
  if (!study) notFound();
  const next = caseStudy(study.next);
  if (!next) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: study.title,
    headline: study.title,
    description: study.meta.description,
    url: `${site.url}${casePath(study.slug)}`,
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };

  return (
    <Sheet sheet={study.sheet} name={study.name} current="work">
      <article>
        <header className="s-w pb-8 pt-8 desk:pb-14 desk:pt-14">
          <div className="mb-4 flex items-center justify-between gap-4 desk:mb-10">
            <nav aria-label="Breadcrumb" className="s-m">
              <Link href="/work" className="inline-flex min-h-11 items-center no-underline">
                Our work
              </Link>{' '}
              <span className="s-mut">/</span> {study.name}
            </nav>
            <span className="s-m s-mut whitespace-nowrap">
              Sheet {study.sheet} / 0{site.totalSheets}
            </span>
          </div>
          <CaseLabel study={study} tag={study.pageTag} scale={1.4} className="mb-4 desk:mb-6" />
          <h1 className="s-h s-h1c mb-7 max-w-[1100px] desk:mb-14">{study.title}</h1>
          <dl className="s-facts m-0" style={{ ['--facts' as string]: study.facts.length }}>
            {study.facts.map(([term, value]) => (
              <div key={term}>
                <dt className="s-m s-mut">{term}</dt>
                <dd className="m-0 text-[15px] font-medium leading-[1.35]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="s-m s-mut">Services</span>
            <Chips items={study.capabilities} />
          </div>
        </header>

        <Lead study={study} />

        <section className="s-w s-sec s-sec-flush !pb-10 desk:!pb-20">
          <SectionHeader n="01" name={study.overview.label} />
          <div className="s-g2">
            <h2 className="s-h s-h3">{study.overview.heading}</h2>
            <Paras items={study.overview.paras} muted={false} className="max-w-[680px]" />
          </div>
        </section>

        <section className="s-w s-sec s-sec-flush !pb-10 desk:!pb-20">
          <SectionHeader n="02" name="Outcomes" right="Qualified figures" />
          <Outcomes items={study.outcomes} />
        </section>

        <section className="s-w s-sec s-sec-flush !pb-10 desk:!pb-20">
          <SectionHeader n="03" name={study.narrative.label} right={study.narrative.figures} />
          {study.stages.map((stage) => (
            <div key={stage.n} className="s-sg">
              <div className="s-col gap-2">
                <span className="s-m s-mut">Stage {stage.n}</span>
                <h3 className="s-h s-h3">{stage.name}</h3>
              </div>
              <div className="s-col gap-5 desk:gap-8">
                <Paras items={stage.paras} muted={false} className="max-w-[680px]" />
                {stage.blocks?.map((block, i) => <CaseBlock key={i} block={block} />)}
              </div>
            </div>
          ))}
        </section>
      </article>

      <section className="s-w s-sec s-sec-flush" aria-label="Next steps">
        <div className="s-shp s-split">
          <Link href={casePath(next.slug)} className="s-col s-pad gap-4 no-underline">
            <span className="s-m s-mut">Next case study</span>
            <span className="s-m">{next.nextLabel}</span>
            <span className="s-h s-h3 max-w-[640px]">{next.title}</span>
            <span className="s-lnk">Read the case study →</span>
          </Link>
          <div className="s-col s-ink s-split-b s-pad justify-between gap-5">
            <div className="s-col gap-3">
              <span className="s-m s-sig">Start with a conversation</span>
              <span className="s-h s-h4">{MICROCOPY}</span>
            </div>
            <Button href="/contact" dot reversed className="md:self-start">
              {site.cta}
            </Button>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Sheet>
  );
}
