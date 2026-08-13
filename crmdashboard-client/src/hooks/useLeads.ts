import { useEffect, useState } from 'react'
import { API_BASE } from '../lib/utils'
import type { Lead, LeadSummary } from '../types/lead'

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [summary, setSummary] = useState<LeadSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const [leadsRes, summaryRes] = await Promise.all([
          fetch(`${API_BASE}/leads`),
          fetch(`${API_BASE}/leads/summary`),
        ])
        if (!leadsRes.ok) throw new Error(`HTTP ${leadsRes.status}`)
        if (!summaryRes.ok) throw new Error(`HTTP ${summaryRes.status}`)
        const leadsJson = (await leadsRes.json()) as Lead[]
        const summaryJson = (await summaryRes.json()) as LeadSummary
        setLeads(leadsJson)
        setSummary(summaryJson)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load leads')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return { leads, summary, loading, error }
}
