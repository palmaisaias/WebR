import { Panel } from './Panel'

export function FormulaPanel({ formula }: { formula: string[] }) {
  return (
    <Panel className="h-full">
      <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Live formulas</p>
      <div className="mt-4 space-y-3 font-mono text-sm text-slate-200">
        {formula.map((line) => (
          <div key={line} className="rounded-2xl border border-white/8 bg-black/20 px-3 py-2">
            {line}
          </div>
        ))}
      </div>
    </Panel>
  )
}
