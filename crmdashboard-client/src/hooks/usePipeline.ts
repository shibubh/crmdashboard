import { useEffect, useState } from 'react'
import { API_BASE } from '../lib/utils'
import type { PipelineStage, PipelineSummary } from '../types/pipeline'

export function usePipeline() {
  const [stages, setStages] = useState<PipelineStage[]>([])
  const [summary, setSummary] = useState<PipelineSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const [stagesRes, summaryRes] = await Promise.all([
          fetch(`${API_BASE}/pipeline`),
          fetch(`${API_BASE}/pipeline/summary`),
        ])
        if (!stagesRes.ok) throw new Error(`HTTP ${stagesRes.status}`)
        if (!summaryRes.ok) throw new Error(`HTTP ${summaryRes.status}`)
        const stagesJson = (await stagesRes.json()) as PipelineStage[]
        const summaryJson = (await summaryRes.json()) as PipelineSummary
        setStages(stagesJson)
        setSummary(summaryJson)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load pipeline')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return { stages, summary, loading, error }
}
