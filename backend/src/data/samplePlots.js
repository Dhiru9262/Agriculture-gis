// Synthetic GeoJSON sample plots around a demonstration study area.
// Coordinates are [longitude, latitude]. These are not surveyed parcel boundaries.
const ring = (west, south, east, north) => [[
  [west, south], [east, south], [east, north], [west, north], [west, south]
]];

const rows = [
  ["plot-001","North Field",78.045,29.945,78.052,29.952,"Alluvial",6.8,82,780,19,2.2,0.8,"agriculture"],
  ["plot-002","River Edge",78.054,29.945,78.061,29.952,"Loamy",6.5,88,1050,23,1.5,0.4,"agriculture"],
  ["plot-003","East Field",78.063,29.945,78.070,29.952,"Clay",7.4,70,920,25,4.5,2.2,"agriculture"],
  ["plot-004","South Field",78.045,29.935,78.052,29.942,"Sandy loam",7.1,65,650,27,6.0,3.5,"agriculture"],
  ["plot-005","West Meadow",78.054,29.935,78.061,29.942,"Alluvial",6.9,91,1150,21,1.0,0.6,"agriculture"],
  ["plot-006","Hill Parcel",78.063,29.935,78.070,29.942,"Rocky",8.0,35,540,28,14.0,8.0,"barren"],
  ["plot-007","Central Farm",78.045,29.925,78.052,29.932,"Loamy",6.7,78,820,20,3.0,1.2,"agriculture"],
  ["plot-008","Dry Parcel",78.054,29.925,78.061,29.932,"Sandy",7.8,42,480,29,8.5,6.5,"barren"],
  ["plot-009","Canal Side",78.063,29.925,78.070,29.932,"Alluvial",6.4,86,980,22,2.0,0.3,"agriculture"]
];

export const samplePlots = {
  type: "FeatureCollection",
  features: rows.map(([id,name,w,s,e,n,soilType,ph,fertility,rainfall,temp,slope,waterDistance,landUse]) => ({
    type: "Feature",
    id,
    properties: { id, name, soilType, ph, fertility, rainfall, temperature: temp, slope, waterDistance, landUse },
    geometry: { type: "Polygon", coordinates: ring(w,s,e,n) }
  }))
};
