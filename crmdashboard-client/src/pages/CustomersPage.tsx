import { useCustomers } from '../hooks/useCustomers'
import { formatCurrency, formatNumber, statusClass } from '../lib/utils'
import type { Customer, CustomerStatus } from '../types/customer'
import './CustomersPage.css'

type CustomersPageProps = {
  title?: string
}

export function CustomersPage({ title = 'Customers' }: CustomersPageProps) {
  const { customers, summary, loading, error } = useCustomers()

  return (
    <div className="customers-page">
      <div className="customers-header">
        <div>
          <h1>{title}</h1>
          <p className="subtitle">Manage accounts, contacts, and lifetime value</p>
        </div>
        {loading && <span className="badge">Loading…</span>}
      </div>

      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}

      {summary && (
        <section className="customer-summary">
          <div className="summary-card">
            <p className="summary-label">Total Customers</p>
            <p className="summary-value">{formatNumber(summary.totalCustomers)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Active</p>
            <p className="summary-value success">{formatNumber(summary.activeCustomers)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Prospects</p>
            <p className="summary-value info">{formatNumber(summary.prospects)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Churned</p>
            <p className="summary-value danger">{formatNumber(summary.churnedCustomers)}</p>
          </div>
          <div className="summary-card wide">
            <p className="summary-label">Total Lifetime Value</p>
            <p className="summary-value">
              {formatCurrency(summary.totalLifetimeValue, summary.currency)}
            </p>
          </div>
        </section>
      )}

      <section className="card customer-table-card">
        <div className="table-toolbar">
          <h2>Customer List</h2>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or company…"
            disabled={loading}
          />
        </div>
        <div className="table-wrap">
          <table className="customer-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Company</th>
                <th>Status</th>
                <th>Lifetime Value</th>
                <th>Last Contact</th>
                <th>Owner</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 && !loading ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <CustomerRow key={customer.id} customer={customer} currency={summary?.currency} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

type CustomerRowProps = {
  customer: Customer
  currency?: string
}

function CustomerRow({ customer, currency }: CustomerRowProps) {
  const status = customer.status as CustomerStatus
  return (
    <tr>
      <td>
        <div className="customer-cell">
          <span className="customer-avatar">{customer.name.charAt(0)}</span>
          <div>
            <p className="customer-name">{customer.name}</p>
            <p className="customer-email">{customer.email}</p>
          </div>
        </div>
      </td>
      <td>{customer.company}</td>
      <td>
        <span className={`status-pill ${statusClass(status)}`}>{status}</span>
      </td>
      <td className="value-cell">{formatCurrency(customer.lifetimeValue, currency)}</td>
      <td>{new Date(customer.lastContactDate).toLocaleDateString()}</td>
      <td>{customer.owner}</td>
    </tr>
  )
}
