import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import Sheet from '@/components/smc/Sheet';
import { Figure, Flow } from '@/components/smc/figures';
import { Paras, RuledList, SectionHeader } from '@/components/smc/primitives';
import { CtaSection, PageHead, Principles } from '@/components/smc/sections';
import { expertise, type Service } from '@/content/smc/pages';
import { casePath } from '@/content/smc/work';

export const metadata: Metadata = {
  title: expertise.meta.title,
  description: expertise.meta.description,
  alternates: { canonical: '/expertise' },
};

const anchor = (service: Service) => `s${service.n}`;

function ServiceSection({ service }: { service: Service }) {
  return (
    <section className="s-w s-sec s-sec-flush scroll-mt-6" id={anchor(service)}>
      <SectionHeader n={service.n} name={service.name} right={`Fig. ${service.n}`} />
      <div className="s-g2">
        <div className="s-col gap-5 desk:gap-7">
          <h2 className="s-h s-h2">{service.title}</h2>
          <Paras items={service.paras} />
          <div className="s-m-plain border-t border-smc-stone pt-3">
            <span className="s-mut">Related work</span>
            <br />
            {service.related.map((item, i) => (
              <Fragment key={item.slug}>
                {i > 0 ? ' · ' : null}
                <Link href={casePath(item.slug)} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {item.label}
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="s-col gap-6 desk:gap-8">
          <Figure label={`Fig. ${service.n}`}>
            <Flow
              nodes={service.flow}
              highlight={service.highlight}
              label={`${service.name}, conceptual flow`}
            />
          </Figure>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
            <div className="s-col gap-2.5">
              <h3 className="s-m m-0 font-normal">Technical capabilities</h3>
              <RuledList mono items={service.capabilities} />
            </div>
            <div className="s-col gap-2.5">
              <h3 className="s-m m-0 font-normal">Representative use cases</h3>
              <RuledList items={service.useCases} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ExpertisePage() {
  return (
    <Sheet sheet="02" name="Expertise" current="expertise">
      <PageHead sheet="02" label="Expertise" {...expertise.head}>
        <nav
          aria-label="Services"
          className="mt-8 grid grid-cols-1 border-b border-smc-ink md:grid-cols-2 desk:mt-[72px] desk:grid-cols-4"
        >
          {expertise.services.map((service) => (
            <a
              key={service.n}
              href={`#${anchor(service)}`}
              className="flex min-h-11 items-baseline gap-4 border-t border-smc-ink py-3 no-underline md:py-4 md:pr-5"
            >
              <span className="s-m s-mut">{service.n}</span>
              <span className="s-h s-h5">{service.name}</span>
            </a>
          ))}
        </nav>
      </PageHead>
      {expertise.services.map((service) => (
        <ServiceSection key={service.n} service={service} />
      ))}
      <section className="s-w s-sec s-sec-flush">
        <SectionHeader n="05" name="How we work with you" />
        <h2 className="s-h s-h2 mb-7 max-w-[900px] desk:mb-14">{expertise.engage.title}</h2>
        <div className="s-c3">
          {expertise.engage.items.map((item, i) => (
            <div key={item.title} className="s-col gap-3.5 border-t border-smc-ink pt-5">
              <span className="s-m s-mut">0{i + 1}</span>
              <h3 className="s-h s-h4">{item.title}</h3>
              <p className="s-p s-mut">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
      <Principles n="06" label="Engineering principles" {...expertise.principles} />
      <div className="h-12 desk:h-24" />
      <CtaSection n="07" {...expertise.cta} />
    </Sheet>
  );
}
