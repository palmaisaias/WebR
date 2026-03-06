import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TooltipTerm } from '../components/ui/TooltipTerm'
import { ResponsiveContainer, Scatter, ScatterChart, ReferenceArea, ReferenceLine, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { SceneShell } from '../components/visuals/SceneShell'
import { spreadValues } from '../data/scenarios'
import { VarianceOrbitScene } from '../scenes/VarianceOrbitScene'
import { round, summarize } from '../utils/math'

export function VarianceStandardDeviationPage() {
  const [spread, setSpread] = useState(1)
  const values = useMemo(
    () => spreadValues.map((value, index) => round(6 + (value - 6) * spread + Math.sin(index) * 0.08)),
    [spread],
  )
  const stats = summarize(values)
  const chartData = values.map((value, index) => ({ x: index + 1, y: value }))

  return (
    <ConceptScaffold
      title="Variance / Standard Deviation"
      eyebrow="Spread"
      summary="Variance tells you how spread out values are. Standard deviation turns that spread back into the original units."
      formula={['variance = average squared distance from the mean', 'standard deviation = square root of variance', 'larger spread means larger variance and SD']}
      whyItMatters="Spread tells you whether values cluster tightly or vary a lot. That changes how stable a pattern feels."
      sections={[
        { title: 'Plain language', body: 'If points sit far from the mean, spread is large. If they stay close, spread is small.' },
        { title: 'Moving parts', body: 'Drag the spread slider. The dots move away from or toward the mean line and the SD bands change with them.' },
        { title: 'Used for', body: 'Variance and SD help compare consistency, volatility, and how typical or unusual a value is.' },
      ]}
      valueCards={[
        { label: 'Mean', value: stats.mean.toFixed(2), tone: 'cyan' },
        { label: 'Variance', value: stats.variance.toFixed(2), tone: 'violet' },
        { label: 'Standard deviation', value: stats.sd.toFixed(2), tone: 'emerald' },
        { label: 'Spread mode', value: spread > 1.35 ? 'Wide' : spread < 0.8 ? 'Tight' : 'Balanced', tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Spread" value={spread} min={0.4} max={1.8} step={0.05} onChange={setSpread} />
          <p className="text-sm leading-6 text-slate-300">
            <TooltipTerm term="Standard deviation" tip="A typical distance from the mean." /> is easier to read than variance because it uses the same units as the data.
          </p>
        </>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <div className="h-[360px] w-full">
              <ResponsiveContainer>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="x" domain={[0, 9]} tick={{ fill: '#94a3b8' }} />
                  <YAxis type="number" dataKey="y" domain={[2, 10]} tick={{ fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ background: 'rgba(2, 6, 23, 0.92)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 16 }} />
                  <ReferenceArea y1={stats.mean - stats.sd} y2={stats.mean + stats.sd} fill="#0ea5e9" fillOpacity={0.12} />
                  <ReferenceArea y1={stats.mean - 2 * stats.sd} y2={stats.mean + 2 * stats.sd} fill="#a855f7" fillOpacity={0.08} />
                  <ReferenceLine y={stats.mean} stroke="#67e8f9" strokeWidth={3} />
                  <Scatter data={chartData} fill="#c084fc" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </Panel>
          <SceneShell>
            <VarianceOrbitScene values={values} meanValue={stats.mean} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Tighten the spread until points bunch up', 'Expand the spread and watch the orbit grow', 'Read how variance and SD react']}
    />
  )
}
