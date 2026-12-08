import type { Metadata } from 'next';
import Sheet from '@/components/smc/Sheet';
import { BarChart, Plate, Shots } from '@/components/smc/figures';
import { Chips, Marker, SectionHeader, TextLink } from '@/components/smc/primitives';
import { CaseLabel, CtaSection, Outcomes, PageHead } from '@/components/smc/sections';
import { work } from '@/content/smc/pages';
import {
  casePath,
  caseStudies,
  enquiryTimeChart,
  seniorTimeChart,
  type CaseStudy,
} from '@/content/smc/work';

export const metadata: Metadata = {
  title: work.meta.title,
  description: work.meta.description,
  alternates: { canonical: '/work' },
};

/** The evidence beside each entry. Figures are numbered down the page. */
function Visual({ study }: { study: CaseStudy }) {
  if (study.lead === 'schematic') {
    return (
      <>
        <BarChart data={seniorTimeChart} fig="Fig. 01" />
        <div className="border-t border-smc-stone pt-5">
          <BarChart data={enquiryTimeChart} fig="Fig. 02" />
        </div>
      </>
    );
  }
  if (study.lead === 'plate') {
    return (
      <figure className="s-col m-0 gap-2.5">
        <Plate className="aspect-[3/2] desk:aspect-square" />
        <figcaption className="s-cap">
          <b>Plate 01.</b> Workshop session.
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="s-col m-0 gap-2.5">
      <Shots size="entry" />
      <figcaption className="s-cap">
        <b>Fig. 03.</b> traxn progress, home and group screens.
      </figcaption>
    </figure>
  );
}

function Entry({ study, flip }: { study: CaseStudy; flip: boolean }) {
  return (
    <article className={flip ? 's-shp s-split-r' : 's-shp s-split'}>
      <div className="s-col s-pad gap-[18px] desk:gap-6">
        <CaseLabel study={study} tag={study.listTag} />
        <div className="s-m s-mut">{study.number}</div>
        <h2 className="s-h s-h3">{study.title}</h2>
        <p className="s-p s-mut max-w-[600px]">{study.listSummary}</p>
        <Outcomes items={study.listOutcomes} />
        <div className="s-col gap-2.5">
          <span className="s-m s-mut">Capabilities</span>
          <Chips items={study.capabilities} />
        </div>
        <TextLink href={casePath(study.slug)} className="self-start">
          Explore case study →
        </TextLink>
      </div>
      <div className="s-col s-split-b s-split-lead justify-center gap-2.5 bg-smc-paper p-3 md:p-6">
        <Visual study={study} />
      </div>
    </article>
  );
}

export default function WorkPage() {
  return (
    <Sheet sheet="03" name="Our work" current="work">
      <PageHead sheet="03" label="Our work" {...work.head}>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-smc-stone pt-3.5 md:gap-x-8 desk:mt-14">
          <span className="s-m s-mut">Key</span>
          <span className="flex items-center gap-2.5">
            <Marker kind="client" />
            <span className="s-m">Client engagement</span>
          </span>
          <span className="flex items-center gap-2.5">
            <Marker kind="product" />
            <span className="s-m">Proprietary product</span>
          </span>
        </div>
      </PageHead>
      <section className="s-w s-sec s-sec-flush">
        <SectionHeader n="01" name="Case studies" right={work.figures} />
        <div className="s-col gap-4 desk:gap-8">
          {caseStudies.map((study, i) => (
            <Entry key={study.slug} study={study} flip={i % 2 === 1} />
          ))}
        </div>
      </section>
      <CtaSection n="02" {...work.cta} />
    </Sheet>
  );
}
