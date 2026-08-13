import { useDashboard } from '../hooks/useDashboard'
import { Header } from '../components/layout/Header'
import { KpiGrid } from '../components/dashboard/KpiGrid'
import { RevenueTrendChart } from '../components/dashboard/charts/RevenueTrendChart'
import { SalesPipelineChart } from '../components/dashboard/charts/SalesPipelineChart'
import { RevenueVsTargetChart } from '../components/dashboard/charts/RevenueVsTargetChart'
import { RecentActivity } from '../components/dashboard/RecentActivity'
import { PipelineSummary } from '../components/dashboard/PipelineSummary'

export function DashboardPage() {
  const { data, loading, error } = useDashboard()
  const { kpi, revenueTrend, pipeline, revenueVsTarget, recentActivities } = data

  return (
    <>
      <Header loading={loading} />
      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}
      <KpiGrid kpi={kpi} />
      <section className="charts-grid">
        <RevenueTrendChart data={revenueTrend} currency={kpi.currency} />
        <SalesPipelineChart data={pipeline} currency={kpi.currency} />
      </section>
      <section className="charts-grid secondary">
        <RevenueVsTargetChart data={revenueVsTarget} currency={kpi.currency} />
      </section>
      <section className="bottom-grid">
        <RecentActivity activities={recentActivities} loading={loading} />
        <PipelineSummary pipeline={pipeline} currency={kpi.currency} />
      </section>
    </>
  )
}
