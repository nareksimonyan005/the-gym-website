import { useState } from 'react';
import type { Translations } from '../i18n';
import {
  CLASS_SCHEDULE,
  DAY_ORDER,
  SCHEDULE_TYPE_ORDER,
  type DayKey,
  type ScheduleEntryType,
} from '../schedule';

interface ScheduleSectionProps {
  t: Translations;
  initialDay: DayKey;
}

const ENTRY_BADGE_STYLES: Record<ScheduleEntryType, string> = {
  shift: 'bg-[#F4F2EE] text-[#0E0E0E] border-[#0E0E0E]/18',
  class: 'bg-[#0E0E0E] text-[#C8A98A] border-[#0E0E0E]',
};

const ENTRY_ACTIVE_FILTER_STYLES: Record<ScheduleEntryType, string> = {
  shift: 'bg-[#0E0E0E] text-[#FFFFFF] border-[#0E0E0E]',
  class: 'bg-[#C8A98A] text-[#0E0E0E] border-[#C8A98A]',
};

export function ScheduleSection({ t, initialDay }: ScheduleSectionProps) {
  const [activeDay, setActiveDay] = useState<DayKey>(initialDay);
  const [activeType, setActiveType] = useState<ScheduleEntryType | 'all'>('all');

  const dayEntries = CLASS_SCHEDULE.filter((entry) => entry.day === activeDay);
  const visibleEntries =
    activeType === 'all'
      ? dayEntries
      : dayEntries.filter((entry) => entry.entryType === activeType);

  return (
    <section
      id="schedule"
      className="bg-[#F4F2EE] texture-beige-stripes border-t border-[#0E0E0E]/10 py-16 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0E0E0E] [text-wrap:balance]">
            {t.schedule.heading}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.5] text-[#0E0E0E]/72">
            {t.schedule.intro}
          </p>
        </div>

        {/* Day tabs (horizontally scrollable on mobile) */}
        <div
          role="tablist"
          aria-label={t.schedule.tabsLabel}
          className="flex flex-nowrap overflow-x-auto gap-2 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap mb-4 [overscroll-behavior-x:contain]"
        >
          {DAY_ORDER.map((day) => {
            const isActive = day === activeDay;
            return (
              <button
                key={day}
                id={`tab-${day}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${day}`}
                onClick={() => setActiveDay(day)}
                className={`min-h-[44px] px-5 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                  isActive
                    ? 'bg-[#0E0E0E] border-[#0E0E0E] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#0E0E0E]/12 text-[#0E0E0E] hover:border-[#0E0E0E]'
                }`}
              >
                <span className="sm:hidden">{t.schedule.days[day].short}</span>
                <span className="hidden sm:inline">{t.schedule.days[day].full}</span>
              </button>
            );
          })}
        </div>

        {/* Entry type filter tabs: All / Trainer on duty / Classes */}
        <div
          role="group"
          aria-label={t.schedule.filterLabel}
          className="flex flex-nowrap overflow-x-auto gap-2 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap mb-6 [overscroll-behavior-x:contain]"
        >
          <button
            type="button"
            onClick={() => setActiveType('all')}
            aria-pressed={activeType === 'all'}
            className={`min-h-[36px] px-4 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
              activeType === 'all'
                ? 'bg-[#0E0E0E] border-[#0E0E0E] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border-[#0E0E0E]/12 text-[#0E0E0E]/80 hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
            }`}
          >
            {t.schedule.filterAll}
          </button>
          {SCHEDULE_TYPE_ORDER.map((type) => {
            const isActive = activeType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                aria-pressed={isActive}
                className={`min-h-[36px] px-4 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                  isActive
                    ? ENTRY_ACTIVE_FILTER_STYLES[type]
                    : 'bg-[#FFFFFF] border-[#0E0E0E]/12 text-[#0E0E0E]/80 hover:border-[#0E0E0E]'
                }`}
              >
                {t.schedule.entryTypes[type]}
              </button>
            );
          })}
        </div>

        <div id={`panel-${activeDay}`} role="tabpanel" aria-labelledby={`tab-${activeDay}`}>
          {visibleEntries.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#0E0E0E]/12 rounded-[16px] px-6 py-12 text-center">
              <p className="text-[16px] font-semibold text-[#0E0E0E]/72">
                {dayEntries.length === 0 ? t.schedule.emptyDay : t.schedule.emptyFiltered}
              </p>
            </div>
          ) : (
            <>
              {/* Mobile cards */}
              <ul className="md:hidden grid grid-cols-1 gap-3">
                {visibleEntries.map((entry) => (
                  <li
                    key={entry.id}
                    className="bg-[#FFFFFF] border border-[#0E0E0E]/12 rounded-[16px] p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-extrabold text-[#7A5C3E] tabular-nums">
                        {entry.time}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[12px] font-bold border whitespace-nowrap ${ENTRY_BADGE_STYLES[entry.entryType]}`}
                      >
                        {t.schedule.entryTypes[entry.entryType]}
                      </span>
                    </div>
                    <div className="text-[18px] font-extrabold text-[#0E0E0E]">
                      {t.schedule.activities[entry.activityKey]}
                    </div>
                    <div className="text-[14px] font-medium text-[#0E0E0E]/70">
                      {t.schedule.trainers[entry.trainerKey]}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Desktop table */}
              <div className="hidden md:block bg-[#FFFFFF] border border-[#0E0E0E]/12 rounded-[16px] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#0E0E0E]/10 flex items-center justify-between">
                  <h3 className="text-[18px] font-extrabold text-[#0E0E0E]">
                    {t.schedule.days[activeDay].full}
                  </h3>
                </div>
                <div className="grid grid-cols-[160px_1fr_180px] gap-4 px-6 py-3 border-b border-[#0E0E0E]/8 text-[12px] font-bold text-[#0E0E0E]/65">
                  <span>{t.schedule.timeColumn}</span>
                  <span>{t.schedule.classColumn}</span>
                  <span>{t.schedule.trainerColumn}</span>
                </div>
                <ul className="divide-y divide-[#0E0E0E]/8">
                  {visibleEntries.map((entry) => (
                    <li
                      key={entry.id}
                      className="px-6 py-4 grid grid-cols-[160px_1fr_180px] gap-4 items-center hover:bg-[#F4F2EE]/60"
                    >
                      <span className="text-[15px] font-extrabold text-[#7A5C3E] tabular-nums">
                        {entry.time}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[16px] font-bold text-[#0E0E0E]">
                          {t.schedule.activities[entry.activityKey]}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[12px] font-bold border whitespace-nowrap ${ENTRY_BADGE_STYLES[entry.entryType]}`}
                        >
                          {t.schedule.entryTypes[entry.entryType]}
                        </span>
                      </div>
                      <span className="text-[14px] font-medium text-[#0E0E0E]/72">
                        {t.schedule.trainers[entry.trainerKey]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <p className="mt-4 text-[14px] text-[#0E0E0E]/65">{t.schedule.note}</p>
      </div>
    </section>
  );
}
