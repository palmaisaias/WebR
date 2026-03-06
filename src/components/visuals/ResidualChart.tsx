import {
  CartesianGrid,
  LabelList,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DataPoint } from '../../types'

export function ResidualChart({
  points,
  predictionForPoint,
}: {
  points: DataPoint[]
  predictionForPoint: (point: DataPoint) => number
}) {
  const lineData = points.map((point) => ({ x: point.x, y: predictionForPoint(point) }))

  return (
    <div className="h-[360px] w-full">
      <ResponsiveContainer>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" dataKey="x" name="x" domain={[0, 7]} tick={{ fill: '#94a3b8' }} />
          <YAxis type="number" dataKey="y" name="y" domain={[0, 10]} tick={{ fill: '#94a3b8' }} />
          <Tooltip
            cursor={{ stroke: '#38bdf8', strokeDasharray: '4 4' }}
            contentStyle={{
              background: 'rgba(2, 6, 23, 0.92)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16,
            }}
          />
          <Scatter data={points} fill="#7dd3fc">
            <LabelList dataKey="id" position="top" fill="#cbd5e1" />
          </Scatter>
          <Line type="monotone" data={lineData} dataKey="y" stroke="#c084fc" dot={false} strokeWidth={3} isAnimationActive={false} />
          {points.map((point) => (
            <ReferenceLine
              key={point.id}
              segment={[
                { x: point.x, y: point.y },
                { x: point.x, y: predictionForPoint(point) },
              ]}
              stroke={point.y >= predictionForPoint(point) ? '#34d399' : '#fb7185'}
              strokeWidth={3}
              strokeDasharray="4 4"
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
