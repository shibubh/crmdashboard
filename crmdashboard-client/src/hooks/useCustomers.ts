import { useEffect, useState } from 'react'
import { API_BASE } from '../lib/utils'
import type { Customer, CustomerSummary } from '../types/customer'

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [summary, setSummary] = useState<CustomerSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const [customersRes, summaryRes] = await Promise.all([
          fetch(`${API_BASE}/customers`),
          fetch(`${API_BASE}/customers/summary`),
        ])
        if (!customersRes.ok) throw new Error(`HTTP ${customersRes.status}`)
        if (!summaryRes.ok) throw new Error(`HTTP ${summaryRes.status}`)
        const customersJson = (await customersRes.json()) as Customer[]
        const summaryJson = (await summaryRes.json()) as CustomerSummary
        setCustomers(customersJson)
        setSummary(summaryJson)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load customers')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return { customers, summary, loading, error }
}
