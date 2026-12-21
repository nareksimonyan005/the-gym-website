import type { ServiceId } from '../i18n';

/**
 * Centralized image paths for The Gym Armenia.
 * Replace these URLs/paths with real venue photos when ready.
 */
export const HERO_IMAGE = '/src/assets/images/thegym_hero_floor_1797854012443.jpg';

export const SERVICE_IMAGES: Record<ServiceId, string> = {
  gymFloor: '/src/assets/images/thegym_hero_floor_1797854012443.jpg',
  boxing: '/src/assets/images/thegym_boxing_1797854014134.jpg',
  stretching: '/src/assets/images/thegym_stretching_1797854011687.jpg',
  kinesiotherapy: '/src/assets/images/thegym_kinesiotherapy_1797854013313.jpg',
  personalTraining: '/src/assets/images/thegym_personal_training_1797854015657.jpg',
  giftCard: '/src/assets/images/thegym_gift_card_1797854012272.jpg',
};

/**
 * Background photos used behind dark monochrome overlays in 3 sections:
 * stats strip, kinesiotherapy recovery banner, and the free trial split banner.
 */
export const SECTION_BACKGROUNDS = {
  stats: '/src/assets/images/thegym_hero_floor_1797854012443.jpg',
  kinesiotherapy: '/src/assets/images/thegym_kinesiotherapy_1797854013313.jpg',
  trial: '/src/assets/images/thegym_personal_training_1797854015657.jpg',
} as const;
