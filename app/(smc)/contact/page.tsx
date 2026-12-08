import type { Metadata } from 'next';
import Sheet from '@/components/smc/Sheet';
import { Button, RuledList, SectionHeader } from '@/components/smc/primitives';
import { contactPage } from '@/content/smc/pages';
import { site } from '@/content/smc/site';

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
  alternates: { canonical: '/contact' },
};

/**
 * The booking calendar, embedded in the page. The provider, owner, duration
 * and availability are whatever the Google Calendar appointment schedule is
 * configured with; this only frames it.
 */
function BookingPanel() {
  const { booking } = contactPage;
  return (
    <div className="s-col s-shp scroll-mt-6" id="book">
      <div className="flex items-center justify-between gap-3 border-b border-smc-ink px-4 md:px-6">
        <span className="s-m">{booking.label}</span>
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="s-m inline-flex min-h-11 items-center underline underline-offset-4"
        >
          {booking.open}
        </a>
      </div>
      <div className="s-col gap-5 p-4 md:p-6">
        <h2 className="s-h s-h4">{booking.title}</h2>
        <iframe src={site.bookingUrl} title={booking.frameTitle} loading="lazy" className="s-book-frame" />
        <p className="s-cap m-0">
          {booking.fallback}{' '}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2">
            {site.email}
          </a>
          .
        </p>
      </div>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-smc-ink px-4 py-3.5 md:px-6">
        <span className="s-m flex items-center gap-2.5">
          <span aria-hidden="true" className="s-dot" />
          No cost. No obligation.
        </span>
        <span className="s-m s-mut">Speak directly with an engineer</span>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const { head, expect } = contactPage;
  return (
    <Sheet sheet="08" name="Contact" current="contact">
      <div className="s-w pb-10 pt-8 desk:pb-[72px] desk:pt-14">
        <div className="mb-7 flex justify-between gap-4 desk:mb-14">
          <span className="s-m">Contact</span>
          <span className="s-m s-mut whitespace-nowrap">
            Sheet 08 / 0{site.totalSheets}
          </span>
        </div>
        <div className="s-g2r items-end">
          <h1 className="s-h s-h1-contact">{head.title}</h1>
          <div className="s-col gap-4">
            <p className="s-lead font-medium">{head.lead}</p>
            <p className="s-p s-mut">{head.body}</p>
            <Button href="#book" dot arrow="↓" className="md:self-start">
              {site.cta}
            </Button>
          </div>
        </div>
      </div>

      <section className="s-w s-sec s-sec-flush">
        <SectionHeader n="01" name={site.cta} />
        <div className="s-g2 items-start">
          <div className="s-col gap-7 desk:gap-10">
            <h2 className="s-h s-h3">{expect.title}</h2>
            <div className="s-col gap-2.5">
              <span className="s-m">{expect.ask.label}</span>
              <RuledList items={expect.ask.items} />
            </div>
            <div className="s-col gap-2.5">
              <span className="s-m">{expect.share.label}</span>
              <RuledList items={expect.share.items} />
            </div>
            <div className="grid grid-cols-1 gap-6 border-t border-smc-ink pt-5 md:grid-cols-2 md:gap-8">
              <div className="s-col gap-2">
                <span className="s-m s-mut">Prefer email?</span>
                <span className="s-p">Get in touch directly.</span>
                <a
                  href={`mailto:${site.email}`}
                  className="s-h s-h4 flex min-h-11 items-center underline underline-offset-[5px]"
                >
                  {site.email}
                </a>
              </div>
              <div className="s-col gap-2">
                <span className="s-m s-mut">Location</span>
                <span className="s-h s-h4">{site.location}</span>
              </div>
            </div>
          </div>
          <BookingPanel />
        </div>
      </section>
    </Sheet>
  );
}
