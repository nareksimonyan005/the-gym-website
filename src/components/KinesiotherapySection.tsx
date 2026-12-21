import { SECTION_BACKGROUNDS } from '../data/images';
import type { Translations } from '../i18n';

interface KinesiotherapySectionProps {
  t: Translations;
  onBookConsultation: () => void;
}

export function KinesiotherapySection({ t, onBookConsultation }: KinesiotherapySectionProps) {
  return (
    <section
      id="kinesiotherapy"
      className="relative overflow-hidden bg-[#0E0E0E] text-[#FFFFFF] py-16 lg:py-24"
    >
      <img
        src={SECTION_BACKGROUNDS.kinesiotherapy}
        alt={t.kinesiotherapy.imageAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E]/92 via-[#0E0E0E]/78 to-[#0E0E0E]/45"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1C1C1C]/80 border border-[#C8A98A]/50 text-[12px] font-bold text-[#C8A98A]">
            {t.kinesiotherapy.kicker}
          </span>
          <h2 className="mt-4 text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
            {t.kinesiotherapy.heading}
          </h2>
          <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.55] text-[#F4F2EE]/88 max-w-xl">
            {t.kinesiotherapy.body}
          </p>
          <p className="mt-3 text-[13px] font-semibold text-[#C8A98A]">
            {t.kinesiotherapy.equipmentNote}
          </p>
          <div className="mt-8">
            <a
              href="#trial"
              onClick={onBookConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#C8A98A] text-[#0E0E0E] text-[15px] font-extrabold text-center hover:bg-[#B8946F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              {t.kinesiotherapy.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
