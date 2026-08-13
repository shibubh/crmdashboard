type HeaderProps = {
  loading: boolean
}

export function Header({ loading }: HeaderProps) {
  return (
    <header className="dashboard-header">
      <div>
        <h1>CRM Dashboard Shibu</h1>
        <p className="subtitle">Track leads, revenue, and pipeline performance</p>
      </div>
      {loading && <span className="badge">Loading…</span>}
    </header>
  )
}
