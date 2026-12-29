import { useEffect, useMemo, useState } from "react";
import { Activity, Sprout, Layers3, MapPinned, RefreshCw, Droplets, Thermometer, Mountain, FlaskConical, ChevronRight, Leaf } from "lucide-react";
import { fetchAnalysis, fetchHealth } from "./api";
import MapView from "./components/MapView";
import StatCard from "./components/StatCard";

const layerOptions = [
  { id:"suitability", label:"Suitability zones", description:"Overall crop suitability" },
  { id:"soil", label:"Soil quality", description:"Fertility and soil pH" },
  { id:"rainfall", label:"Rainfall", description:"Annual rainfall" },
  { id:"temperature", label:"Temperature", description:"Mean temperature" },
  { id:"slope", label:"Slope", description:"Terrain gradient" },
  { id:"water", label:"Water access", description:"Distance to water" },
  { id:"landUse", label:"Land use", description:"Current land-use category" }
];
const initialLayers = Object.fromEntries(layerOptions.map(x => [x.id, x.id === "suitability"]));
const number = n => Number(n || 0).toLocaleString("en-IN");
const scoreColor = score => score >= 80 ? "#16834a" : score >= 60 ? "#80a83b" : score >= 40 ? "#e1a12b" : "#c94b45";

export default function App() {
  const [crop, setCrop] = useState("wheat");
  const [result, setResult] = useState(null);
  const [selectedId, setSelectedId] = useState("plot-001");
  const [visibleLayers, setVisibleLayers] = useState(initialLayers);
  const [health, setHealth] = useState("checking");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true); setError("");
    try {
      const [analysis, status] = await Promise.all([fetchAnalysis(crop), fetchHealth()]);
      setResult(analysis); setHealth(status.database);
      if (!analysis.geojson.features.some(f => f.properties.id === selectedId)) {
        setSelectedId(analysis.geojson.features[0]?.properties.id || null);
      }
    } catch (e) {
      setError("Could not reach the API. Start the backend on port 5000 and refresh.");
      setHealth("offline");
    } finally { setLoading(false); }
  }
  useEffect(() => { loadData(); }, [crop]);
  const selected = useMemo(() => result?.geojson.features.find(f => f.properties.id === selectedId) || result?.geojson.features[0], [result, selectedId]);
  const summary = result?.summary || { totalPlots:0, averageScore:0, counts:{} };

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Sprout size={22}/></div><div><b>AgriScope</b><small>GIS intelligence</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav-item active"><MapPinned size={18}/> Land suitability <span className="nav-dot"/></div>
      <div className="nav-item"><Layers3 size={18}/> Layer explorer</div>
      <div className="nav-item"><Activity size={18}/> Analysis reports</div>
      <div className="sidebar-bottom">
        <div className="data-status"><span className={`status-dot ${health === "offline" ? "offline" : ""}`}/><div><b>{health === "connected" ? "MongoDB connected" : health === "demo-mode" ? "Demo data mode" : health === "offline" ? "API unavailable" : "Checking API"}</b><small>Data service status</small></div></div>
        <div className="sidebar-note">Demonstration GIS workspace<br/>Sample data · Haridwar region</div>
      </div>
    </aside>

    <main className="main-content">
      <header className="topbar">
        <div><div className="eyebrow">GEOSPATIAL DECISION SUPPORT</div><h1>Agricultural land suitability</h1><p>Discover where crops have the best environmental conditions.</p></div>
        <button className="refresh-btn" onClick={loadData} disabled={loading}><RefreshCw size={16} className={loading ? "spin" : ""}/> Refresh analysis</button>
      </header>

      <section className="control-row">
        <div className="crop-control"><div className="control-icon"><Leaf size={18}/></div><div><label htmlFor="crop">CROP TO ANALYSE</label><select id="crop" value={crop} onChange={e => setCrop(e.target.value)}><option value="wheat">Wheat</option><option value="rice">Rice</option><option value="maize">Maize</option></select></div></div>
        <div className="region-chip"><MapPinned size={16}/><span><b>Study region</b> Haridwar, Uttarakhand (demo)</span></div>
        <div className="data-chip"><span className="live-dot"/> Synthetic sample dataset</div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      <section className="stats-grid">
        <StatCard label="Analysed plots" value={number(summary.totalPlots)} hint="Sample land parcels" icon={MapPinned}/>
        <StatCard label="Average suitability" value={`${summary.averageScore}/100`} hint="Weighted crop score" icon={Activity}/>
        <StatCard label="Highly suitable" value={number(summary.counts["Highly suitable"])} hint="Score of 80 or above" icon={Sprout}/>
        <StatCard label="Suitable or better" value={number((summary.counts["Highly suitable"] || 0) + (summary.counts["Suitable"] || 0))} hint="Score of 60 or above" icon={FlaskConical}/>
      </section>

      <section className="workspace-grid">
        <div className="map-panel">
          <div className="panel-heading"><div><h2>Suitability map</h2><p>Click a parcel to inspect its attributes</p></div><span className="map-tag"><span/> GIS MAP</span></div>
          <div className="map-wrap">{result && <MapView data={result.geojson} visibleLayers={visibleLayers} selectedId={selectedId} onSelect={setSelectedId}/>}</div>
          <div className="map-legend"><b>Suitability score</b><span><i style={{background:"#16834a"}}/> Highly suitable</span><span><i style={{background:"#80a83b"}}/> Suitable</span><span><i style={{background:"#e1a12b"}}/> Moderate</span><span><i style={{background:"#c94b45"}}/> Not suitable</span></div>
        </div>

        <aside className="right-column">
          <div className="panel layer-panel"><div className="panel-heading"><div><h2>Map layers</h2><p>Toggle analysis overlays</p></div><Layers3 size={19}/></div>
            <div className="layer-list">{layerOptions.map(layer => <label className="layer-row" key={layer.id}><span className="layer-copy"><b>{layer.label}</b><small>{layer.description}</small></span><input type="checkbox" checked={!!visibleLayers[layer.id]} onChange={e => setVisibleLayers(v => ({...v,[layer.id]:e.target.checked}))}/></label>)}</div>
          </div>
          <div className="panel detail-panel"><div className="panel-heading"><div><h2>Selected land parcel</h2><p>Environmental profile</p></div><ChevronRight size={18}/></div>
            {selected ? <>
              <div className="parcel-title"><div><b>{selected.properties.name}</b><small>{selected.properties.id}</small></div><div className="score-bubble" style={{color:scoreColor(selected.properties.suitabilityScore)}}>{selected.properties.suitabilityScore}</div></div>
              <div className="suitability-label" style={{color:scoreColor(selected.properties.suitabilityScore)}}>{selected.properties.suitability}</div>
              <div className="detail-grid">
                <Detail icon={FlaskConical} label="Soil type" value={selected.properties.soilType}/>
                <Detail icon={Activity} label="Soil pH" value={selected.properties.ph}/>
                <Detail icon={Sprout} label="Fertility" value={`${selected.properties.fertility}/100`}/>
                <Detail icon={Droplets} label="Rainfall" value={`${selected.properties.rainfall} mm`}/>
                <Detail icon={Thermometer} label="Temperature" value={`${selected.properties.temperature} °C`}/>
                <Detail icon={Mountain} label="Slope" value={`${selected.properties.slope}°`}/>
                <Detail icon={Droplets} label="Water distance" value={`${selected.properties.waterDistance} km`}/>
                <Detail icon={Layers3} label="Land use" value={selected.properties.landUse}/>
              </div>
              <div className="factor-title">Factor contribution scores</div>
              {Object.entries(selected.properties.scores || {}).map(([key,val]) => <div className="factor-row" key={key}><span>{key}</span><div className="factor-track"><i style={{width:`${val}%`,background:scoreColor(val)}}/></div><b>{val}</b></div>)}
            </> : <p className="empty-state">Select a parcel on the map.</p>}
          </div>
        </aside>
      </section>

      <section className="panel results-panel"><div className="panel-heading"><div><h2>Land parcel ranking</h2><p>Ranked by calculated suitability for {result?.crop || crop}</p></div><span className="result-count">{result?.geojson.features.length || 0} parcels</span></div>
        <div className="table-scroll"><table><thead><tr><th>Land parcel</th><th>Soil</th><th>Rainfall</th><th>Temperature</th><th>Suitability score</th><th>Classification</th></tr></thead><tbody>
          {[...(result?.geojson.features || [])].sort((a,b)=>b.properties.suitabilityScore-a.properties.suitabilityScore).map(f => <tr key={f.properties.id} onClick={()=>setSelectedId(f.properties.id)} className={selectedId===f.properties.id?"selected-row":""}><td><b>{f.properties.name}</b><small>{f.properties.id}</small></td><td>{f.properties.soilType}</td><td>{f.properties.rainfall} mm</td><td>{f.properties.temperature} °C</td><td><b>{f.properties.suitabilityScore}/100</b></td><td><span className="class-pill" style={{color:scoreColor(f.properties.suitabilityScore)}}>{f.properties.suitability}</span></td></tr>)}
        </tbody></table></div>
      </section>
      <footer>AgriScope · MERN + GIS demonstration · Sample data is synthetic and not for real-world agricultural decisions.</footer>
    </main>
  </div>;
}
function Detail({icon:Icon,label,value}) {
  return <div className="detail-item"><span><Icon size={14}/>{label}</span><b>{value}</b></div>;
}
