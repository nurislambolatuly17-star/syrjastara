export const POINTS_PER_CHECK_IN = 100;

/** Нижняя граница каждого уровня в баллах. Названия — в i18n (levels). */
const LEVELS = [0, 500, 1500];

export interface LevelInfo {
  index: number;
  progressPercent: number;
  /** undefined на последнем уровне. */
  remaining?: number;
}

export function getLevel(points: number): LevelInfo {
  let index = 0;
  while (index + 1 < LEVELS.length && points >= LEVELS[index + 1]) index += 1;
  const next = LEVELS[index + 1];
  if (next === undefined) return { index, progressPercent: 100 };
  const from = LEVELS[index];
  return {
    index,
    progressPercent: Math.round(((points - from) / (next - from)) * 100),
    remaining: next - points,
  };
}
