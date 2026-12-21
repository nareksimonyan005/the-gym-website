export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type ScheduleEntryType = 'shift' | 'class';

export type ScheduleActivityKey = 'dutyTrainer' | 'boxing' | 'stretching';

export type TrainerKey =
  | 'varduhi'
  | 'elvina'
  | 'armen'
  | 'hermine'
  | 'alisa'
  | 'narek'
  | 'tatev'
  | 'rafael';

export interface ScheduleEntry {
  id: string;
  day: DayKey;
  time: string;
  entryType: ScheduleEntryType;
  activityKey: ScheduleActivityKey;
  trainerKey: TrainerKey;
}

export const DAY_ORDER: readonly DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const SCHEDULE_TYPE_ORDER: readonly ScheduleEntryType[] = ['shift', 'class'];

export const CLASS_SCHEDULE: readonly ScheduleEntry[] = [
  // Monday — Gym floor trainers on duty
  { id: 'mon-s1', day: 'mon', time: '07:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'varduhi' },
  { id: 'mon-s2', day: 'mon', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'elvina' },
  { id: 'mon-s3', day: 'mon', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'armen' },
  // Monday — Classes
  { id: 'mon-c1', day: 'mon', time: '11:00–12:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'tatev' },
  { id: 'mon-c2', day: 'mon', time: '19:00–20:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'rafael' },

  // Tuesday — Gym floor trainers on duty
  { id: 'tue-s1', day: 'tue', time: '07:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'hermine' },
  { id: 'tue-s2', day: 'tue', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'alisa' },
  { id: 'tue-s3', day: 'tue', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'narek' },
  // Tuesday — Classes
  { id: 'tue-c1', day: 'tue', time: '11:00–12:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'tatev' },
  { id: 'tue-c2', day: 'tue', time: '19:00–20:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'rafael' },
  { id: 'tue-c3', day: 'tue', time: '20:00–21:00', entryType: 'class', activityKey: 'stretching', trainerKey: 'elvina' },

  // Wednesday — Gym floor trainers on duty
  { id: 'wed-s1', day: 'wed', time: '07:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'varduhi' },
  { id: 'wed-s2', day: 'wed', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'elvina' },
  { id: 'wed-s3', day: 'wed', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'armen' },

  // Thursday — Gym floor trainers on duty
  { id: 'thu-s1', day: 'thu', time: '07:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'hermine' },
  { id: 'thu-s2', day: 'thu', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'alisa' },
  { id: 'thu-s3', day: 'thu', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'narek' },
  // Thursday — Classes
  { id: 'thu-c1', day: 'thu', time: '11:00–12:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'tatev' },
  { id: 'thu-c2', day: 'thu', time: '19:00–20:00', entryType: 'class', activityKey: 'stretching', trainerKey: 'elvina' },

  // Friday — Gym floor trainers on duty
  { id: 'fri-s1', day: 'fri', time: '07:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'varduhi' },
  { id: 'fri-s2', day: 'fri', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'elvina' },
  { id: 'fri-s3', day: 'fri', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'armen' },
  // Friday — Classes
  { id: 'fri-c1', day: 'fri', time: '11:00–12:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'tatev' },
  { id: 'fri-c2', day: 'fri', time: '19:00–20:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'rafael' },

  // Saturday — Gym floor trainers on duty
  { id: 'sat-s1', day: 'sat', time: '07:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'hermine' },
  { id: 'sat-s2', day: 'sat', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'alisa' },
  { id: 'sat-s3', day: 'sat', time: '16:00–24:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'narek' },
  // Saturday — Classes
  { id: 'sat-c1', day: 'sat', time: '13:00–14:00', entryType: 'class', activityKey: 'boxing', trainerKey: 'rafael' },
  { id: 'sat-c2', day: 'sat', time: '18:00–19:00', entryType: 'class', activityKey: 'stretching', trainerKey: 'elvina' },

  // Sunday — Gym floor trainers on duty
  { id: 'sun-s1', day: 'sun', time: '10:00–16:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'elvina' },
  { id: 'sun-s2', day: 'sun', time: '16:00–22:00', entryType: 'shift', activityKey: 'dutyTrainer', trainerKey: 'armen' },
];

export const GYM_FLOOR_TRAINERS: readonly TrainerKey[] = [
  'varduhi',
  'elvina',
  'armen',
  'hermine',
  'alisa',
  'narek',
];

export const BOXING_STRETCHING_TRAINERS: readonly TrainerKey[] = [
  'tatev',
  'rafael',
  'elvina',
];

export const ALL_TRAINER_KEYS: readonly TrainerKey[] = [
  'varduhi',
  'elvina',
  'armen',
  'hermine',
  'alisa',
  'narek',
  'tatev',
  'rafael',
];

export function getWeeklyClassCount(): number {
  return CLASS_SCHEDULE.filter((entry) => entry.entryType === 'class').length;
}

export function getActivitiesForTrainer(trainerKey: TrainerKey): ScheduleActivityKey[] {
  const seen = new Set<ScheduleActivityKey>();
  for (const entry of CLASS_SCHEDULE) {
    if (entry.trainerKey === trainerKey) {
      seen.add(entry.activityKey);
    }
  }
  return Array.from(seen);
}
