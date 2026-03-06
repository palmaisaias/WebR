import { motion } from 'framer-motion'
import clsx from 'clsx'
import type { ValueCard as ValueCardType } from '../../types'

const toneMap = {
  cyan: 'from-cyan-400/30 to-sky-500/10 text-cyan-100',
  violet: 'from-violet-400/30 to-fuchsia-500/10 text-violet-100',
  emerald: 'from-emerald-400/30 to-teal-500/10 text-emerald-100',
  amber: 'from-amber-400/30 to-orange-500/10 text-amber-100',
}

export function ValueCard({ label, value, tone = 'cyan' }: ValueCardType) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        'rounded-2xl border border-white/10 bg-gradient-to-br px-4 py-3 shadow-glow',
        toneMap[tone],
      )}
    >
      <p className="text-xs uppercase tracking-[0.28em] text-slate-300">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </motion.div>
  )
}
