import { KpiCard } from './KpiCard'
import { formatCurrency, formatNumber } from '../../lib/utils'
import type { KpiSummary } from '../../types/dashboard'

type KpiGridProps = {
  kpi: KpiSummary
}

export function KpiGrid({ kpi }: KpiGridProps) {
  return (
    <section className="kpi-grid">
      <KpiCard
        label="Total Revenue"
        value={formatCurrency(kpi.totalRevenue, kpi.currency)}
        change="+12.5%"
        tone="success"
      />
      <KpiCard
        label="Active Leads"
        value={formatNumber(kpi.activeLeads)}
        change="+8.2%"
        tone="info"
      />
      <KpiCard
        label="Total Customers"
        value={formatNumber(kpi.totalCustomers)}
        change="+5.1%"
        tone="accent"
      />
      <KpiCard
        label="Conversion Rate"
        value={`${kpi.conversionRate}%`}
        change="+2.4%"
        tone="warning"
      />
    </section>
  )
}
