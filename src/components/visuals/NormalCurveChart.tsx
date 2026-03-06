import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function NormalCurveChart({ data, marker }: { data: { x: number; density: number; shaded: number }[]; marker: number }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" tick={{ fill: '#94a3b8' }} />
          <YAxis tick={{ fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{
              background: 'rgba(2, 6, 23, 0.92)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16,
            }}
          />
          <Area type="monotone" dataKey="density" stroke="#67e8f9" fill="#0f172a" strokeWidth={3} fillOpacity={0.1} />
          <Area type="monotone" dataKey="shaded" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} strokeWidth={2} />
          <ReferenceLine x={marker} stroke="#f472b6" strokeDasharray="5 5" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
