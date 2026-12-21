import { ArrowUpRight, Instagram } from 'lucide-react';
import type { Translations } from '../i18n';

interface SocialProofSectionProps {
  t: Translations;
}

export function SocialProofSection({ t }: SocialProofSectionProps) {
  return (
    <section className="bg-[#F4F2EE] border-t border-[#0E0E0E]/10 py-16 lg:py-24 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0E0E0E] [text-wrap:balance]">
            {t.socialProof.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {t.socialProof.testimonials.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#0E0E0E]/12 rounded-[16px] p-6 flex flex-col justify-between min-w-0"
            >
              <p className="text-[15px] leading-[1.5] text-[#0E0E0E]/82">
                “{item.quote}”
              </p>
              <div className="mt-5 pt-4 border-t border-[#0E0E0E]/8 flex items-center justify-between gap-2 text-[12px]">
                <span className="font-semibold text-[#0E0E0E]/70">
                  {item.authorLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F4F2EE] font-bold text-[#7A5C3E] lowercase">
                  {item.marker}
                </span>
              </div>
            </article>
          ))}

          <a
            href={t.socialProof.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0E0E0E] text-[#FFFFFF] border border-[#0E0E0E] rounded-[16px] p-6 flex flex-col justify-between hover:bg-[#1C1C1C] hover:border-[#C8A98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A98A]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#F4F2EE]/85">
                <Instagram className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                {t.socialProof.instagramLabel}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#C8A98A] shrink-0" strokeWidth={2} aria-hidden="true" />
            </div>

            <div className="mt-8">
              <div className="text-[28px] font-extrabold tracking-[-0.025em] leading-[1.1] tabular-nums text-[#FFFFFF]">
                {t.socialProof.instagramHeadline}
              </div>
              <div className="mt-1.5 text-[14px] text-[#F4F2EE]/82">
                {t.socialProof.instagramHandle}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15 text-[13px] font-bold text-[#C8A98A]">
              {t.socialProof.instagramCta}
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
