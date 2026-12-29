import mongoose from "mongoose";

const plotSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  soilType: String,
  ph: Number,
  fertility: Number,
  rainfall: Number,
  temperature: Number,
  slope: Number,
  waterDistance: Number,
  landUse: String,
  geometry: { type: Object, required: true }
}, { timestamps: true });

plotSchema.index({ geometry: "2dsphere" });
export default mongoose.model("Plot", plotSchema);
