import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TogglePill } from '../components/ui/TogglePill'
import { HistogramChart } from '../components/visuals/HistogramChart'
import { ResidualChart } from '../components/visuals/ResidualChart'
import { SceneShell } from '../components/visuals/SceneShell'
import type { DataPoint } from '../types'
import { ResidualBarsScene } from '../scenes/ResidualBarsScene'
import { histogramBins, linearPrediction, residual, summarize } from '../utils/math'

const sandboxSeed: DataPoint[] = [
  { id: 'P1', x: 1, y: 2.5 },
  { id: 'P2', x: 2, y: 4.2 },
  { id: 'P3', x: 3, y: 4.9 },
  { id: 'P4', x: 4, y: 6.1 },
]

export function SandboxPage() {
  const [points, setPoints] = useState<DataPoint[]>(sandboxSeed)
  const [slope, setSlope] = useState(1)
  const [intercept, setIntercept] = useState(1.8)
  const [mode, setMode] = useState<'regular' | 'absolute' | 'squared'>('regular')

  const residuals = useMemo(() => points.map((point) => residual(point.y, linearPrediction(point, slope, intercept))), [intercept, points, slope])
  const values = residuals.map((value) => (mode === 'absolute' ? Math.abs(value) : mode === 'squared' ? value ** 2 : value))
  const stats = summarize(points.map((point) => point.y))
  const histogram = histogramBins(points.map((point) => point.y), 4)

  return (
    <ConceptScaffold
      title="Sandbox"
      eyebrow="Free-play lab"
      summary="Put everything in one place: add points, move the prediction line, switch error views, and inspect the data shape."
      formula={['residual = actual - predicted', 'absolute residual = |actual - predicted|', 'squared residual = (actual - predicted)^2', 'mean, variance, SD update from your points']}
      whyItMatters="This is where you experiment and build intuition by seeing multiple ideas respond at once."
      sections={[
        { title: 'Plain language', body: 'Create your own small dataset and test different prediction choices.' },
        { title: 'Moving parts', body: 'The line, bars, histogram, and summary stats all react to your custom points.' },
        { title: 'Used for', body: 'Sandbox mode helps you connect ideas that are usually taught one at a time.' },
      ]}
      valueCards={[
        { label: 'Mean', value: stats.mean.toFixed(2), tone: 'cyan' },
        { label: 'Variance', value: stats.variance.toFixed(2), tone: 'violet' },
        { label: 'Standard deviation', value: stats.sd.toFixed(2), tone: 'emerald' },
        { label: 'Error view', value: mode, tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Prediction slope" value={slope} min={0} max={1.8} step={0.05} onChange={setSlope} />
          <SliderControl label="Prediction intercept" value={intercept} min={0} max={5} step={0.1} onChange={setIntercept} />
          <div className="flex flex-wrap gap-2">
            <TogglePill label="Residual" active={mode === 'regular'} onClick={() => setMode('regular')} />
            <TogglePill label="Absolute" active={mode === 'absolute'} onClick={() => setMode('absolute')} />
            <TogglePill label="Squared" active={mode === 'squared'} onClick={() => setMode('squared')} />
          </div>
          <button
            type="button"
            onClick={() =>
              setPoints((current) => [
                ...current,
                { id: `P${current.length + 1}`, x: current.length + 1, y: Number((Math.random() * 7 + 1.5).toFixed(1)) },
              ])
            }
            className="w-full rounded-2xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100"
          >
            Add random point
          </button>
        </>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Edit points</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {points.map((point, index) => (
                <div key={point.id} className="grid grid-cols-[auto_1fr] items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3">
                  <span className="text-sm text-slate-400">{point.id}</span>
                  <input
                    type="range"
                    min={1}
                    max={9}
                    step={0.1}
                    value={point.y}
                    onChange={(event) => {
                      const value = Number(event.target.value)
                      setPoints((current) => current.map((entry, entryIndex) => (entryIndex === index ? { ...entry, y: value } : entry)))
                    }}
                    className="accent-cyan-400"
                  />
                </div>
              ))}
            </div>
          </Panel>
          <Panel>
            <ResidualChart points={points} predictionForPoint={(point) => linearPrediction(point, slope, intercept)} />
          </Panel>
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel>
              <HistogramChart data={histogram} />
            </Panel>
            <SceneShell>
              <ResidualBarsScene points={points} values={values} mode={mode === 'regular' ? 'regular' : mode === 'absolute' ? 'absolute' : 'squared'} />
            </SceneShell>
          </div>
        </div>
      }
      guidedSteps={['Add a few points', 'Switch between residual views', 'Compare the histogram and summary stats after each change']}
    />
  )
}
