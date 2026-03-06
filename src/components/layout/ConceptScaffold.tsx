import { motion } from 'framer-motion'
import { Info, RotateCcw, Sparkles } from 'lucide-react'
import type { ConceptPageProps } from '../../types'
import { useState } from 'react'
import { FormulaPanel } from '../ui/FormulaPanel'
import { Panel } from '../ui/Panel'
import { SectionIntro } from '../ui/SectionIntro'
import { ValueCard } from '../ui/ValueCard'

// Shared concept page shell keeps each lesson consistent and easy to extend.
export function ConceptScaffold({
  title,
  eyebrow,
  summary,
  formula,
  whyItMatters,
  sections,
  valueCards,
  controls,
  visual,
  guidedSteps = [],
}: ConceptPageProps) {
  const [step, setStep] = useState(0)

  return (
    <div className="space-y-6">
      <SectionIntro
        eyebrow={eyebrow}
        title={title}
        summary={summary}
        actions={
          guidedSteps.length ? (
            <button
              type="button"
              onClick={() => setStep((current) => (current + 1) % guidedSteps.length)}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100"
            >
              <Sparkles size={16} />
              Guided mode: {guidedSteps[step]}
            </button>
          ) : null
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {valueCards.map((card) => (
          <ValueCard key={card.label} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-6">
          {visual}
          <div className="grid gap-4 md:grid-cols-3">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Panel className="h-full">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">{section.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{section.body}</p>
                </Panel>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Panel>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Control panel</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 hover:border-white/20"
              >
                <RotateCcw size={14} />
                Reset page
              </button>
            </div>
            <div className="mt-4 space-y-4">{controls}</div>
          </Panel>
          <FormulaPanel formula={formula} />
          <Panel>
            <div className="flex items-center gap-2 text-cyan-200">
              <Info size={16} />
              <p className="text-xs uppercase tracking-[0.26em]">Why this matters</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{whyItMatters}</p>
          </Panel>
        </div>
      </div>
    </div>
  )
}
