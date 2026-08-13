export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api'

import type { DashboardData } from '../types/dashboard'

export const initialData: DashboardData = {
  kpi: {
    totalRevenue: 0,
    activeLeads: 0,
    totalCustomers: 0,
    conversionRate: 0,
    currency: 'USD',
  },
  revenueTrend: [],
  pipeline: [],
  revenueVsTarget: [],
  recentActivities: [],
}

export const stageColors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']


export const activityIcon: Record<string, string> = {
  deal_won: '🏆',
  lead_added: '➕',
  meeting: '📅',
  task_completed: '✅',
}

export const navItems = [
  { label: 'Dashboard', icon: '📊', active: true, path: '/' },
  { label: 'Customers', icon: '👥', active: false, path: '/customers' },
  { label: 'Leads', icon: '🔥', active: false, path: '/leads' },
  { label: 'Pipeline', icon: '📈', active: false, path: '/pipeline' },
  { label: 'Reports', icon: '📄', active: false, path: '/reports' },
  { label: 'Settings', icon: '⚙️', active: false, path: '/settings' },
]

export function formatCurrency(value: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

export function statusClass(status: string) {
  switch (status) {
    case 'active':
      return 'active'
    case 'inactive':
      return 'inactive'
    case 'prospect':
      return 'prospect'
    case 'churned':
      return 'churned'
    case 'new':
      return 'new'
    case 'contacted':
      return 'contacted'
    case 'qualified':
      return 'qualified'
    case 'converted':
      return 'converted'
    case 'unqualified':
      return 'unqualified'
    default:
      return 'inactive'
  }
}

export function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}
