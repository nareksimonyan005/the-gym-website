import { Navigation } from 'lucide-react';
import type { Translations } from '../i18n';

interface ContactSectionProps {
  t: Translations;
}

// Approximate coordinates for 8 Mashtots Ave (Mashtots / Amiryan area), Yerevan: 40.177925, 44.504515
const OSM_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=44.499515%2C40.174925%2C44.509515%2C40.180925&layer=mapnik&marker=40.177925%2C44.504515';

export function ContactSection({ t }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0E0E0E] text-[#FFFFFF] py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="texture-beige-dots pointer-events-none absolute bottom-0 left-0 w-44 h-44 lg:w-60 lg:h-60"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
                {t.contact.heading}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.5] text-[#F4F2EE]/78">
                {t.contact.intro}
              </p>

              <dl className="mt-8 space-y-6 border-t border-[#FFFFFF]/12 pt-6">
                <div>
                  <dt className="text-[12px] font-bold text-[#C8A98A]">
                    {t.contact.addressLabel}
                  </dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#FFFFFF] leading-[1.5]">
                    {t.contact.addressValue}
                  </dd>
                </div>

                <div>
                  <dt className="text-[12px] font-bold text-[#C8A98A]">
                    {t.contact.phoneLabel}
                  </dt>
                  <dd className="mt-1.5 text-[18px] tabular-nums">
                    <a
                      href={t.contact.phoneHref}
                      className="font-bold text-[#FFFFFF] hover:text-[#C8A98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A98A]"
                    >
                      {t.contact.phoneNumber}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[12px] font-bold text-[#C8A98A]">
                    {t.contact.hoursLabel}
                  </dt>
                  <dd className="mt-1.5 space-y-1 text-[16px] font-semibold text-[#FFFFFF] tabular-nums">
                    <p>{t.contact.hoursMonSat}</p>
                    <p>{t.contact.hoursSun}</p>
                  </dd>
                  <p className="mt-1 text-[12px] text-[#F4F2EE]/65">
                    {t.contact.hoursNote}
                  </p>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={t.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#C8A98A] text-[#0E0E0E] text-[15px] font-extrabold hover:bg-[#B8946F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                <Navigation className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>{t.contact.getDirections}</span>
              </a>
              <span className="text-[12px] text-[#F4F2EE]/65">
                {t.contact.mapApproxNote}
              </span>
            </div>
          </div>

          <div className="bg-[#1C1C1C] border border-[#FFFFFF]/15 rounded-[16px] min-h-[320px] lg:min-h-[440px] overflow-hidden flex flex-col">
            <iframe
              title={t.contact.mapTitle}
              src={OSM_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full flex-1 min-h-[320px] lg:min-h-[440px] border-0 block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
