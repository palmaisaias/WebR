import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TogglePill } from '../components/ui/TogglePill'
import { ResidualChart } from '../components/visuals/ResidualChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { residualScenarios } from '../data/scenarios'
import { useAchievements } from '../hooks/useAchievements'
import { ResidualBarsScene } from '../scenes/ResidualBarsScene'
import { linearPrediction, residual, round } from '../utils/math'

export function SquaredResidualsPage() {
  const [scenarioIndex, setScenarioIndex] = useState(1)
  const [slope, setSlope] = useState(0.9)
  const [intercept, setIntercept] = useState(2)
  const points = residualScenarios[scenarioIndex].data

  const residuals = useMemo(
    () => points.map((point) => residual(point.y, linearPrediction(point, slope, intercept))),
    [intercept, points, slope],
  )
  const squared = residuals.map((value) => value ** 2)
  const sse = round(squared.reduce((sum, value) => sum + value, 0))
  const achievements = useAchievements({
    'You minimized the error': sse < 5,
    'Outlier spotted': Math.max(...squared) > 5,
  })

  return (
    <ConceptScaffold
      title="Squared Residuals"
      eyebrow="Errors with extra weight"
      summary="Squaring makes big mistakes count more, so one bad miss can dominate the score."
      formula={['squared residual = (actual - predicted)^2', 'sum of squared residuals = add all squared misses', 'large misses grow fast because 3^2 is much bigger than 1^2']}
      whyItMatters="This idea powers least squares regression. It gives the model a strong reason to avoid large mistakes."
      sections={[
        { title: 'Plain language', body: 'Small misses stay small, but large misses get exaggerated.' },
        { title: 'Moving parts', body: 'The 2D chart shows raw misses. The 3D cubes show the squared version growing much faster.' },
        { title: 'Used for', body: 'Squared error is common in modeling because it strongly penalizes large bad predictions.' },
      ]}
      valueCards={[
        { label: 'Sum of squared residuals', value: sse.toFixed(2), tone: 'violet' },
        { label: 'Largest squared miss', value: round(Math.max(...squared)).toFixed(2), tone: 'amber' },
        { label: 'Slope', value: slope.toFixed(2), tone: 'cyan' },
        { label: 'Badges', value: achievements.join(' • ') || 'Move the line', tone: 'emerald' },
      ]}
      controls={
        <>
          <SliderControl label="Line slope" value={slope} min={0} max={1.8} step={0.05} onChange={setSlope} />
          <SliderControl label="Line height" value={intercept} min={0} max={5} step={0.1} onChange={setIntercept} />
          <div className="flex flex-wrap gap-2">
            {residualScenarios.map((scenario, index) => (
              <TogglePill key={scenario.label} label={scenario.label} active={scenarioIndex === index} onClick={() => setScenarioIndex(index)} />
            ))}
          </div>
        </>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <ResidualChart points={points} predictionForPoint={(point) => linearPrediction(point, slope, intercept)} />
          </Panel>
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel>
              <p className="text-sm text-slate-200">Regular residual size</p>
              <div className="mt-3 grid gap-2 md:grid-cols-3">
                {residuals.map((value, index) => (
                  <div key={points[index].id} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-200">
                    {points[index].id}: {round(value).toFixed(2)}
                  </div>
                ))}
              </div>
            </Panel>
            <Panel>
              <p className="text-sm text-slate-200">Squared residual size</p>
              <div className="mt-3 grid gap-2 md:grid-cols-3">
                {squared.map((value, index) => (
                  <div key={points[index].id} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-200">
                    {points[index].id}: {round(value).toFixed(2)}
                  </div>
                ))}
              </div>
            </Panel>
          </div>
          <SceneShell>
            <ResidualBarsScene points={points} values={squared} mode="squared" />
          </SceneShell>
        </div>
      }
      guidedSteps={['Find the outlier', 'Move the line until the biggest cube shrinks', 'Notice how one cube can drive the total']}
    />
  )
}
