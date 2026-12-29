import { useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import L from "leaflet";

function FitBounds({ data }) {
  const map = useMap();
  useEffect(() => {
    if (data?.features?.length) {
      const layer = L.geoJSON(data);
      const bounds = layer.getBounds();
      if (bounds.isValid()) map.fitBounds(bounds.pad(0.18));
    }
  }, [data, map]);
  return null;
}
const scoreColor = score => score >= 80 ? "#16834a" : score >= 60 ? "#80a83b" : score >= 40 ? "#e1a12b" : "#c94b45";

export default function MapView({ data, visibleLayers, selectedId, onSelect }) {
  const style = feature => {
    const p = feature.properties || {};
    const score = p.suitabilityScore ?? 0;
    return {
      color: selectedId === p.id ? "#172b21" : "#ffffff",
      weight: selectedId === p.id ? 3 : 1.5,
      fillColor: visibleLayers.suitability ? scoreColor(score) : "#6b9c85",
      fillOpacity: visibleLayers.suitability ? 0.72 : 0.12
    };
  };
  const onEachFeature = (feature, layer) => {
    const p = feature.properties || {};
    layer.bindTooltip(`${p.name || p.id} · ${p.suitabilityScore ?? "—"}/100`);
    layer.on({ click: () => onSelect(p.id) });
  };
  return (
    <MapContainer center={[29.935, 78.057]} zoom={13} scrollWheelZoom className="map">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds data={data} />
      {data && <GeoJSON key={`${data.features?.length}-${selectedId}-${JSON.stringify(visibleLayers)}`} data={data} style={style} onEachFeature={onEachFeature} />}
    </MapContainer>
  );
}
