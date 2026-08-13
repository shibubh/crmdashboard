import { formatCurrency, stageColors } from '../../lib/utils'
import type { PipelineStage } from '../../types/dashboard'

type PipelineSummaryProps = {
  pipeline: PipelineStage[]
  currency: string
}

export function PipelineSummary({ pipeline, currency }: PipelineSummaryProps) {
  return (
    <div className="card pipeline-summary">
      <h2>Pipeline Summary</h2>
      <ul className="pipeline-list">
        {pipeline.map((stage, index) => (
          <li key={stage.stage} className="pipeline-row">
            <span
              className="pipeline-dot"
              style={{ background: stageColors[index % stageColors.length] }}
            />
            <span className="pipeline-stage">{stage.stage}</span>
            <span className="pipeline-count">{stage.count} deals</span>
            <span className="pipeline-value">
              {formatCurrency(stage.value, currency)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
