import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { API_BASE, formatCurrency, formatNumber, stageColors } from '../lib/utils'
import type { DashboardData } from '../types/dashboard'
import './ReportsPage.css'

export function ReportsPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${API_BASE}/dashboard`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load reports data (${res.status})`)
        return res.json()
      })
      .then((json: DashboardData) => {
        setData(json)
        setError(null)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unknown error'))
      .finally(() => setLoading(false))
  }, [])

  const totalPipeline = data?.pipeline.reduce((sum, s) => sum + s.value, 0) ?? 0
  const totalTarget = data?.revenueVsTarget.reduce((sum, r) => sum + r.target, 0) ?? 0
  const totalActual = data?.revenueVsTarget.reduce((sum, r) => sum + r.revenue, 0) ?? 0
  const totalLeads = data?.kpi.activeLeads ?? 0

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h1>Reports</h1>
          <p className="subtitle">Deep-dive analytics across revenue, pipeline, and leads</p>
        </div>
        {loading && <span className="badge">Loading…</span>}
      </div>

      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}

      <section className="reports-summary">
        <div className="summary-card">
          <p className="summary-label">Total Revenue</p>
          <p className="summary-value">{formatCurrency(data?.kpi.totalRevenue ?? 0, data?.kpi.currency)}</p>
        </div>
        <div className="summary-card">
          <p className="summary-label">Pipeline Value</p>
          <p className="summary-value info">{formatCurrency(totalPipeline, data?.kpi.currency)}</p>
        </div>
        <div className="summary-card">
          <p className="summary-label">Target vs Actual</p>
          <p className="summary-value">
            {formatCurrency(totalActual, data?.kpi.currency)} / {formatCurrency(totalTarget, data?.kpi.currency)}
          </p>
        </div>
        <div className="summary-card">
          <p className="summary-label">Conversion Rate</p>
          <p className="summary-value success">{formatNumber(data?.kpi.conversionRate ?? 0)}%</p>
        </div>
      </section>

      <section className="reports-grid">
        <div className="card report-chart">
          <h2>Revenue Trend</h2>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.revenueTrend ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `$${v / 1000}k`} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => formatCurrency(Number(v), data?.kpi.currency)} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card report-chart">
          <h2>Pipeline by Stage</h2>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.pipeline ?? []}
                  dataKey="value"
                  nameKey="stage"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                >
                  {(data?.pipeline ?? []).map((_, i) => (
                    <Cell key={`cell-${i}`} fill={stageColors[i % stageColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(Number(v), data?.kpi.currency)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card report-chart wide">
          <h2>Revenue vs Target</h2>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.revenueVsTarget ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `$${v / 1000}k`} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => formatCurrency(Number(v), data?.kpi.currency)} />
                <Legend />
                <Bar dataKey="target" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card report-chart">
          <h2>Lead Conversion Funnel</h2>
          <div className="funnel-wrap">
            <div className="funnel-row">
              <span className="funnel-stage">Total Leads</span>
              <span className="funnel-value">{formatNumber(totalLeads)}</span>
            </div>
            <div className="funnel-row">
              <span className="funnel-stage">Qualified</span>
              <span className="funnel-value">{formatNumber(Math.round(totalLeads * 0.55))}</span>
            </div>
            <div className="funnel-row">
              <span className="funnel-stage">Converted</span>
              <span className="funnel-value">{formatNumber(Math.round(totalLeads * 0.28))}</span>
            </div>
            <div className="funnel-row highlight">
              <span className="funnel-stage">Conversion Rate</span>
              <span className="funnel-value">{formatNumber(data?.kpi.conversionRate ?? 0)}%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
