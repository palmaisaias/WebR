import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SliderControl } from '../components/ui/SliderControl'
import { TogglePill } from '../components/ui/TogglePill'
import { HistogramChart } from '../components/visuals/HistogramChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { histogramScenarios } from '../data/scenarios'
import { HistogramScene } from '../scenes/HistogramScene'
import { histogramBins } from '../utils/math'

export function HistogramPage() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [bins, setBins] = useState(5)
  const values = histogramScenarios[scenarioIndex].data
  const data = useMemo(() => histogramBins(values, bins), [bins, values])

  return (
    <ConceptScaffold
      title="Histogram"
      eyebrow="Shape of data"
      summary="A histogram groups values into bins so you can see whether data is tight, wide, skewed, or split into clusters."
      formula={['bin = a small value range', 'histogram bar height = how many values land in that range', 'shape changes when spread or clusters change']}
      whyItMatters="Histograms help you spot the overall pattern before you jump into formulas."
      sections={[
        { title: 'Plain language', body: 'Each bar counts how many values fall into a small range.' },
        { title: 'Moving parts', body: 'Change the number of bins or load a new preset to reveal different shapes.' },
        { title: 'Used for', body: 'Histograms are useful for checking skew, gaps, clusters, and spread.' },
      ]}
      valueCards={[
        { label: 'Bins', value: bins.toString(), tone: 'cyan' },
        { label: 'Data points', value: values.length.toString(), tone: 'violet' },
        { label: 'Preset', value: histogramScenarios[scenarioIndex].label, tone: 'emerald' },
        { label: 'Pattern', value: scenarioIndex === 2 ? 'Two peaks' : scenarioIndex === 1 ? 'Wide spread' : 'Tight cluster', tone: 'amber' },
      ]}
      controls={
        <>
          <SliderControl label="Number of bins" value={bins} min={3} max={8} step={1} onChange={setBins} />
          <div className="flex flex-wrap gap-2">
            {histogramScenarios.map((scenario, index) => (
              <TogglePill key={scenario.label} label={scenario.label} active={scenarioIndex === index} onClick={() => setScenarioIndex(index)} />
            ))}
          </div>
        </>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <HistogramChart data={data} />
          </Panel>
          <SceneShell>
            <HistogramScene bins={data} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Start with few bins', 'Add more bins to reveal detail', 'Switch presets to compare shapes']}
    />
  )
}
