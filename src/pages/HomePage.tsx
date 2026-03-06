import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navItems } from '../data/nav'
import { Panel } from '../components/ui/Panel'
import { SectionIntro } from '../components/ui/SectionIntro'
import { SceneShell } from '../components/visuals/SceneShell'
import { HeroSculpture } from '../scenes/HeroSculpture'

export function HomePage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel className="overflow-hidden">
          <SectionIntro
            eyebrow="Interactive stats lab"
            title="See what intro statistics are doing"
            summary="Stat Lab 3D turns formulas into moving shapes, live error bars, and simple controls so beginners can feel what a model is doing instead of memorizing it."
            actions={
              <Link
                to="/residuals"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-5 py-3 text-sm text-cyan-100 shadow-glow transition hover:bg-cyan-400/20"
              >
                Start Exploring
                <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              'Move a slider and watch the model shift instantly.',
              'See residuals, spread, and probability as shapes in motion.',
              'Use guided mode when you want a quick walkthrough.',
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </Panel>

        <SceneShell>
          <HeroSculpture />
        </SceneShell>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {navItems
          .filter((item) => item.path !== '/')
          .map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <Link to={item.path}>
                  <Panel className="h-full transition hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-white/10">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Concept module</p>
                        <h2 className="mt-2 text-2xl font-semibold text-white">{item.title}</h2>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-cyan-200">
                        <Icon size={20} />
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{item.summary}</p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-100">
                      <Sparkles size={14} />
                      Open module
                    </div>
                  </Panel>
                </Link>
              </motion.div>
            )
          })}
      </div>
    </div>
  )
}
