import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TogglePill } from '../components/ui/TogglePill'
import { BarCompareChart } from '../components/visuals/BarCompareChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { residualScenarios } from '../data/scenarios'
import { MeanPlaneScene } from '../scenes/MeanPlaneScene'
import { mean, round } from '../utils/math'

export function MeanEmptyModelPage() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const points = residualScenarios[scenarioIndex].data
  const meanValue = mean(points.map((point) => point.y))
  const [prediction, setPrediction] = useState(meanValue)

  const stats = useMemo(() => {
    const meanError = points.reduce((sum, point) => sum + Math.abs(point.y - meanValue), 0)
    const customError = points.reduce((sum, point) => sum + Math.abs(point.y - prediction), 0)
    return {
      meanError: round(meanError),
      customError: round(customError),
    }
  }, [meanValue, points, prediction])

  return (
    <ConceptScaffold
      title="Mean / Empty Model"
      eyebrow="One guess for everyone"
      summary="The empty model makes the same prediction for every case. The mean is often the best single shared guess."
      formula={['mean = average', 'empty model prediction = one shared value', 'total error = add up misses from that one value']}
      whyItMatters="The empty model is a baseline. If a more complex model cannot beat it, that model is not helping much."
      sections={[
        { title: 'Plain language', body: 'Imagine guessing the same number for everyone. That is the empty model.' },
        { title: 'Moving parts', body: 'The glowing plane is the shared guess. The button snaps it to the mean.' },
        { title: 'Used for', body: 'It gives you a starting point for judging whether a better model adds value.' },
      ]}
      valueCards={[
        { label: 'Mean', value: meanValue.toFixed(2), tone: 'cyan' },
        { label: 'Your prediction', value: prediction.toFixed(2), tone: 'violet' },
        { label: 'Mean error', value: stats.meanError.toFixed(2), tone: 'emerald' },
        { label: 'Your error', value: stats.customError.toFixed(2), tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Shared prediction" value={prediction} min={0} max={10} step={0.1} onChange={setPrediction} />
          <button
            type="button"
            onClick={() => setPrediction(meanValue)}
            className="w-full rounded-2xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100"
          >
            Use mean as prediction
          </button>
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
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Compare predictions</p>
            <BarCompareChart
              data={[
                { name: 'Mean guess', value: stats.meanError, fill: '#67e8f9' },
                { name: 'Your guess', value: stats.customError, fill: '#c084fc' },
              ]}
            />
          </Panel>
          <SceneShell>
            <MeanPlaneScene meanValue={prediction} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Make a bad shared guess on purpose', 'Snap back to the mean', 'Compare the total error before and after']}
    />
  )
}
