// Age progression persona data
// In production, these would be real aged photos
// For demo, we use CSS filter effects on the original image

export const DEMO_PERSONAS = [
  {
    id: 'persona_1',
    label: 'Ali (Missing since 2014)',
    originalDescription: 'Boy, age 8 at time of disappearance',
    years: [5, 10, 15],
  },
  {
    id: 'persona_2',
    label: 'Sana (Missing since 2018)',
    originalDescription: 'Girl, age 6 at time of disappearance',
    years: [5, 10, 15],
  },
  {
    id: 'persona_3',
    label: 'Raheem (Missing since 2016)',
    originalDescription: 'Boy, age 12 at time of disappearance',
    years: [5, 10, 15],
  },
];

// CSS filters that simulate aging for different year increments
export const AGING_FILTERS = {
  0: 'none',
  1: 'contrast(1.05) brightness(0.98) saturate(0.95)',
  5: 'contrast(1.12) brightness(0.94) saturate(0.88) sepia(0.12)',
  10: 'contrast(1.20) brightness(0.88) saturate(0.80) sepia(0.22) grayscale(0.1)',
  15: 'contrast(1.28) brightness(0.82) saturate(0.72) sepia(0.35) grayscale(0.18)',
};

// Text descriptions for age progression stages
export const AGING_DESCRIPTIONS = {
  0: 'Current estimated appearance',
  1: '~1 year older — minimal changes',
  5: '~5 years older — facial structure maturing',
  10: '~10 years older — adult features emerging',
  15: '~15 years older — full adult appearance',
};

// Generate a visually aged SVG overlay description
export function getAgingOverlayText(years) {
  if (years <= 1) return 'Minimal aging';
  if (years <= 5) return 'Slight facial maturation';
  if (years <= 10) return 'Significant aging — bone structure visible';
  return 'Major aging — adult features fully developed';
}
