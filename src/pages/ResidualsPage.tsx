import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TogglePill } from '../components/ui/TogglePill'
import { TooltipTerm } from '../components/ui/TooltipTerm'
import { ResidualChart } from '../components/visuals/ResidualChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { residualScenarios } from '../data/scenarios'
import { useAchievements } from '../hooks/useAchievements'
import { ResidualBarsScene } from '../scenes/ResidualBarsScene'
import { linearPrediction, residual, round } from '../utils/math'

export function ResidualsPage() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [slope, setSlope] = useState(0.9)
  const [intercept, setIntercept] = useState(2.2)
  const points = residualScenarios[scenarioIndex].data

  const residuals = useMemo(
    () =>
      points.map((point) => ({
        ...point,
        predicted: linearPrediction(point, slope, intercept),
        residual: residual(point.y, linearPrediction(point, slope, intercept)),
      })),
    [intercept, points, slope],
  )

  const mae = round(
    residuals.reduce((sum, point) => sum + Math.abs(point.residual), 0),
  )
  const achievements = useAchievements({
    'Tight fit': mae < 3.5,
    'Balanced misses': residuals.some((point) => point.residual > 0) && residuals.some((point) => point.residual < 0),
  })

  return (
    <ConceptScaffold
      title="Residuals"
      eyebrow="Prediction error"
      summary="This line is the model's guess. Each vertical bar shows how far a point sits above or below that guess."
      formula={['residual = actual - predicted', 'positive residual = point is above the line', 'negative residual = point is below the line']}
      whyItMatters="Residuals show where a model is missing. Small residuals mean the model is close. Patterns in residuals can reveal that the model is too simple or biased."
      sections={[
        { title: 'Plain language', body: 'A residual is the gap between what happened and what the model guessed.' },
        { title: 'Moving parts', body: 'The purple line is the guess. Green bars mean the point is above the guess. Pink bars mean it is below.' },
        { title: 'Used for', body: 'Residuals help you judge fit and notice where a model keeps missing in the same way.' },
      ]}
      valueCards={[
        { label: 'Total absolute error', value: mae.toFixed(2), tone: 'cyan' },
        { label: 'Slope', value: slope.toFixed(2), tone: 'violet' },
        { label: 'Intercept', value: intercept.toFixed(2), tone: 'emerald' },
        { label: 'Achievements', value: achievements.join(' • ') || 'Keep exploring', tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Line slope" value={slope} min={0} max={1.8} step={0.05} onChange={setSlope} />
          <SliderControl label="Line height" value={intercept} min={0} max={5} step={0.1} onChange={setIntercept} />
          <div>
            <p className="mb-2 text-sm text-slate-200">Preset scenario</p>
            <div className="flex flex-wrap gap-2">
              {residualScenarios.map((scenario, index) => (
                <TogglePill key={scenario.label} label={scenario.label} active={scenarioIndex === index} onClick={() => setScenarioIndex(index)} />
              ))}
            </div>
          </div>
          <p className="text-sm leading-6 text-slate-300">
            <TooltipTerm term="Residual" tip="The difference between the actual value and the prediction." /> means “how far off was the guess?”
          </p>
        </>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <ResidualChart points={points} predictionForPoint={(point) => linearPrediction(point, slope, intercept)} />
            <div className="grid gap-2 md:grid-cols-3">
              {residuals.map((point) => (
                <div key={point.id} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-200">
                  {point.id}: {round(point.residual).toFixed(2)}
                </div>
              ))}
            </div>
          </Panel>
          <SceneShell>
            <ResidualBarsScene points={points} values={residuals.map((point) => point.residual)} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Match the line to the center of the points', 'Watch green and pink bars shrink', 'Try the outlier scenario and inspect the biggest miss']}
    />
  )
}
