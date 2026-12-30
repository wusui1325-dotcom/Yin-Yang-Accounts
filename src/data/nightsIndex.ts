import { NightCaseData } from '../types/game';
import { NIGHT_1 } from './night1';
import { NIGHT_2 } from './night2';
import { NIGHT_3 } from './night3';
import { NIGHT_4 } from './night4';
import { NIGHT_5 } from './night5';

export const ALL_NIGHTS: Record<number, NightCaseData> = {
  1: NIGHT_1,
  2: NIGHT_2,
  3: NIGHT_3,
  4: NIGHT_4,
  5: NIGHT_5,
};

export const TOTAL_NIGHTS = 5;
