export type KpiSummary = {
  totalRevenue: number
  activeLeads: number
  totalCustomers: number
  conversionRate: number
  currency: string
}

export type MonthlyRevenue = {
  month: string
  revenue: number
}

export type PipelineStage = {
  stage: string
  value: number
  count: number
}

export type RevenueVsTarget = {
  month: string
  revenue: number
  target: number
}

export type RecentActivity = {
  id: number
  type: 'deal_won' | 'lead_added' | 'meeting' | 'task_completed' | string
  description: string
  timestamp: string
  user: string
}

export type DashboardData = {
  kpi: KpiSummary
  revenueTrend: MonthlyRevenue[]
  pipeline: PipelineStage[]
  revenueVsTarget: RevenueVsTarget[]
  recentActivities: RecentActivity[]
}
