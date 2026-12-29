const cropProfiles = {
  wheat: {
    label: "Wheat",
    weights: { soil: 0.25, rainfall: 0.20, temperature: 0.20, slope: 0.15, water: 0.15, landUse: 0.05 },
    ranges: { ph: [6.0, 7.5], fertility: [65, 100], rainfall: [450, 900], temperature: [12, 24], slope: [0, 5], waterDistance: [0, 3] }
  },
  rice: {
    label: "Rice",
    weights: { soil: 0.20, rainfall: 0.25, temperature: 0.15, slope: 0.15, water: 0.20, landUse: 0.05 },
    ranges: { ph: [5.5, 7.0], fertility: [65, 100], rainfall: [1000, 2000], temperature: [20, 32], slope: [0, 3], waterDistance: [0, 1.5] }
  },
  maize: {
    label: "Maize",
    weights: { soil: 0.25, rainfall: 0.20, temperature: 0.20, slope: 0.15, water: 0.15, landUse: 0.05 },
    ranges: { ph: [5.5, 7.5], fertility: [60, 100], rainfall: [500, 1000], temperature: [18, 30], slope: [0, 7], waterDistance: [0, 4] }
  }
};

const clamp = n => Math.max(0, Math.min(100, n));
function rangeScore(value, min, max) {
  if (value >= min && value <= max) return 100;
  const distance = value < min ? min - value : value - max;
  return clamp(100 - distance * (100 / Math.max(max - min, 1)));
}
function scoreFeature(feature, crop) {
  const p = feature.properties;
  const r = crop.ranges;
  const scores = {
    soil: Math.round((rangeScore(p.ph, ...r.ph) * 0.45) + (clamp(p.fertility) * 0.55)),
    rainfall: Math.round(rangeScore(p.rainfall, ...r.rainfall)),
    temperature: Math.round(rangeScore(p.temperature, ...r.temperature)),
    slope: Math.round(rangeScore(p.slope, ...r.slope)),
    water: Math.round(rangeScore(p.waterDistance, ...r.waterDistance)),
    landUse: p.landUse === "agriculture" ? 100 : 10
  };
  const total = Object.entries(crop.weights).reduce((sum, [key, weight]) => sum + scores[key] * weight, 0);
  const score = Math.round(total);
  const suitability = score >= 80 ? "Highly suitable" : score >= 60 ? "Suitable" : score >= 40 ? "Moderately suitable" : "Not suitable";
  return { ...feature, properties: { ...p, scores, suitabilityScore: score, suitability } };
}

export function analyzePlots(featureCollection, cropKey = "wheat") {
  const crop = cropProfiles[cropKey] || cropProfiles.wheat;
  const features = featureCollection.features.map(f => scoreFeature(f, crop));
  const counts = { "Highly suitable": 0, "Suitable": 0, "Moderately suitable": 0, "Not suitable": 0 };
  features.forEach(f => counts[f.properties.suitability]++);
  const average = features.length ? Math.round(features.reduce((s, f) => s + f.properties.suitabilityScore, 0) / features.length) : 0;
  return { crop: crop.label, cropKey, summary: { totalPlots: features.length, averageScore: average, counts }, geojson: { type: "FeatureCollection", features } };
}
export const availableCrops = Object.entries(cropProfiles).map(([value, p]) => ({ value, label: p.label }));
