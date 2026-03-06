import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { NormalCurveChart } from '../components/visuals/NormalCurveChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { normalPreset } from '../data/scenarios'
import { NormalScene } from '../scenes/NormalScene'
import { gaussian, normalCdf } from '../utils/math'

export function NormalDistributionPage() {
  const [meanValue, setMeanValue] = useState(normalPreset.mean)
  const [sdValue, setSdValue] = useState(normalPreset.sd)
  const [marker, setMarker] = useState(normalPreset.marker)

  const data = useMemo(() => {
    const values = []
    for (let x = -5; x <= 5; x += 0.2) {
      const density = gaussian(x, meanValue, sdValue)
      values.push({ x: Number(x.toFixed(1)), density, shaded: x <= marker ? density : 0 })
    }
    return values
  }, [marker, meanValue, sdValue])

  const probability = normalCdf(marker, meanValue, sdValue)
  const zScore = ((marker - meanValue) / sdValue).toFixed(2)

  return (
    <ConceptScaffold
      title="Normal Distribution"
      eyebrow="Bell curve"
      summary="The normal distribution is a smooth bell shape. The mean sets the center and the standard deviation controls how wide it spreads."
      formula={['mean = center of the curve', 'standard deviation = spread of the curve', 'probability area = shaded part under the curve']}
      whyItMatters="Many methods compare values to the center and spread of a bell-shaped pattern. This is how you judge whether something feels typical or unusual."
      sections={[
        { title: 'Plain language', body: 'The middle is most common. Values farther from the middle become less common.' },
        { title: 'Moving parts', body: 'Move the mean, SD, and marker. The bell and shaded probability area update immediately.' },
        { title: 'Used for', body: 'This helps with z-scores, probabilities, confidence ideas, and judging unusual observations.' },
      ]}
      valueCards={[
        { label: 'Mean', value: meanValue.toFixed(2), tone: 'cyan' },
        { label: 'Standard deviation', value: sdValue.toFixed(2), tone: 'violet' },
        { label: 'P(X ≤ marker)', value: `${(probability * 100).toFixed(1)}%`, tone: 'emerald' },
        { label: 'How unusual?', value: `${Math.abs(Number(zScore)).toFixed(2)} SDs from center`, tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Mean" value={meanValue} min={-2} max={2} step={0.1} onChange={setMeanValue} />
          <SliderControl label="Standard deviation" value={sdValue} min={0.5} max={2.5} step={0.1} onChange={setSdValue} />
          <SliderControl label="Marker on x-axis" value={marker} min={-4} max={4} step={0.1} onChange={setMarker} />
        </>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <NormalCurveChart data={data} marker={marker} />
          </Panel>
          <SceneShell>
            <NormalScene marker={marker} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Start with SD = 1', 'Widen the curve with a larger SD', 'Slide the marker and watch the shaded probability grow']}
    />
  )
}
