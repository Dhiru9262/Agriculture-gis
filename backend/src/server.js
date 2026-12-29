import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import gisRoutes from "./routes/gisRoutes.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.get("/", (req,res) => res.json({ message:"Smart Agricultural GIS API", docs:"See README.md for endpoints" }));
app.use("/api", gisRoutes);
app.use((req,res) => res.status(404).json({ message:"Route not found" }));

const PORT = process.env.PORT || 5000;
await connectDB(process.env.MONGODB_URI);
app.listen(PORT, () => console.log(`GIS API running at http://localhost:${PORT}`));
