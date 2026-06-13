export const UTILITY_TYPES = [
  "electric",
  "gas",
  "oil",
  "internet",
  "water",
  "trash",
] as const;

export type UtilityType = typeof UTILITY_TYPES[number];