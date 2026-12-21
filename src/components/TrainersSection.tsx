import { useState } from 'react';
import type { Translations } from '../i18n';
import {
  BOXING_STRETCHING_TRAINERS,
  getActivitiesForTrainer,
  GYM_FLOOR_TRAINERS,
} from '../schedule';

interface TrainersSectionProps {
  t: Translations;
}

type TrainerTab = 'gymFloor' | 'classes';

function getInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

export function TrainersSection({ t }: TrainersSectionProps) {
  const [activeTab, setActiveTab] = useState<TrainerTab>('gymFloor');

  return (
    <section
      id="trainers"
      className="bg-[#FFFFFF] border-t border-[#0E0E0E]/10 py-16 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0E0E0E] [text-wrap:balance]">
              {t.trainers.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#0E0E0E]/72">
              {t.trainers.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.trainers.tabsLabel}
            className="inline-flex items-center p-1 bg-[#F4F2EE] rounded-full border border-[#0E0E0E]/10 self-start md:self-auto"
          >
            <button
              id="trainers-tab-gym"
              type="button"
              role="tab"
              aria-selected={activeTab === 'gymFloor'}
              aria-controls="trainers-panel-gym"
              onClick={() => setActiveTab('gymFloor')}
              className={`min-h-[40px] px-5 py-2 rounded-full text-[14px] font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeTab === 'gymFloor'
                  ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                  : 'text-[#0E0E0E]/75 hover:text-[#0E0E0E]'
              }`}
            >
              {t.trainers.gymFloorHeading}
            </button>
            <button
              id="trainers-tab-classes"
              type="button"
              role="tab"
              aria-selected={activeTab === 'classes'}
              aria-controls="trainers-panel-classes"
              onClick={() => setActiveTab('classes')}
              className={`min-h-[40px] px-5 py-2 rounded-full text-[14px] font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeTab === 'classes'
                  ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                  : 'text-[#0E0E0E]/75 hover:text-[#0E0E0E]'
              }`}
            >
              {t.trainers.classesHeading}
            </button>
          </div>
        </div>

        {activeTab === 'gymFloor' ? (
          <div
            id="trainers-panel-gym"
            role="tabpanel"
            aria-labelledby="trainers-tab-gym"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {GYM_FLOOR_TRAINERS.map((trainerKey) => {
              const name = t.schedule.trainers[trainerKey];
              const activities = getActivitiesForTrainer(trainerKey).map(
                (actKey) => t.schedule.activities[actKey],
              );

              return (
                <article
                  key={trainerKey}
                  className="bg-[#FFFFFF] border border-[#0E0E0E]/12 rounded-[16px] p-6 flex flex-col gap-4 min-w-0"
                >
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#F4F2EE] text-[#0E0E0E] ring-2 ring-[#C8A98A] ring-offset-2 flex items-center justify-center text-[20px] font-extrabold shrink-0 select-none"
                    >
                      {getInitial(name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-extrabold text-[#0E0E0E] leading-snug">
                        {name}
                      </h3>
                      <p className="text-[13px] font-semibold text-[#0E0E0E]/65 mt-0.5">
                        {t.trainers.gymFloorRole}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activities.map((label) => (
                      <span
                        key={label}
                        className="px-3 py-1 rounded-full bg-[#F4F2EE] text-[#0E0E0E] text-[12px] font-bold border border-[#0E0E0E]/10 whitespace-nowrap"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            id="trainers-panel-classes"
            role="tabpanel"
            aria-labelledby="trainers-tab-classes"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {BOXING_STRETCHING_TRAINERS.map((trainerKey) => {
              const name = t.schedule.trainers[trainerKey];
              const role =
                trainerKey === 'elvina'
                  ? t.trainers.stretchingRole
                  : t.trainers.boxingRole;
              const specialties =
                trainerKey === 'elvina'
                  ? [t.schedule.activities.stretching]
                  : [t.schedule.activities.boxing];

              return (
                <article
                  key={trainerKey}
                  className="bg-[#FFFFFF] border border-[#0E0E0E]/12 rounded-[16px] p-6 flex flex-col gap-4 min-w-0"
                >
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#0E0E0E] text-[#FFFFFF] ring-2 ring-[#C8A98A] ring-offset-2 flex items-center justify-center text-[20px] font-extrabold shrink-0 select-none"
                    >
                      {getInitial(name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-extrabold text-[#0E0E0E] leading-snug">
                        {name}
                      </h3>
                      <p className="text-[13px] font-semibold text-[#0E0E0E]/65 mt-0.5">
                        {role}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {specialties.map((label) => (
                      <span
                        key={label}
                        className="px-3 py-1 rounded-full bg-[#0E0E0E] text-[#C8A98A] text-[12px] font-bold whitespace-nowrap"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
