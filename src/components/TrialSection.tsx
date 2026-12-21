import { Check } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SECTION_BACKGROUNDS } from '../data/images';
import type { DurationKey, InterestKey, Translations } from '../i18n';
import { isValidArmenianPhone } from '../utils/validation';

interface TrialSectionProps {
  t: Translations;
  duration: DurationKey;
  onDurationChange: (duration: DurationKey) => void;
  interest: InterestKey;
  onInterestChange: (interest: InterestKey) => void;
  selectSignal: number;
}

const DURATIONS: readonly DurationKey[] = ['oneMonth', 'sixMonths', 'twelveMonths'];
const INTERESTS: readonly InterestKey[] = [
  'gymFloor',
  'boxing',
  'stretching',
  'kinesiotherapy',
  'personalTraining',
  'giftCard',
];

export function TrialSection({
  t,
  duration,
  onDurationChange,
  interest,
  onInterestChange,
  selectSignal,
}: TrialSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectSignal > 0) {
      setSubmitted(false);
    }
  }, [selectSignal]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      nextErrors.name = t.trial.errorName;
    }
    if (!isValidArmenianPhone(phone)) {
      nextErrors.phone = t.trial.errorPhone;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    onDurationChange('oneMonth');
    onInterestChange('gymFloor');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="trial"
      className="bg-[#FFFFFF] border-t border-[#0E0E0E]/10 overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[600px]">
        {/* Left half: monochrome gym photo with dark gradient & white benefits */}
        <div className="relative bg-[#0E0E0E] h-[200px] lg:h-auto overflow-hidden flex items-end lg:items-center">
          <img
            src={SECTION_BACKGROUNDS.trial}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/92 via-[#0E0E0E]/72 to-[#0E0E0E]/45 lg:bg-gradient-to-r lg:from-[#0E0E0E]/92 lg:via-[#0E0E0E]/82 lg:to-[#0E0E0E]/72"
          />

          <div className="relative z-10 w-full max-w-[600px] lg:ml-auto px-4 sm:px-6 lg:px-12 xl:px-16 pb-6 lg:py-20">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
              {t.trial.heading}
            </h2>

            <div className="hidden lg:block">
              <p className="mt-4 text-[16px] leading-[1.5] text-[#F4F2EE]/92 max-w-md">
                {t.trial.intro}
              </p>

              <ul className="mt-8 space-y-4">
                {t.trial.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 text-[16px] font-bold text-[#FFFFFF]"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#C8A98A] text-[#0E0E0E] inline-flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-[13px] font-medium text-[#F4F2EE]/82">
                {t.trial.demoNotice}
              </p>
            </div>
          </div>
        </div>

        {/* Right half: white form panel */}
        <div className="bg-[#FFFFFF] flex items-center">
          <div className="w-full max-w-[600px] px-4 sm:px-6 lg:px-12 xl:px-16 py-10 lg:py-20 min-w-0">
            <div className="lg:hidden mb-8">
              <p className="text-[16px] leading-[1.5] text-[#0E0E0E]/75">
                {t.trial.intro}
              </p>

              <ul className="mt-5 space-y-3">
                {t.trial.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 text-[15px] font-bold text-[#0E0E0E]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#F4F2EE] text-[#7A5C3E] inline-flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submitted ? (
              <div role="status">
                <h3 className="text-[22px] font-extrabold text-[#0E0E0E]">
                  {t.trial.successTitle}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-[#0E0E0E]/75">
                  {t.trial.successBody}
                </p>
                <div className="mt-4 pt-4 border-t border-[#0E0E0E]/10 flex flex-wrap gap-x-3 gap-y-1 text-[14px] text-[#0E0E0E]/80">
                  <span className="font-semibold">{name.trim()}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{phone.trim()}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.trial.durations[duration]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.trial.interests[interest]}</span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#0E0E0E]/25 bg-[#F4F2EE] text-[14px] font-bold text-[#0E0E0E] cursor-pointer hover:bg-[#0E0E0E] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                >
                  {t.trial.resetLabel}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
              >
                <div>
                  <label
                    htmlFor="trial-name"
                    className="block text-[13px] font-bold text-[#0E0E0E] mb-1.5"
                  >
                    {t.trial.nameLabel}
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.trial.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#F4F2EE] border border-[#0E0E0E]/20 text-[15px] text-[#0E0E0E] placeholder:text-[#0E0E0E]/55 focus:border-[#0E0E0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-phone"
                    className="block text-[13px] font-bold text-[#0E0E0E] mb-1.5"
                  >
                    {t.trial.phoneLabel}
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.trial.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#F4F2EE] border border-[#0E0E0E]/20 text-[15px] text-[#0E0E0E] placeholder:text-[#0E0E0E]/55 tabular-nums focus:border-[#0E0E0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#B91C1C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-duration"
                    className="block text-[13px] font-bold text-[#0E0E0E] mb-1.5"
                  >
                    {t.trial.durationLabel}
                  </label>
                  <select
                    id="trial-duration"
                    value={duration}
                    onChange={(event) => onDurationChange(event.target.value as DurationKey)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#F4F2EE] border border-[#0E0E0E]/20 text-[15px] text-[#0E0E0E] focus:border-[#0E0E0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                  >
                    {DURATIONS.map((key) => (
                      <option key={key} value={key}>
                        {t.trial.durations[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="trial-interest"
                    className="block text-[13px] font-bold text-[#0E0E0E] mb-1.5"
                  >
                    {t.trial.interestLabel}
                  </label>
                  <select
                    id="trial-interest"
                    value={interest}
                    onChange={(event) => onInterestChange(event.target.value as InterestKey)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#F4F2EE] border border-[#0E0E0E]/20 text-[15px] text-[#0E0E0E] focus:border-[#0E0E0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                  >
                    {INTERESTS.map((item) => (
                      <option key={item} value={item}>
                        {t.trial.interests[item]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-full bg-[#C8A98A] text-[#0E0E0E] text-[15px] font-extrabold text-center cursor-pointer hover:bg-[#B8946F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                  >
                    {t.trial.submitLabel}
                  </button>
                </div>
              </form>
            )}

            <p className="lg:hidden mt-6 text-[13px] font-medium text-[#0E0E0E]/65">
              {t.trial.demoNotice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
