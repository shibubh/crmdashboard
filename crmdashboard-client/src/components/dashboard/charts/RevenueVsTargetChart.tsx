import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../../../lib/utils'
import type { RevenueVsTarget } from '../../../types/dashboard'

type RevenueVsTargetChartProps = {
  data: RevenueVsTarget[]
  currency: string
}

export function RevenueVsTargetChart({ data, currency }: RevenueVsTargetChartProps) {
  return (
    <div className="card chart-card">
      <h2>Revenue vs Target</h2>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `$${v / 1000}k`}
            />
            <Tooltip
              formatter={(value) => formatCurrency(Number(value ?? 0), currency)}
              contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0' }}
            />
            <Legend />
            <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={3} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
