import { usePipeline } from '../hooks/usePipeline'
import { formatCurrency, formatNumber, stageColors } from '../lib/utils'
import './PipelinePage.css'

const stageWeights: Record<string, number> = {
  Prospecting: 0.2,
  Qualification: 0.4,
  Proposal: 0.6,
  Negotiation: 0.8,
  'Closed Won': 1,
}

export function PipelinePage() {
  const { stages, summary, loading, error } = usePipeline()

  const maxValue = Math.max(...stages.map((s) => s.value), 1)

  return (
    <div className="pipeline-page">
      <div className="pipeline-header">
        <div>
          <h1>Sales Pipeline</h1>
          <p className="subtitle">Track opportunities across every sales stage</p>
        </div>
        {loading && <span className="badge">Loading…</span>}
      </div>

      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}

      {summary && (
        <section className="pipeline-summary">
          <div className="summary-card">
            <p className="summary-label">Total Pipeline Value</p>
            <p className="summary-value">{formatCurrency(summary.totalValue, summary.currency)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Total Deals</p>
            <p className="summary-value info">{formatNumber(summary.totalDeals)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Weighted Value</p>
            <p className="summary-value success">{formatCurrency(summary.weightedValue, summary.currency)}</p>
          </div>
          <div className="summary-card">
            <p className="summary-label">Avg Deal Size</p>
            <p className="summary-value warning">{formatCurrency(summary.averageDealSize, summary.currency)}</p>
          </div>
        </section>
      )}

      <section className="card pipeline-stages">
        <div className="table-toolbar">
          <h2>Pipeline by Stage</h2>
        </div>
        <div className="stage-list">
          {stages.length === 0 && !loading ? (
            <p className="empty-cell">No pipeline data found.</p>
          ) : (
            stages.map((stage, index) => {
              const weight = stageWeights[stage.stage] ?? 0.5
              const color = stageColors[index % stageColors.length]
              return (
                <div key={stage.stage} className="stage-row">
                  <div className="stage-info">
                    <span className="stage-dot" style={{ background: color }} />
                    <div>
                      <p className="stage-name">{stage.stage}</p>
                      <p className="stage-count">{formatNumber(stage.count)} deals</p>
                    </div>
                  </div>
                  <div className="stage-bar-wrap">
                    <div
                      className="stage-bar"
                      style={{
                        width: `${(stage.value / maxValue) * 100}%`,
                        background: color,
                      }}
                    />
                  </div>
                  <div className="stage-values">
                    <p className="stage-value">{formatCurrency(stage.value, summary?.currency)}</p>
                    <p className="stage-weighted">
                      Weighted: {formatCurrency(stage.value * weight, summary?.currency)}
                    </p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>
    </div>
  )
}
