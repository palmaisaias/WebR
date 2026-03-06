import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function HistogramChart({ data }: { data: { name: string; count: number }[] }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
          <YAxis tick={{ fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{
              background: 'rgba(2, 6, 23, 0.92)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16,
            }}
          />
          <Bar dataKey="count" fill="url(#histogramFill)" radius={[10, 10, 0, 0]} />
          <defs>
            <linearGradient id="histogramFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
