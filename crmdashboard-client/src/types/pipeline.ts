export type PipelineStage = {
  stage: string
  value: number
  count: number
}

export type PipelineSummary = {
  totalValue: number
  totalDeals: number
  weightedValue: number
  averageDealSize: number
  currency: string
}
