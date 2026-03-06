import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { TogglePill } from '../components/ui/TogglePill'
import { BarCompareChart } from '../components/visuals/BarCompareChart'
import { SceneShell } from '../components/visuals/SceneShell'
import { booleanScenario } from '../data/scenarios'
import { TallyScene } from '../scenes/TallyScene'

export function TallyProportionPage() {
  const [items, setItems] = useState(booleanScenario)
  const stats = useMemo(() => {
    const trueCount = items.filter((item) => item.value).length
    const falseCount = items.length - trueCount
    return {
      trueCount,
      falseCount,
      proportion: trueCount / items.length,
    }
  }, [items])

  return (
    <ConceptScaffold
      title="Tally / Proportion"
      eyebrow="Counts and fractions"
      summary="A tally tells you how many. A proportion tells you what share of the whole that count represents."
      formula={['tally = count of items', 'proportion = tally / total', 'percent = proportion × 100']}
      whyItMatters="Counts and proportions show up everywhere: survey results, classification models, pass rates, and more."
      sections={[
        { title: 'Plain language', body: 'Count how many YES values you have, then divide by the total to get the share.' },
        { title: 'Moving parts', body: 'Click any item to flip it between TRUE and FALSE and watch the percentage update.' },
        { title: 'Used for', body: 'This is the basic idea behind percentages, rates, and simple binary outcomes.' },
      ]}
      valueCards={[
        { label: 'TRUE count', value: stats.trueCount.toString(), tone: 'cyan' },
        { label: 'FALSE count', value: stats.falseCount.toString(), tone: 'violet' },
        { label: 'TRUE proportion', value: `${(stats.proportion * 100).toFixed(1)}%`, tone: 'emerald' },
        { label: 'Total items', value: items.length.toString(), tone: 'amber' },
      ]}
      controls={
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <TogglePill
              key={item.id}
              label={`${item.id} ${item.value ? 'TRUE' : 'FALSE'}`}
              active={item.value}
              onClick={() =>
                setItems((current) => current.map((entry, entryIndex) => (entryIndex === index ? { ...entry, value: !entry.value } : entry)))
              }
            />
          ))}
        </div>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <BarCompareChart
              data={[
                { name: 'TRUE', value: stats.trueCount, fill: '#67e8f9' },
                { name: 'FALSE', value: stats.falseCount, fill: '#f0abfc' },
              ]}
            />
          </Panel>
          <SceneShell>
            <TallyScene values={items.map((item) => item.value)} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Flip a few items', 'Watch the count and percent update together', 'Aim for exactly 50% TRUE']}
    />
  )
}
