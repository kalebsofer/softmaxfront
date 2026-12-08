import type { Metadata } from 'next';
import Image from 'next/image';
import Sheet from '@/components/smc/Sheet';
import { Shots } from '@/components/smc/figures';
import { Marker, Paras, SectionHeader, TextLink } from '@/components/smc/primitives';
import { CtaSection, ExperienceLogos, PageHead, Principles } from '@/components/smc/sections';
import { about, people } from '@/content/smc/pages';

export const metadata: Metadata = {
  title: about.meta.title,
  description: about.meta.description,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <Sheet sheet="07" name="About" current="about">
      <PageHead sheet="07" label="About SMC" {...about.head} />

      <section className="s-w s-sec s-sec-flush">
        <SectionHeader n="01" name="Our philosophy" />
        <div className="s-g2">
          <h2 className="s-h s-h2">{about.philosophy.title}</h2>
          <div className="s-col gap-5 desk:gap-8">
            <Paras items={about.philosophy.paras} muted={false} className="max-w-[640px]" />
            <p className="s-h s-h3 border-t border-smc-ink pt-4 desk:pt-6">{about.philosophy.statement}</p>
          </div>
        </div>
      </section>

      <section className="s-w s-sec s-sec-flush scroll-mt-6" id="team">
        <SectionHeader n="02" name="Our people" right="Plates 01–04" />
        <div className="s-g2 mb-7 items-end desk:mb-14">
          <h2 className="s-h s-h2">{about.people.title}</h2>
          <p className="s-lead s-mut max-w-[560px]">{about.people.lead}</p>
        </div>
        <div className="s-people border border-t-0 border-smc-ink bg-smc-sheet">
          {people.map((person, i) => (
            <div key={person.key} className="s-person">
              <Image
                src={person.src}
                alt={`Portrait of ${person.name}`}
                width={person.width}
                height={person.height}
                sizes="(min-width: 1100px) 22vw, (min-width: 768px) 50vw, 100vw"
                className="s-ph"
                style={{ objectPosition: person.position }}
              />
              <div className="s-col s-person-text gap-2.5 px-4 pb-6 pt-4 md:gap-3.5 md:p-7">
                <div className="s-col gap-1.5">
                  <span className="s-m s-mut">0{i + 1}</span>
                  <h3 className="s-h s-h3">{person.name}</h3>
                  <span className="s-m">{person.role}</span>
                </div>
                <p className="s-p s-mut s-small">{person.bio}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="s-g2 mt-7 border-t border-smc-stone pt-4 desk:mt-14">
          <span className="s-m">{about.people.network.label}</span>
          <p className="s-p max-w-[640px]">{about.people.network.body}</p>
        </div>
      </section>

      <section className="s-w s-sec s-sec-flush">
        <SectionHeader n="03" name="Our experience" />
        <div className="s-g2 mb-7 items-end desk:mb-14">
          <h2 className="s-h s-h2">{about.experience.title}</h2>
          <p className="s-lead s-mut max-w-[560px]">{about.experience.lead}</p>
        </div>
        <ExperienceLogos scale={1.25} />
      </section>

      <Principles
        n="04"
        label="How we operate"
        title={about.operate.title}
        items={about.operate.items}
        intro={<Paras items={about.operate.intro} className="max-w-[640px]" />}
      />

      <section className="s-w s-sec">
        <SectionHeader n="05" name="Beyond consultancy" right="Fig. 01" />
        <div className="s-shp s-split">
          <div className="s-col s-pad gap-4 desk:gap-6">
            <div className="flex items-center gap-3">
              <Marker kind="product" />
              <span className="s-m">Proprietary product</span>
            </div>
            <h2 className="s-h s-h3">{about.product.title}</h2>
            <Paras items={about.product.paras} className="max-w-[600px]" />
            <TextLink href="/work/traxn" className="self-start">
              Explore traxn case study →
            </TextLink>
          </div>
          <figure className="s-col s-split-b m-0 justify-center gap-2.5 bg-smc-paper p-3 md:p-6">
            <Shots size="entry" />
            <figcaption className="s-cap">
              <b>Fig. 01.</b> traxn progress, home and group screens.
            </figcaption>
          </figure>
        </div>
      </section>

      <CtaSection n="06" {...about.cta} />
    </Sheet>
  );
}
