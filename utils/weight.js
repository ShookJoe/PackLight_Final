// Shared by Dashboard and PackSummary so the category math only lives once
export function groupByCategory(items) {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);

  const totals = {};
  for (const item of items) {
    totals[item.category] = (totals[item.category] || 0) + item.weight;
  }

  const breakdown = Object.entries(totals).map(([category, weight]) => ({
    category,
    weight,
    percent: totalWeight > 0 ? (weight / totalWeight) * 100 : 0,
  }));

  breakdown.sort((a, b) => b.weight - a.weight);

  return { totalWeight, breakdown };
}

// Pack weight is what's actually carried. Worn weight is not carried
export function splitByWorn(items) {
  let packWeight = 0;
  let wornWeight = 0;

  for (const item of items) {
    if (item.worn) {
      wornWeight += item.weight;
    } else {
      packWeight += item.weight;
    }
  }

  return { packWeight, wornWeight };
}
