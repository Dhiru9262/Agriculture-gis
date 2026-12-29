import { samplePlots } from "../data/samplePlots.js";
import Plot from "../models/Plot.js";
import { analyzePlots, availableCrops } from "../services/suitabilityService.js";

async function getCollection() {
  if (Plot.db.readyState === 1) {
    const docs = await Plot.find().lean();
    if (docs.length) return { type: "FeatureCollection", features: docs.map(d => ({ type: "Feature", id: d.id, properties: {
      id:d.id,name:d.name,soilType:d.soilType,ph:d.ph,fertility:d.fertility,rainfall:d.rainfall,temperature:d.temperature,slope:d.slope,waterDistance:d.waterDistance,landUse:d.landUse
    }, geometry:d.geometry })) };
  }
  return samplePlots;
}
export async function health(req,res) {
  res.json({ status:"ok", database: Plot.db.readyState === 1 ? "connected" : "demo-mode" });
}
export async function getPlots(req,res) {
  try { res.json(await getCollection()); } catch(e) { res.status(500).json({message:e.message}); }
}
export async function getPlot(req,res) {
  try {
    const fc = await getCollection();
    const feature = fc.features.find(f => f.properties.id === req.params.id);
    if (!feature) return res.status(404).json({message:"Plot not found"});
    res.json(feature);
  } catch(e) { res.status(500).json({message:e.message}); }
}
export async function getLayers(req,res) {
  res.json([
    {id:"soil",name:"Soil quality",field:"fertility",unit:"/100"},
    {id:"rainfall",name:"Annual rainfall",field:"rainfall",unit:"mm"},
    {id:"temperature",name:"Temperature",field:"temperature",unit:"°C"},
    {id:"slope",name:"Slope",field:"slope",unit:"degrees"},
    {id:"water",name:"Distance to water",field:"waterDistance",unit:"km"},
    {id:"landUse",name:"Land use",field:"landUse",unit:""}
  ]);
}
export async function getAnalysis(req,res) {
  try {
    const fc = await getCollection();
    const result = analyzePlots(fc, String(req.query.crop || "wheat").toLowerCase());
    res.json(result);
  } catch(e) { res.status(500).json({message:e.message}); }
}
export async function getSingleAnalysis(req,res) {
  try {
    const fc = await getCollection();
    const result = analyzePlots(fc, String(req.query.crop || "wheat").toLowerCase());
    const feature = result.geojson.features.find(f => f.properties.id === req.params.id);
    if (!feature) return res.status(404).json({message:"Plot not found"});
    res.json(feature);
  } catch(e) { res.status(500).json({message:e.message}); }
}
export function getCrops(req,res) { res.json(availableCrops); }
