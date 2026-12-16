import { Lesson } from '../types/study';
import { MODULE_1_LESSONS } from './lessonsMod1';
import { MODULE_2_LESSONS } from './lessonsMod2';
import { MODULE_3_LESSONS } from './lessonsMod3';
import { MODULE_4_LESSONS } from './lessonsMod4';
import { MODULE_5_LESSONS } from './lessonsMod5';

export const LESSONS: Lesson[] = [
  ...MODULE_1_LESSONS,
  ...MODULE_2_LESSONS,
  ...MODULE_3_LESSONS,
  ...MODULE_4_LESSONS,
  ...MODULE_5_LESSONS,
];
