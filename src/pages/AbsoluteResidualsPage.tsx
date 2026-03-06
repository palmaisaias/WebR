import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TogglePill } from '../components/ui/TogglePill'
import { ResidualChart } from '../components/visuals/ResidualChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { residualScenarios } from '../data/scenarios'
import { ResidualBarsScene } from '../scenes/ResidualBarsScene'
import { linearPrediction, residual, round } from '../utils/math'

export function AbsoluteResidualsPage() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [slope, setSlope] = useState(0.85)
  const [intercept, setIntercept] = useState(2.3)
  const [absoluteView, setAbsoluteView] = useState(true)
  const points = residualScenarios[scenarioIndex].data

  const residuals = useMemo(
    () => points.map((point) => residual(point.y, linearPrediction(point, slope, intercept))),
    [intercept, points, slope],
  )
  const values = absoluteView ? residuals.map((value) => Math.abs(value)) : residuals
  const total = round(values.reduce((sum, value) => sum + Math.abs(value), 0))

  return (
    <ConceptScaffold
      title="Absolute Residuals"
      eyebrow="Unsigned error"
      summary="Absolute residuals remove the minus sign so every miss counts as distance, not direction."
      formula={['residual = actual - predicted', 'absolute residual = |actual - predicted|', 'total error = sum of absolute residuals']}
      whyItMatters="Absolute residuals are useful when you care about how wrong the guess is, not whether it missed high or low."
      sections={[
        { title: 'Plain language', body: 'Take each residual and flip it upward so all misses are positive distances.' },
        { title: 'Moving parts', body: 'The toggle swaps between signed bars and bars that always rise upward.' },
        { title: 'Used for', body: 'This is a clear way to summarize total error without positive and negative misses canceling out.' },
      ]}
      valueCards={[
        { label: 'Total error', value: total.toFixed(2), tone: 'violet' },
        { label: 'Mode', value: absoluteView ? 'Absolute' : 'Signed', tone: 'cyan' },
        { label: 'Slope', value: slope.toFixed(2), tone: 'emerald' },
        { label: 'Line height', value: intercept.toFixed(2), tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Line slope" value={slope} min={0} max={1.8} step={0.05} onChange={setSlope} />
          <SliderControl label="Line height" value={intercept} min={0} max={5} step={0.1} onChange={setIntercept} />
          <div className="flex flex-wrap gap-2">
            <TogglePill label="Absolute view" active={absoluteView} onClick={() => setAbsoluteView(true)} />
            <TogglePill label="Signed view" active={!absoluteView} onClick={() => setAbsoluteView(false)} />
          </div>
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
          <SceneShell>
            <ResidualBarsScene points={points} values={values} mode={absoluteView ? 'absolute' : 'regular'} />
          </SceneShell>
          <Panel>
            <div className="grid gap-2 md:grid-cols-3">
              {values.map((value, index) => (
                <div key={points[index].id} className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-200">
                  {points[index].id}: {round(value).toFixed(2)}
                </div>
              ))}
            </div>
          </Panel>
        </div>
      }
      guidedSteps={['Start in signed view', 'Switch to absolute view and watch all bars point up', 'Notice that the total error can no longer cancel out']}
    />
  )
}
