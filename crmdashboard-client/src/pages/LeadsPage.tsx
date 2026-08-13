import { useMemo, useState } from 'react'
import { useLeads } from '../hooks/useLeads'
import { formatCurrency, formatNumber, relativeTime, statusClass } from '../lib/utils'
import type { Lead, LeadStatus } from '../types/lead'
import './LeadsPage.css'

type LeadsPageProps = {
  title?: string
}

const statusLabels: Record<LeadStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  qualified: 'Qualified',
  converted: 'Converted',
  unqualified: 'Unqualified',
}

export function LeadsPage({ title = 'Leads' }: LeadsPageProps) {
  const { leads, summary, loading, error } = useLeads()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'all'>('all')

  const filteredLeads = useMemo(() => {
    const term = search.trim().toLowerCase()
    return leads.filter((lead) => {
      const matchesSearch =
        !term ||
        lead.name.toLowerCase().includes(term) ||
        lead.company.toLowerCase().includes(term) ||
        lead.email.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [leads, search, statusFilter])

  return (
    <div className="leads-page">
      <div className="leads-header">
        <div>
          <h1>{title}</h1>
          <p className="subtitle">Track, qualify, and manage your sales pipeline</p>
        </div>
        {loading && <span className="badge">Loading…</span>}
      </div>

      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}

      {summary && (
        <section className="lead-summary">
          <div className="summary-card">
            <p className="summary-label">Total Leads</p>
            <p className="summary-value">{formatNumber(summary.totalLeads)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">New</p>
            <p className="summary-value info">{formatNumber(summary.newLeads)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Contacted</p>
            <p className="summary-value warning">{formatNumber(summary.contactedLeads)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Qualified</p>
            <p className="summary-value success">{formatNumber(summary.qualifiedLeads)}</p>
          </div>
          <div className="summary-card wide">
            <p className="summary-label">Total Est. Value</p>
            <p className="summary-value">
              {formatCurrency(summary.totalEstimatedValue, summary.currency)}
            </p>
          </div>
        </section>
      )}

      <section className="card lead-table-card">
        <div className="table-toolbar">
          <h2>Lead List</h2>
          <div className="toolbar-controls">
            <select
              className="status-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'all')}
              disabled={loading}
            >
              <option value="all">All Statuses</option>
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, company, or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        <div className="table-wrap">
          <table className="lead-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Company</th>
                <th>Status</th>
                <th>Source</th>
                <th>Est. Value</th>
                <th>Created</th>
                <th>Owner</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.length === 0 && !loading ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    No leads found.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => <LeadRow key={lead.id} lead={lead} currency={summary?.currency} />)
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

type LeadRowProps = {
  lead: Lead
  currency?: string
}

function LeadRow({ lead, currency }: LeadRowProps) {
  const status = lead.status as LeadStatus
  return (
    <tr>
      <td>
        <div className="lead-cell">
          <span className="lead-avatar">{lead.name.charAt(0)}</span>
          <div>
            <p className="lead-name">{lead.name}</p>
            <p className="lead-email">{lead.email}</p>
          </div>
        </div>
      </td>
      <td>{lead.company}</td>
      <td>
        <span className={`status-pill ${statusClass(status)}`}>{statusLabels[status]}</span>
      </td>
      <td>{lead.source}</td>
      <td className="value-cell">{formatCurrency(lead.estimatedValue, currency)}</td>
      <td>{relativeTime(lead.createdDate)}</td>
      <td>{lead.owner}</td>
    </tr>
  )
}
