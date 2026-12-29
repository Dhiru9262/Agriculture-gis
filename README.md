<<<<<<< HEAD
# Smart Agricultural Land Suitability Analysis (MERN + GIS)

A runnable full-stack GIS demonstration built with React, Leaflet, Express, MongoDB (optional persistence), GeoJSON and Turf.js.

## Features
- Interactive Leaflet map with selectable GIS layers
- Sample agricultural plots around a fictional study area near Haridwar
- Soil, rainfall, temperature, slope, water access and land-use attributes
- Crop selection: Wheat, Rice and Maize
- Weighted suitability scoring and classification
- Dashboard summary and per-plot results
- GeoJSON API endpoints
- Works in demo mode without MongoDB; connects to MongoDB when configured

> Important: Included data is synthetic demonstration data, not verified agricultural or government data. Do not use the scores for real farming or investment decisions.

## Requirements
- Node.js 18+
- npm
- Optional: MongoDB local instance or Atlas connection string

## Run backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Backend runs at http://localhost:5000

If MongoDB is not configured or unavailable, the API uses bundled sample data.

## Run frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL shown by Vite (normally http://localhost:5173).

## API
- `GET /api/health` - health check
- `GET /api/plots` - GeoJSON FeatureCollection
- `GET /api/plots/:id` - one plot
- `GET /api/layers` - available layer metadata
- `GET /api/analysis?crop=wheat` - suitability analysis
- `GET /api/analysis/:id?crop=wheat` - analysis for one plot

## Data model
Each polygon is a GeoJSON Feature. `properties` stores attributes such as soil type, pH, rainfall, temperature, slope, distance to water and land use. Coordinates use GeoJSON order: `[longitude, latitude]`.

## Scoring
The demo uses weighted normalized scores. Crop-specific target ranges are illustrative and intentionally simplified:
- Wheat: soil 25%, rainfall 20%, temperature 20%, slope 15%, water 15%, land use 5%
- Rice: soil 20%, rainfall 25%, temperature 15%, slope 15%, water 20%, land use 5%
- Maize: soil 25%, rainfall 20%, temperature 20%, slope 15%, water 15%, land use 5%

Suitability classes:
- 80–100: Highly suitable
- 60–79: Suitable
- 40–59: Moderately suitable
- Below 40: Not suitable

For real-world use, replace sample data with authoritative local soil, climate, elevation, land-cover and water datasets, validate crop thresholds with agronomists, and use an appropriate projected coordinate system for distance/area analysis.
=======
# Agriculture-gis
>>>>>>> 9e2c037aaa0b9923af4e562f413dd8b7d283fdcb
