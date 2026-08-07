// Grams is used for storage these only convert for entry/display
export const WEIGHT_UNITS = ['g', 'kg', 'oz', 'lb'];

const GRAMS_PER_UNIT = {
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,
};

export function toGrams(value, unit) {
  return value * GRAMS_PER_UNIT[unit];
}

export function fromGrams(grams, unit) {
  return grams / GRAMS_PER_UNIT[unit];
}

// g/kg round to whole grams or 2 decimal kg; oz/lb round to 1 decimal.
export function formatWeight(grams, unit) {
  const value = fromGrams(grams, unit);
  const decimals = unit === 'g' ? 0 : unit === 'kg' ? 2 : 1;
  return Number(value.toFixed(decimals));
}
