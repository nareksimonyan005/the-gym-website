import { Check } from 'lucide-react';
import type { DurationKey, Translations } from '../i18n';

interface PricingSectionProps {
  t: Translations;
  onSelectDuration: (duration: DurationKey) => void;
}

export function PricingSection({ t, onSelectDuration }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#0E0E0E] text-[#FFFFFF] py-16 lg:py-24"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
            {t.pricing.heading}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.5] text-[#F4F2EE]/78">
            {t.pricing.intro}
          </p>
        </div>

        {/* Gift Card banner */}
        <div className="bg-[#1C1C1C] border border-[#C8A98A]/45 rounded-[16px] p-6 sm:p-8 mb-10 lg:mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-bold tracking-[0.02em] text-[#C8A98A]">
                {t.pricing.giftCard.kicker}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[#FFFFFF]/25 text-[#F4F2EE] whitespace-nowrap">
                {t.pricing.giftCard.demoTag}
              </span>
            </div>
            <h3 className="mt-2 text-[22px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#FFFFFF] tabular-nums [text-wrap:balance]">
              {t.pricing.giftCard.headline}
            </h3>
            <p className="mt-2 text-[14px] sm:text-[16px] text-[#F4F2EE]/78">
              {t.pricing.giftCard.details}
            </p>
          </div>
          <a
            href="#trial"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-[#C8A98A] text-[#0E0E0E] text-[14px] font-bold text-center sm:whitespace-nowrap sm:shrink-0 hover:bg-[#B8946F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
          >
            {t.pricing.giftCard.cta}
          </a>
        </div>

        {/* 3 membership cards side by side at >=1024px */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-2">
          {t.pricing.packages.map((pkg) => {
            const isHighlighted = pkg.id === 'twelveMonths';

            return (
              <article
                key={pkg.id}
                className={`flex flex-col p-6 sm:p-8 rounded-[16px] min-w-0 ${
                  isHighlighted
                    ? 'bg-[#1C1C1C] border-2 border-[#C8A98A] lg:-mt-4 lg:mb-0'
                    : 'bg-[#1C1C1C] border border-[#FFFFFF]/15 lg:mt-2'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {isHighlighted ? (
                    <span className="px-3 py-1 rounded-full bg-[#C8A98A] text-[#0E0E0E] text-[12px] font-extrabold whitespace-nowrap">
                      {t.pricing.bestValue}
                    </span>
                  ) : (
                    <span className="text-[12px] font-semibold text-[#F4F2EE]/70">
                      {t.pricing.membershipLabel}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[#FFFFFF]/25 text-[#F4F2EE] whitespace-nowrap">
                    {pkg.demoTag}
                  </span>
                </div>

                <h3 className="mt-5 text-[24px] font-extrabold tracking-[-0.02em] text-[#FFFFFF]">
                  {pkg.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#F4F2EE]/72">
                  {pkg.durationNote}
                </p>

                <div className="mt-6 pt-5 border-t border-[#FFFFFF]/12">
                  <span className="text-[22px] sm:text-[24px] font-extrabold tracking-[-0.02em] text-[#C8A98A]">
                    {pkg.priceLabel}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-[1.45]">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 mt-0.5 shrink-0 text-[#C8A98A]"
                        strokeWidth={2.5}
                      />
                      <span className="text-[#F4F2EE]/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#trial"
                  onClick={() => onSelectDuration(pkg.id)}
                  className={`mt-8 inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-full text-[14px] font-bold text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A98A] ${
                    isHighlighted
                      ? 'bg-[#C8A98A] text-[#0E0E0E] hover:bg-[#B8946F]'
                      : 'bg-[#FFFFFF] text-[#0E0E0E] hover:bg-[#C8A98A]'
                  }`}
                >
                  {pkg.cta}
                </a>
              </article>
            );
          })}
        </div>

        {/* Comparison table */}
        <div className="mt-12 bg-[#1C1C1C] border border-[#FFFFFF]/12 rounded-[16px] overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-[#FFFFFF]/12">
            <h3 className="text-[18px] font-extrabold text-[#FFFFFF]">
              {t.pricing.comparison.heading}
            </h3>
          </div>
          <div className="overflow-x-auto [overscroll-behavior-x:contain]">
            <table className="w-full min-w-[540px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#FFFFFF]/10 text-[13px] font-bold text-[#F4F2EE]/75">
                  <th className="py-3.5 px-5 sm:px-6 font-bold">
                    {t.pricing.comparison.featureColumn}
                  </th>
                  {t.pricing.packages.map((pkg) => (
                    <th
                      key={pkg.id}
                      className={`py-3.5 px-4 font-bold ${
                        pkg.id === 'twelveMonths' ? 'text-[#C8A98A]' : 'text-[#F4F2EE]'
                      }`}
                    >
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FFFFFF]/8 text-[14px]">
                {t.pricing.comparison.rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FFFFFF]/4">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-[#FFFFFF] whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 text-[#F4F2EE]/82 tabular-nums">
                      {row.oneMonth}
                    </td>
                    <td className="py-3.5 px-4 text-[#F4F2EE]/82 tabular-nums">
                      {row.sixMonths}
                    </td>
                    <td className="py-3.5 px-4 text-[#F4F2EE]/90 font-medium tabular-nums">
                      {row.twelveMonths}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 sm:px-6 py-4 border-t border-[#FFFFFF]/10 bg-[#0E0E0E]/60">
            <p className="text-[14px] leading-[1.5] text-[#F4F2EE]/85">
              {t.pricing.comparison.summaryNote}
            </p>
          </div>
        </div>

        <p className="mt-8 pt-6 border-t border-[#FFFFFF]/12 text-[14px] font-semibold text-[#F4F2EE]/80">
          {t.pricing.disclaimer}
        </p>
      </div>
    </section>
  );
}
