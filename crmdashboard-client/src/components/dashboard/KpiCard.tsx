type KpiCardProps = {
  label: string
  value: string
  change: string
  tone: 'success' | 'info' | 'accent' | 'warning'
}

export function KpiCard({ label, value, change, tone }: KpiCardProps) {
  return (
    <div className="card kpi-card">
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      <span className={`kpi-change ${tone}`}>{change}</span>
    </div>
  )
}
