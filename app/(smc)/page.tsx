import type { Metadata } from 'next';
import Image from 'next/image';
import Schematic from '@/components/smc/Schematic';
import Sheet from '@/components/smc/Sheet';
import { BarChart, Plate, Shots } from '@/components/smc/figures';
import {
  Button,
  MICROCOPY,
  SectionHeader,
  Stamp,
  TextLink,
} from '@/components/smc/primitives';
import { CaseLabel, CtaSection, ExperienceLogos } from '@/components/smc/sections';
import { home, people } from '@/content/smc/pages';
import { site } from '@/content/smc/site';
import {
  casePath,
  caseStudies,
  enquiryTimeChart,
  seniorTimeChart,
  type CaseStudy,
} from '@/content/smc/work';

export const metadata: Metadata = {
  title: { absolute: home.meta.title },
  description: home.meta.description,
  alternates: { canonical: '/' },
};

function Hero() {
  const { hero } = home;
  return (
    <section className="s-w s-hero">
      <h1 className="s-h s-h1">
        {hero.title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      <div className="s-hero-row">
        <div className="s-col s-hero-cta gap-5 desk:gap-7">
          <p className="s-lead">{hero.lead}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 whitespace-nowrap">
            <Button href="/contact">{site.cta}</Button>
            <TextLink href={hero.secondary.href}>{hero.secondary.label}</TextLink>
          </div>
          <div className="s-m-plain s-mut">{MICROCOPY}</div>
        </div>
        <figure className="s-col s-hero-fig m-0 gap-3.5">
          <div className="flex justify-between desk:hidden">
            <span className="s-m s-mut">Fig. 01</span>
            <Stamp />
          </div>
          <Schematic figLabel="Fig. 01" />
          <figcaption className="s-cap max-w-[720px]">{hero.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Flagship({ study }: { study: CaseStudy }) {
  return (
    <article className="s-shp s-split">
      <div className="s-col s-pad gap-5 desk:gap-7">
        <CaseLabel study={study} tag={study.cardTag} />
        <div className="s-m s-mut">{study.number}</div>
        <h3 className="s-h s-h3">{study.title}</h3>
        <p className="s-p s-mut max-w-[600px]">{study.homeSummary}</p>
        <div className="s-mets">
          {study.homeMetrics.map((metric) => (
            <div key={metric.figure} className="s-met">
              <span className="s-h s-num">{metric.figure}</span>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <TextLink href={casePath(study.slug)} className="self-start">
          Explore case study →
        </TextLink>
      </div>
      <div className="s-col s-split-b s-pad gap-8 bg-smc-paper">
        <BarChart data={seniorTimeChart} fig="Fig. 02" />
        <div className="border-t border-smc-stone pt-6">
          <BarChart data={enquiryTimeChart} fig="Fig. 03" />
        </div>
      </div>
    </article>
  );
}

function Card({ study, id }: { study: CaseStudy; id?: string }) {
  return (
    <article className="s-col border border-smc-ink" id={id}>
      <figure className="s-col m-0 gap-2 bg-smc-sheet p-3">
        {study.lead === 'plate' ? (
          <>
            <Plate className="aspect-[3/2]" />
            <figcaption className="s-cap">
              <b>Plate 01.</b> Workshop session.
            </figcaption>
          </>
        ) : (
          <>
            <Shots size="card" />
            <figcaption className="s-cap">
              <b>Fig. 04.</b> traxn progress, home and group screens.
            </figcaption>
          </>
        )}
      </figure>
      <div className="s-col flex-1 gap-4 border-t border-smc-ink px-4 pb-6 pt-5 md:p-7">
        <CaseLabel study={study} tag={study.cardTag} />
        <div className="s-m s-mut">{study.number}</div>
        <h3 className="s-h s-h4">{study.title}</h3>
        <p className="s-p s-mut s-small">{study.homeSummary}</p>
        <div className="s-m-list border-t border-smc-stone pt-3">
          {study.homeMetrics.map((metric) => (
            <div key={metric.figure}>
              <b className="font-medium">{metric.figure}</b> {metric.label}
            </div>
          ))}
        </div>
        <TextLink href={casePath(study.slug)} className="mt-auto self-start">
          Explore case study →
        </TextLink>
      </div>
    </article>
  );
}

function Work() {
  const [flagship, ...rest] = caseStudies;
  return (
    <section className="s-w s-sec" id="work">
      <SectionHeader n="02" name="Selected work" right={home.work.figures} />
      <div className="s-g2 mb-7 items-end desk:mb-14">
        <h2 className="s-h s-h2">{home.work.title}</h2>
        <p className="s-lead s-mut max-w-[560px]">{home.work.lead}</p>
      </div>
      <div className="s-col gap-4 md:gap-6">
        <Flagship study={flagship} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {rest.map((study) => (
            // "traction" keeps the legacy site navigation's anchor working.
            <Card key={study.slug} study={study} id={study.slug === 'traxn' ? 'traction' : undefined} />
          ))}
        </div>
        <TextLink href="/work" className="self-start">
          View all work →
        </TextLink>
      </div>
    </section>
  );
}

function Expertise() {
  const { expertise } = home;
  return (
    <section className="s-w s-sec s-sec-flush" id="expertise">
      <SectionHeader n="03" name="Expertise" />
      <div className="s-g2 mb-5 items-end desk:mb-12">
        <h2 className="s-h s-h2">{expertise.title}</h2>
        <p className="s-lead s-mut max-w-[560px]">{expertise.lead}</p>
      </div>
      <div className="s-col border-b border-smc-ink">
        {expertise.services.map((service) => (
          <div key={service.n} className="s-row4">
            <span className="s-m s-mut">{service.n}</span>
            <h3 className="s-h s-h4">{service.title}</h3>
            <p className="s-p s-mut">{service.body}</p>
            <span className="s-m-plain">
              <span className="s-mut">Related work</span>
              <br />
              {service.related}
            </span>
          </div>
        ))}
      </div>
      <TextLink href="/expertise" className="mt-6">
        Explore our expertise →
      </TextLink>
    </section>
  );
}

function Why() {
  return (
    <section className="s-ink">
      <div className="s-w s-sec">
        <SectionHeader n="04" name="Why SMC" bare />
        <h2 className="s-h s-h2 mb-8 desk:mb-16">{home.why.title}</h2>
        <div className="s-c3">
          {home.why.items.map((item, i) => (
            <div key={item.title} className="s-col gap-4 border-t border-smc-paper pt-5">
              <span className="s-m s-sig">0{i + 1}</span>
              <h3 className="s-h s-h4">{item.title}</h3>
              <p className="s-p s-mut">{item.body}</p>
              <TextLink href={item.link.href} className="self-start">
                {item.link.label} →
              </TextLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const { approach } = home;
  return (
    <section className="s-w s-sec">
      <SectionHeader n="05" name="Our approach" />
      <div className="s-g2 mb-9 items-end desk:mb-[72px]">
        <h2 className="s-h s-h2">{approach.title}</h2>
        <p className="s-lead s-mut max-w-[560px]">{approach.lead}</p>
      </div>
      <ol className="s-c5 m-0 list-none p-0" data-fig="">
        {approach.stages.map((stage) => (
          <li key={stage.n} className="s-stg">
            <span className="s-m s-mut">{stage.n}</span>
            <h3 className="s-h s-h4">{stage.name}</h3>
            <p className="s-p s-mut s-small">{stage.body}</p>
          </li>
        ))}
      </ol>
      <div className="s-col mt-6 gap-3 desk:mt-[72px]">
        <span className="s-m">Our principles</span>
        <ul className="m-0 grid list-none grid-cols-1 border-b border-smc-stone p-0 md:grid-cols-2 desk:grid-cols-4">
          {approach.principles.map((principle) => (
            <li key={principle} className="s-h s-h4 border-t border-smc-stone py-5 desk:pr-5">
              {principle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function People() {
  return (
    <section className="s-w s-sec s-sec-flush" id="people">
      {/* "team" keeps the legacy site navigation's anchor working. */}
      <span id="team" />
      <SectionHeader n="06" name="Our people" />
      <div className="s-g2 mb-7 items-end desk:mb-14">
        <h2 className="s-h s-h2">{home.people.title}</h2>
        <div className="s-col max-w-[600px] gap-4">
          <p className="s-lead s-mut">{home.people.lead}</p>
          <p className="s-lead font-medium">{home.people.line}</p>
        </div>
      </div>
      <div className="s-c4 border border-smc-ink bg-smc-sheet">
        {people.map((person) => (
          <div key={person.key} className="s-col">
            <Image
              src={person.src}
              alt={`Portrait of ${person.name}`}
              width={person.width}
              height={person.height}
              sizes="(min-width: 1100px) 25vw, 50vw"
              className="s-ph"
              style={{ objectPosition: person.position }}
            />
            <div className="s-col gap-0.5 border-t border-smc-ink px-3 pb-5 pt-3.5 md:px-5">
              <span className="s-h s-h4">{person.name}</span>
              <span className="s-m s-mut">{person.role}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-7 desk:mt-12">
        <ExperienceLogos />
      </div>
      <TextLink href="/about#team" className="mt-4">
        Meet the team →
      </TextLink>
    </section>
  );
}

export default function Home() {
  return (
    <Sheet sheet="01" name="Home">
      <Hero />
      <Work />
      <Expertise />
      <Why />
      <Approach />
      <People />
      <CtaSection n="07" id="contact" big title={home.contact.title} body={home.contact.body} />
    </Sheet>
  );
}
