export default function StatCard({ label, value, hint, icon: Icon }) {
  return <div className="stat-card">
    <div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={18}/></span></div>
    <strong>{value}</strong>
    <small>{hint}</small>
  </div>;
}
